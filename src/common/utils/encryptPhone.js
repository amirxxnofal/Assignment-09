import CryptoJS from "crypto-js";
import { env } from "../../../config/env.service.js";
import e from "express";

export const encryptPhone = async (phone) => {
    const encrption = await CryptoJS.AES.encrypt(
        phone,
        env.encrptKey,
    ).toString();
    return encrption;
};
export const decryptPhone = async (phone) => {
    const decrption = await CryptoJS.AES.decrypt(phone, env.encrptKey).toString(
        CryptoJS.enc.Utf8,
    );
    return decrption;
};
