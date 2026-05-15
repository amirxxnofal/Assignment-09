import jwt from "jsonwebtoken";
import { env } from "../../../config/env.service.js";

export const auth = (req, res, next) => {
    const { authorization } = req.headers;
    const decoded = jwt.verify(authorization, env.jwtKey);

    req.user = decoded;

    next();
};
