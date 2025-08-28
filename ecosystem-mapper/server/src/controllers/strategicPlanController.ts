import { Request, Response, NextFunction } from 'express';
import StrategicPlan from '../models/StrategicPlan';
import { AuthRequest } from '../middleware/auth';

// @desc    Get all strategic plans for a community
// @route   GET /api/strategic-plans?community=:communityId
// @access  Private
export const getStrategicPlans = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { community, status } = req.query;
    
    let query: any = {};
    
    if (community) {
      query.community = community;
    } else {
      query.community = req.user!.community;
    }
    
    if (status) query.status = status;

    const plans = await StrategicPlan.find(query)
      .populate('createdBy', 'name')
      .populate('collaborators.user', 'name email')
      .sort('-createdAt');

    res.json({
      success: true,
      count: plans.length,
      data: plans
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single strategic plan
// @route   GET /api/strategic-plans/:id
// @access  Private
export const getStrategicPlan = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const plan = await StrategicPlan.findById(req.params.id)
      .populate('community')
      .populate('stakeholders.stakeholder')
      .populate('createdBy', 'name email')
      .populate('collaborators.user', 'name email')
      .populate('comments.user', 'name');

    if (!plan) {
      return res.status(404).json({
        success: false,
        error: 'Strategic plan not found'
      });
    }

    // Check if user has access
    const hasAccess = plan.collaborators.some(
      collab => collab.user._id.toString() === req.user!._id.toString()
    ) || plan.community._id.toString() === req.user!.community.toString();

    if (!hasAccess) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to view this plan'
      });
    }

    res.json({
      success: true,
      data: plan
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create strategic plan
// @route   POST /api/strategic-plans
// @access  Private
export const createStrategicPlan = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    req.body.community = req.user!.community;
    req.body.createdBy = req.user!._id;
    req.body.collaborators = [{
      user: req.user!._id,
      role: 'owner',
      addedDate: new Date()
    }];

    const plan = await StrategicPlan.create(req.body);

    res.status(201).json({
      success: true,
      data: plan
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update strategic plan
// @route   PUT /api/strategic-plans/:id
// @access  Private (Collaborators with edit access)
export const updateStrategicPlan = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    let plan = await StrategicPlan.findById(req.params.id);

    if (!plan) {
      return res.status(404).json({
        success: false,
        error: 'Strategic plan not found'
      });
    }

    // Check if user has edit access
    const collaborator = plan.collaborators.find(
      collab => collab.user.toString() === req.user!._id.toString()
    );

    if (!collaborator || collaborator.role === 'viewer') {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to edit this plan'
      });
    }

    req.body.lastModifiedBy = req.user!._id;

    plan = await StrategicPlan.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    res.json({
      success: true,
      data: plan
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete strategic plan
// @route   DELETE /api/strategic-plans/:id
// @access  Private (Owner only)
export const deleteStrategicPlan = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const plan = await StrategicPlan.findById(req.params.id);

    if (!plan) {
      return res.status(404).json({
        success: false,
        error: 'Strategic plan not found'
      });
    }

    // Check if user is owner
    const isOwner = plan.collaborators.some(
      collab => collab.user.toString() === req.user!._id.toString() && 
                collab.role === 'owner'
    );

    if (!isOwner) {
      return res.status(403).json({
        success: false,
        error: 'Only the owner can delete this plan'
      });
    }

    await plan.deleteOne();

    res.json({
      success: true,
      data: {}
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add comment to strategic plan
// @route   POST /api/strategic-plans/:id/comments
// @access  Private (Collaborators)
export const addComment = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const plan = await StrategicPlan.findById(req.params.id);

    if (!plan) {
      return res.status(404).json({
        success: false,
        error: 'Strategic plan not found'
      });
    }

    // Check if user is a collaborator
    const isCollaborator = plan.collaborators.some(
      collab => collab.user.toString() === req.user!._id.toString()
    );

    if (!isCollaborator) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to comment on this plan'
      });
    }

    plan.comments.push({
      user: req.user!._id,
      text: req.body.text,
      date: new Date()
    });

    await plan.save();

    res.json({
      success: true,
      data: plan
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update milestone status
// @route   PUT /api/strategic-plans/:id/milestones/:milestoneId
// @access  Private (Collaborators with edit access)
export const updateMilestone = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const plan = await StrategicPlan.findById(req.params.id);

    if (!plan) {
      return res.status(404).json({
        success: false,
        error: 'Strategic plan not found'
      });
    }

    // Check if user has edit access
    const collaborator = plan.collaborators.find(
      collab => collab.user.toString() === req.user!._id.toString()
    );

    if (!collaborator || collaborator.role === 'viewer') {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to update milestones'
      });
    }

    const milestoneIndex = plan.milestones.findIndex(
      m => m._id?.toString() === req.params.milestoneId
    );

    if (milestoneIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Milestone not found'
      });
    }

    // Update milestone
    Object.assign(plan.milestones[milestoneIndex], req.body);
    
    if (req.body.status === 'completed') {
      plan.milestones[milestoneIndex].completedDate = new Date();
    }

    await plan.save();

    res.json({
      success: true,
      data: plan
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add collaborator to strategic plan
// @route   POST /api/strategic-plans/:id/collaborators
// @access  Private (Owner/Editor)
export const addCollaborator = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const plan = await StrategicPlan.findById(req.params.id);

    if (!plan) {
      return res.status(404).json({
        success: false,
        error: 'Strategic plan not found'
      });
    }

    // Check if user has permission to add collaborators
    const collaborator = plan.collaborators.find(
      collab => collab.user.toString() === req.user!._id.toString()
    );

    if (!collaborator || collaborator.role === 'viewer') {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to add collaborators'
      });
    }

    // Check if user is already a collaborator
    const exists = plan.collaborators.some(
      collab => collab.user.toString() === req.body.userId
    );

    if (exists) {
      return res.status(400).json({
        success: false,
        error: 'User is already a collaborator'
      });
    }

    plan.collaborators.push({
      user: req.body.userId,
      role: req.body.role || 'viewer',
      addedDate: new Date()
    });

    await plan.save();

    res.json({
      success: true,
      data: plan
    });
  } catch (error) {
    next(error);
  }
};