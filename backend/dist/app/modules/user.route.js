"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userRoute = void 0;
const express_1 = require("express");
const user_controller_1 = require("./user/user.controller");
const router = (0, express_1.Router)();
router.get('/all-users', user_controller_1.userController.getUsers);
router.post('/create-user', user_controller_1.userController.createUser);
exports.userRoute = router;
//# sourceMappingURL=user.route.js.map