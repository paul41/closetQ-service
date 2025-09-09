import { Request, Response } from "express";
import { UserModel } from "../models/users.model";
export const getUsers = (req: Request, res: Response) => {

  res.json(UserModel.getAll());
};

export const getUserById = (req: Request, res: Response) => {
  const user = UserModel.getById(Number(req.params.id));
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
};

// export const createUser = (req: Request, res: Response) => {
//   const { name, email } = req.body;
//   if (!name || !email) return res.status(400).json({ message: "Name and email required" });

//   const newUser = UserModel.create({ name, email });
//   res.status(201).json(newUser);
// };

// export const updateUser = (req: Request, res: Response) => {
//   const id = Number(req.params.id);
//   const updatedUser = UserModel.update(id, req.body);
//   if (!updatedUser) return res.status(404).json({ message: "User not found" });
//   res.json(updatedUser);
// };