import mongoose from "mongoose";

const noteSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Title are required"],
            validate: {
                validator: (value) => value !== value.toUpperCase(),
            },
        },
        content: {
            type: String,
            required: [true, "Content are required"],
        },
        userId: {
            type: mongoose.Types.ObjectId,
            ref: "Users",
            required: [true, "User_ID are required"],
        },
    },
    { timestamps: true },
);

export const noteModel = mongoose.model("Notes", noteSchema);
