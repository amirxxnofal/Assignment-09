import { userModel } from "../../db/model/user.model.js";
import {
    compareHash,
    generateHashing,
} from "../../common/utils/generateHash.js";
import jwt from "jsonwebtoken";
import { env } from "../../../config/env.service.js";
import { encryptPhone } from "../../common/utils/encryptPhone.js";

export const signup = async (data) => {
    const { name, email, password, phone, age } = data;
    if (!name || !email || !password || !phone || !age)
        return { message: "Check input data" };
    const checkEmail = await userModel.findOne({ email });
    if (checkEmail) return { message: "Email already exist!" };
    if (age < 18 || age > 60)
        return { message: "Age must be between 18 and 60" };
    const hashedPassword = await generateHashing(password);
    const encryptedPhone = await encryptPhone(phone);
    await userModel.create({
        name,
        email,
        password: hashedPassword,
        phone: encryptedPhone,
        age,
    });
    return { message: "Signup success" };
};

export const login = async (data) => {
    const { email, password } = data;
    const user = await userModel.findOne({ email });
    let result;
    if (user) result = await compareHash(password, user.password);
    if (!user || !result) return { message: "Invalid email or password" };
    const token = jwt.sign({ id: user._id }, env.jwtKey/*, { expiresIn: "1h" }*/);
    return { message: "Login success", token };
};

export const updateUser = async (data, id) => {
    const { name, email, age, phone } = data;
    const userData = await userModel.findById(id).select("-password  -__v");
    if (!userData) return { message: "User not found" };

    if (email) {
        return email !== userData.email
            ? (userData.email = email)
            : { message: "Emali already exist!" };
    }
    if (name) userData.name = name;
    if (age) userData.age = age;
    if (phone) {
        const encryptedPhone = await encryptPhone(phone);
        userData.phone = encryptedPhone;
    }
    userData.save();

    return { message: "User updated successfully" };
};
export const deleteUser = async (id) => {
    console.log(id);
    const userData = await userModel
        .findByIdAndDelete(id)
        .select("-password  -__v");
    if (!userData) return { message: "User not found" };
    return { message: "User deleted" };
};
export const getUserById = async (id) => {
    const userData = await userModel.findById(id).select(" -__v");
    if (!userData) return { message: "User not found" };
    return { user: userData };
};
