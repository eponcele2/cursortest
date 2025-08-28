import { Request, Response, NextFunction } from 'express';
import Community from '../models/Community';
import { AuthRequest } from '../middleware/auth';

// @desc    Get all communities
// @route   GET /api/communities
// @access  Public
export const getCommunities = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const communities = await Community.find({ 'settings.isPublic': true })
      .select('-members -admins')
      .sort('-createdAt');

    res.json({
      success: true,
      count: communities.length,
      data: communities
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single community
// @route   GET /api/communities/:id
// @access  Public
export const getCommunity = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const community = await Community.findById(req.params.id)
      .populate('admins', 'name email')
      .populate('members', 'name email');

    if (!community) {
      return res.status(404).json({
        success: false,
        error: 'Community not found'
      });
    }

    res.json({
      success: true,
      data: community
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new community
// @route   POST /api/communities
// @access  Private
export const createCommunity = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    // Add user as admin
    req.body.admins = [req.user!._id];
    req.body.members = [req.user!._id];

    const community = await Community.create(req.body);

    // Update user's community
    req.user!.community = community._id;
    req.user!.role = 'admin';
    await req.user!.save();

    res.status(201).json({
      success: true,
      data: community
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update community
// @route   PUT /api/communities/:id
// @access  Private (Admin only)
export const updateCommunity = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    let community = await Community.findById(req.params.id);

    if (!community) {
      return res.status(404).json({
        success: false,
        error: 'Community not found'
      });
    }

    // Check if user is admin of the community
    if (!community.admins.includes(req.user!._id)) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to update this community'
      });
    }

    community = await Community.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    res.json({
      success: true,
      data: community
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete community
// @route   DELETE /api/communities/:id
// @access  Private (Admin only)
export const deleteCommunity = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const community = await Community.findById(req.params.id);

    if (!community) {
      return res.status(404).json({
        success: false,
        error: 'Community not found'
      });
    }

    // Check if user is admin of the community
    if (!community.admins.includes(req.user!._id)) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to delete this community'
      });
    }

    await community.deleteOne();

    res.json({
      success: true,
      data: {}
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Join community
// @route   POST /api/communities/:id/join
// @access  Private
export const joinCommunity = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const community = await Community.findById(req.params.id);

    if (!community) {
      return res.status(404).json({
        success: false,
        error: 'Community not found'
      });
    }

    // Check if user is already a member
    if (community.members.includes(req.user!._id)) {
      return res.status(400).json({
        success: false,
        error: 'Already a member of this community'
      });
    }

    // Add user to community
    community.members.push(req.user!._id);
    await community.save();

    // Update user's community
    req.user!.community = community._id;
    await req.user!.save();

    res.json({
      success: true,
      data: community
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Leave community
// @route   POST /api/communities/:id/leave
// @access  Private
export const leaveCommunity = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const community = await Community.findById(req.params.id);

    if (!community) {
      return res.status(404).json({
        success: false,
        error: 'Community not found'
      });
    }

    // Remove user from community
    community.members = community.members.filter(
      member => member.toString() !== req.user!._id.toString()
    );
    community.admins = community.admins.filter(
      admin => admin.toString() !== req.user!._id.toString()
    );
    await community.save();

    res.json({
      success: true,
      data: {}
    });
  } catch (error) {
    next(error);
  }
};