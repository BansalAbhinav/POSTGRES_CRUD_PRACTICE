//Standardized Response Function 

import { createAllUsersService, deleteUserService, getAllUsersService, getUserByIdService, updateUserByIdService } from "../models/userModel.js";


const handleResponse = (res,status,message,data = null) =>{
    res.status(status).json({
        status,
        message,
        data,
    })
};

export const createUser  = async(req,res,next) =>{
    const {name , email} = req.body;
    try {
        const newUser = await createAllUsersService(name,email);
        handleResponse(res,200,"User Created Successfully",newUser)
    } catch (err) {
        next(err);
        
    }
}


export const getAllUser  = async(req,res,next) =>{
    try {
        const users = await getAllUsersService();
        handleResponse(res,200,"User Fetched Successfully",users);
    } catch (err) {
        next(err);
        
    }
}


export const getUserById  = async(req,res,next) =>{
    try {
        const user = await getUserByIdService(req.params.id);
        if(!user) return handleResponse(res,404,"User Not Found")
        handleResponse(res,200,"User Fetched Successfully",user);
    } catch (err) {
        next(err);
        
    }
}


export const updateUserById  = async(req,res,next) =>{
    const {name , email} = req.body;
    try {
        const userUpdated = await updateUserByIdService(req.params.id , name , email);
        if(!userUpdated) return handleResponse(res,404,"User Not Found")
        handleResponse(res,200,"User Fetched Successfully",userUpdated);
    } catch (err) {
        next(err);
        
    }
}



export const deleteUser  = async(req,res,next) =>{

    try {
        const userDelete = await deleteUserService(req.params.id);
        if(!userDelete) return handleResponse(res,404,"User Not Found")
        handleResponse(res,200,"User Deleted Successfully",userDelete);
    } catch (err) {
        next(err);
        
    }
}
