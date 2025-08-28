import { Request, Response, NextFunction } from 'express';
import Stakeholder from '../models/Stakeholder';
import { AuthRequest } from '../middleware/auth';

// @desc    Get all stakeholders for a community
// @route   GET /api/stakeholders?community=:communityId
// @access  Public (if community is public)
export const getStakeholders = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { community, type, impact, category, search } = req.query;
    
    // Build query
    let query: any = {};
    
    if (community) query.community = community;
    if (type) query.type = type;
    if (impact) query['impact.level'] = impact;
    if (category) query.category = category;
    
    // Text search
    if (search) {
      query.$text = { $search: search as string };
    }

    const stakeholders = await Stakeholder.find(query)
      .populate('partnerships', 'name type')
      .populate('addedBy', 'name')
      .sort('-createdAt');

    res.json({
      success: true,
      count: stakeholders.length,
      data: stakeholders
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single stakeholder
// @route   GET /api/stakeholders/:id
// @access  Public
export const getStakeholder = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const stakeholder = await Stakeholder.findById(req.params.id)
      .populate('partnerships')
      .populate('addedBy', 'name email')
      .populate('verifiedBy', 'name email');

    if (!stakeholder) {
      return res.status(404).json({
        success: false,
        error: 'Stakeholder not found'
      });
    }

    res.json({
      success: true,
      data: stakeholder
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create stakeholder
// @route   POST /api/stakeholders
// @access  Private
export const createStakeholder = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    req.body.addedBy = req.user!._id;
    req.body.community = req.user!.community;

    const stakeholder = await Stakeholder.create(req.body);

    res.status(201).json({
      success: true,
      data: stakeholder
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update stakeholder
// @route   PUT /api/stakeholders/:id
// @access  Private
export const updateStakeholder = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    let stakeholder = await Stakeholder.findById(req.params.id);

    if (!stakeholder) {
      return res.status(404).json({
        success: false,
        error: 'Stakeholder not found'
      });
    }

    // Check if user belongs to the same community
    if (stakeholder.community.toString() !== req.user!.community.toString()) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to update this stakeholder'
      });
    }

    stakeholder = await Stakeholder.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    res.json({
      success: true,
      data: stakeholder
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete stakeholder
// @route   DELETE /api/stakeholders/:id
// @access  Private (Admin/Moderator)
export const deleteStakeholder = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const stakeholder = await Stakeholder.findById(req.params.id);

    if (!stakeholder) {
      return res.status(404).json({
        success: false,
        error: 'Stakeholder not found'
      });
    }

    // Check if user belongs to the same community and has permission
    if (
      stakeholder.community.toString() !== req.user!.community.toString() ||
      req.user!.role === 'member'
    ) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to delete this stakeholder'
      });
    }

    await stakeholder.deleteOne();

    res.json({
      success: true,
      data: {}
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Verify stakeholder
// @route   PUT /api/stakeholders/:id/verify
// @access  Private (Admin/Moderator)
export const verifyStakeholder = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const stakeholder = await Stakeholder.findById(req.params.id);

    if (!stakeholder) {
      return res.status(404).json({
        success: false,
        error: 'Stakeholder not found'
      });
    }

    // Check if user has permission
    if (req.user!.role === 'member') {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to verify stakeholders'
      });
    }

    stakeholder.isVerified = true;
    stakeholder.verifiedBy = req.user!._id;
    await stakeholder.save();

    res.json({
      success: true,
      data: stakeholder
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add achievement to stakeholder
// @route   POST /api/stakeholders/:id/achievements
// @access  Private
export const addAchievement = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const stakeholder = await Stakeholder.findById(req.params.id);

    if (!stakeholder) {
      return res.status(404).json({
        success: false,
        error: 'Stakeholder not found'
      });
    }

    // Check if user belongs to the same community
    if (stakeholder.community.toString() !== req.user!.community.toString()) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to update this stakeholder'
      });
    }

    stakeholder.achievements.push(req.body);
    await stakeholder.save();

    res.json({
      success: true,
      data: stakeholder
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get stakeholder impact analytics
// @route   GET /api/stakeholders/analytics/impact
// @access  Public
export const getImpactAnalytics = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { community } = req.query;
    
    const pipeline = [
      ...(community ? [{ $match: { community: community } }] : []),
      {
        $group: {
          _id: '$impact.level',
          count: { $sum: 1 },
          stakeholders: { $push: { name: '$name', type: '$type' } }
        }
      },
      {
        $sort: { _id: 1 }
      }
    ];

    const impactData = await Stakeholder.aggregate(pipeline);

    res.json({
      success: true,
      data: impactData
    });
  } catch (error) {
    next(error);
  }
};