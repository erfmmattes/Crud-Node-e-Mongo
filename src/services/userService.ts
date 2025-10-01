import { User, IUser } from "../models/User";

export const createUserService = async (data: Partial<IUser>) => {
  const user = new User(data);
  return user.save();
};

export const getUsersService = async () => {
  return User.find();
};

export const getUserByIdService = async (id: string) => {
  return User.findById(id);
};

export const updateUserService = async (id: string, data: Partial<IUser>) => {
  return User.findByIdAndUpdate(id, data, { new: true });
};

export const deleteUserService = async (id: string) => {
  return User.findByIdAndDelete(id);
};