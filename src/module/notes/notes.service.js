import mongoose from "mongoose";
import { noteModel } from "../../db/model/note.model.js";
import { userModel } from "../../db/model/user.model.js";

export const createNote = async (data, userId) => {
    const { title, content } = data;

    if (!title || !content) return { message: "check input data" };

    const existUser = userModel.findById(userId);
    if (!existUser) return { message: "user not exist" };

    const createdNote = await noteModel.create({
        title,
        content,
        userId,
    });
    return { message: "Note created" };
};

export const updateNoteById = async (data, id, userId) => {
    const { title, content } = data;

    if (!title && !content) return { message: "atleast fill one field" };

    const noteData = await noteModel.findById(id);
    if (!noteData) return { message: "Note not found" };

    if (noteData.userId != userId) return { message: "You are not the owner" };

    if (title) noteData.title = title;
    if (content) noteData.content = content;

    await noteData.save();

    return { message: "Note Updated", note: noteData };
};

export const replaceNoteById = async (data, id, userId) => {
    const { title, content } = data;

    if (!title || !content) return { message: "check input data" };

    const noteData = await noteModel.findById(id);
    if (!noteData) return { message: "Note not found" };

    if (noteData.userId != userId) return { message: "You are not the owner" };

    noteData.title = title;
    noteData.content = content;

    await noteData.save();

    return { note: noteData };
};

export const updateAllNoteTitleByUserId = async (data, userId) => {
    const { title } = data;

    if (!title) return { message: "Fill title field" };

    const notesData = await noteModel.updateMany({ userId }, { title });
    if (notesData.matchedCount === 0) return { message: "No notes found" };

    return { message: "All notes updated" };
};

export const deleteNoteById = async (noteId, userId) => {
    const noteData = await noteModel.findById(noteId);
    if (!noteData) return { message: "Note not found" };

    if (noteData.userId != userId) return { message: "You are not the owner" };

    await noteData.deleteOne();

    return { message: "Note deleted", note: noteData };
};

export const getNoteByPage = async (userId, data) => {
    const { limit, page } = data;
    const skip = (page - 1) * limit;
    const notesData = await noteModel
        .find({ userId })
        .sort({ createdAt: -1 })
        .limit(limit)
        .skip(skip);
    if (notesData.length == 0) return { message: "No notes found" };

    return { note: notesData };
};

export const getNoteById = async (id, userId) => {
    const noteData = await noteModel.findById(id);
    if (!noteData) return { message: "Note not found" };

    if (noteData.userId != userId) return { message: "You are not the owner" };

    return { note: noteData };
};

export const getNoteByContent = async (content, userId) => {
    const noteData = await noteModel.findOne({ content, userId });
    if (!noteData) return { message: "No note found" };
    return { note: noteData };
};

export const getAllNoteswithUsers = async (userId) => {
    const noteData = await noteModel
        .find({ userId })
        .populate("userId", "email")
        .select("_id title createdAt");
    if (!noteData) return { message: "No note found" };
    return { note: noteData };
};

export const getAllNoteswithUsersAggregation = async (userId, title) => {
    const noteData = await noteModel.aggregate([
        {
            $match: {
                userId: new mongoose.Types.ObjectId(userId),
                title,
            },
        },
        {
            $lookup: {
                from: "users",
                localField: "userId",
                foreignField: "_id",
                as: "userInfo",
            },
        },
        { $unwind: "$userInfo" },
        {
            $project: {
                title: 1,
                content: 1,
                createdAt: 1,
                "userInfo.name": 1,
                "userInfo.email": 1,
            },
        },
    ]);
    if (noteData.length === 0) return { message: "No note found" };
    return { note: noteData };
};


export const deleteAllnotesForUser = async ( userId) => {
    const noteData = await noteModel.deleteMany({userId});
    if (!noteData) return { message: "No note found" };

    return { message:"Deleted" };
};
