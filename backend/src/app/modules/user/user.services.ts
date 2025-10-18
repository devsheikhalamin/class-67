
import { Request, Response } from "express";
import httpStatus from "http-status-codes";
import { User } from "./user.model";

const createUser = async (req: Request, res: Response) => {

    const user = await User.find({ email: req.body.email })

    if (user.length > 0) {
        res.status(httpStatus.UNAUTHORIZED).json({
            status: "error",
            message: "Already sendUp"
        })
    }

    const createdUser = await User.insertOne(req.body);

    return createdUser;
}

export const userServices = {
    createUser,
}