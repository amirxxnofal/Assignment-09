import bcrypt from "bcrypt";
import { env } from "../../../config/env.service.js";

export const generateHashing = async (planText) => {
    const hashedText = await bcrypt.hash(planText, +env.salt);
    return hashedText;
};

export const compareHash = async (planText, cipherText) => {
    const compareResult = await bcrypt.compare(planText, cipherText);
    return compareResult;
};
