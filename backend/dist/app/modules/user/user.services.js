"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userServices = void 0;
const http_status_codes_1 = __importDefault(require("http-status-codes"));
const user_model_1 = require("./user.model");
const createUser = async (req, res) => {
    const user = await user_model_1.User.find({ email: req.body.email });
    if (user.length > 0) {
        res.status(http_status_codes_1.default.UNAUTHORIZED).json({
            status: "error",
            message: "Already sendUp"
        });
    }
    const createdUser = await user_model_1.User.insertOne(req.body);
    return createdUser;
};
exports.userServices = {
    createUser,
};
//# sourceMappingURL=user.services.js.map