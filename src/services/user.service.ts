
import User from "../model/user.model.js";
import { ApiError } from "../utils/errors/ApiError.js";

const getAllUsers = async () => {
    return await User.findAll();
}

const getUserById = async (id:number) => {
    const user = await User.findById(id);
    if(!user) throw new ApiError("User not Found", 404);
    return user;
}

const createUser = async (data: {name:string, email:string}) => {
    if(!data.email) throw new ApiError('email is required', 400);
    if(!data.name) throw new ApiError('name is required', 400);
    return await User.create(data);
}

const updateUser = async (id:number, data: {name:string, email:string}) => {
    const user = await User.findById(id);
    if(!user) throw new ApiError('User not found', 404);
    return await User.update(id, data);
}

const deleteUser = async (id:number) => {
    const user = await User.findById(id);
    if(!user) throw new ApiError('User not found', 404);
    return await User.remove(id);
}

const userService = {
    getAllUsers, getUserById, createUser, updateUser, deleteUser
}

export default userService;