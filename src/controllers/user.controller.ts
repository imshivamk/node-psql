import { type NextFunction, type Request, type Response } from "express";
import userService from "../services/user.service.js";

export const getUsers = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const users = await userService.getAllUsers();
        res.status(201).json({
            success:true,
            users: users
        })
    } catch (error) {
        next(error);
    }
}

export const getUserById = async (req:Request, res:Response, next:NextFunction) => {
    try {
        const id:number = Number(req.params.id);
        const user = await userService.getUserById(id);
        res.status(201).json({
            success:true,
            user: user
        })
    } catch (error) {
        next(error);
    }
}

export const createUser = async (req:Request, res:Response, next:NextFunction) => {
    try {
        const data: {name:string, email:string} = req.body;
        const newUser = await userService.createUser(data)
        res.status(201).json({
            success: true,
            message: "User created Successfully",
            user: newUser
        });
    } catch (error) {
        next(error);
    }
}

export const updateUser = async (req:Request, res:Response, next:NextFunction) => {
    try {
        const id = Number(req.params.id);
        const data: {name:string, email:string} = req.body;
        const updatedUser = await userService.updateUser(id,data);
        res.status(201).json({
            success: true,
            message: "User updated Successfully",
            user: updatedUser
        });
    } catch (error) {
        next(error);
    }
}

export const deleteUser = async (req:Request, res:Response, next:NextFunction) => {
    try {
        const id = Number(req.params.id);
        await userService.deleteUser(id);
        res.status(202).json({
            success: true,
            message: "User deleted Successfully"
        })
    } catch (error) {
        next(error);
    }
}