import { Request, Response } from "express";
import * as userService from "../services/userService";

export const createUser = async (req: Request, res: Response) => {
  try {
    const { name, email } = req.body;
    if (!name || !email) {
      return res.status(400).json({ error: "Name and email are required" });
    }

    const user = await userService.createUserService({ name, email });
    res.status(201).json(user);
  } catch (err: any) {
    if (err.code === 11000) return res.status(400).json({ error: "Email already exists" });
    res.status(400).json({ error: err.message });
  }
};

export const getUsers = async (_: Request, res: Response) => {
  const users = await userService.getUsersService();
  res.json(users);
};

export const getUser = async (req: Request, res: Response) => {
  try {
    const user = await userService.getUserByIdService(req.params.id);
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json(user);
  } catch {
    res.status(400).json({ error: "Invalid ID" });
  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    const user = await userService.updateUserService(req.params.id, req.body);
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json(user);
  } catch {
    res.status(400).json({ error: "Invalid data" });
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  try {
    const user = await userService.deleteUserService(req.params.id);
    if (!user) return res.status(404).json({ error: "User not found" });
    return res.status(204).send();
  } catch {
    res.status(400).json({ error: "Invalid ID" });
  }
};