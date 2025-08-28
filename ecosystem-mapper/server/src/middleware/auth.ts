import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import User, { IUser } from '../models/User';

export interface AuthRequest extends Request {
  user?: IUser;
}

export const authenticate = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');

    if (!token) {
      throw new Error();
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as any;
    const user = await User.findOne({ _id: decoded.id, isActive: true })
      .populate('community')
      .select('-password');

    if (!user) {
      throw new Error();
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Please authenticate' });
  }
};

export const authorize = (...roles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ 
        error: 'You do not have permission to perform this action' 
      });
    }

    next();
  };
};

export const checkCommunityAccess = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const communityId = req.params.communityId || req.body.community;
    
    if (!communityId) {
      return res.status(400).json({ error: 'Community ID is required' });
    }

    if (!req.user) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    // Check if user belongs to the community
    if (req.user.community.toString() !== communityId) {
      return res.status(403).json({ 
        error: 'You do not have access to this community' 
      });
    }

    next();
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};