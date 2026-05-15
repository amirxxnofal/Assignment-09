import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Name are required"],
        },
        email: {
            type: String,
            unique: true,
            required: [true, "Email are required"],
        },
        password: {
            type: String,
            required: [true, "Password are required"],
        },
        phone: {
            type: String,
            required: [true, "Phone are required"],
        },
        age: {
            type: Number,
            min: 18,
            max: 60,
        },
    }
);

export const userModel = mongoose.model("Users", userSchema);
