import bcrypt from "bcryptjs";
import Customer from "../models/Customer.js";

import User from "../models/User.js";
import type {
  RegisterInput,
  LoginInput,
} from "../validators/auth.validator.js";

import { generateToken } from "../utils/token.js";


export const registerUser = async (data: RegisterInput) => {
  const existingUser = await User.findOne({ email: data.email });

  if (existingUser) {
    const error = new Error("Email already registered") as Error & {
      statusCode: number;
    };
    error.statusCode = 409;
    throw error;
  }

  const passwordHash = await bcrypt.hash(data.password, 12);

  const user = await User.create({
    name: data.name,
    email: data.email,
    passwordHash,
    role: "customer",
  });

  // Create the corresponding customer profile.
  try {
    await Customer.create({
      userId: user._id,
    });
  } catch (error) {
    // Avoid leaving a user without a customer profile.
    await User.findByIdAndDelete(user._id);
    throw error;
  }

  const token = generateToken({
    userId: user._id.toString(),
    role: user.role,
  });

  return {
    token,
    user: {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};


export const loginUser = async (data: LoginInput) => {
  const user = await User.findOne({
    email: data.email,
  }).select("+passwordHash");

  if (!user) {
    const error = new Error("Invalid email or password");
    Object.assign(error, { statusCode: 401 });
    throw error;
  }

  const isPasswordValid = await bcrypt.compare(
    data.password,
    user.passwordHash
  );

  if (!isPasswordValid) {
    const error = new Error("Invalid email or password");
    Object.assign(error, { statusCode: 401 });
    throw error;
  }

  const token = generateToken({
    userId: user._id.toString(),
    role: user.role,
  });

  return {
    token,
    user: {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};