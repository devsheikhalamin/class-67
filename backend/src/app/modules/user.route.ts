import { Router } from "express";
import { userController } from "./user/user.controller";


const router = Router();

router.get('/all-users', userController.getUsers)
router.post('/create-user', userController.createUser)

export const userRoute = router;