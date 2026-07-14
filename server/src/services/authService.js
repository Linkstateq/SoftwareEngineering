import User from '../models/User.js';
import { ApiError } from '../utils/apiError.js';
import { generateToken } from '../utils/generateToken.js';

const publicUser = (user) => ({ id: user._id, name: user.name, email: user.email, createdAt: user.createdAt });

export const register = async ({ name, email, password }) => {
  if (await User.exists({ email: email.toLowerCase() })) throw new ApiError(409, 'An account with this email already exists');
  try {
    const user = await User.create({ name, email, password });
    return { user: publicUser(user), token: generateToken(user._id) };
  } catch (error) {
    if (error.code === 11000) throw new ApiError(409, 'An account with this email already exists');
    throw error;
  }
};

export const login = async ({ email, password }) => {
  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
  if (!user || !(await user.comparePassword(password))) throw new ApiError(401, 'Invalid email or password');
  return { user: publicUser(user), token: generateToken(user._id) };
};

export const getCurrentUser = async (id) => {
  const user = await User.findById(id);
  if (!user) throw new ApiError(404, 'User not found');
  return publicUser(user);
};
