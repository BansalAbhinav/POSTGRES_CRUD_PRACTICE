import express from 'express'
import { createUser, deleteUser, getAllUser, getUserById, updateUserById } from '../controllers/userController.js';
import validatorUser from '../middlewares/inputValidator.js';


const router = express.Router();

router.get("/user",getAllUser);
router.post("/user",validatorUser,createUser);

router.get("/user/:id",getUserById);
router.put("/user/:id",validatorUser,updateUserById);
router.delete("/user/:id",deleteUser);

export default router;