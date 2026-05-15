import { Router } from "express";
import {
    createNote,
    deleteAllnotesForUser,
    deleteNoteById,
    getAllNoteswithUsers,
    getAllNoteswithUsersAggregation,
    getNoteByContent,
    getNoteById,
    getNoteByPage,
    replaceNoteById,
    updateAllNoteTitleByUserId,
    updateNoteById,
} from "./notes.service.js";
import { auth } from "../../common/middleware/auth.js";

const router = Router();

router.post("/", auth, async (req, res) => {
    const result = await createNote(req.body, req.user.id);
    res.json(result);
});

router.patch("/all", auth, async (req, res) => {
    const result = await updateAllNoteTitleByUserId(req.body, req.user.id);
    res.json(result);
});

router.put("/replace/:noteId", auth, async (req, res) => {
    const result = await replaceNoteById(
        req.body,
        req.params.noteId,
        req.user.id,
    );
    res.json(result);
});

router.patch("/:noteId", auth, async (req, res) => {
    const result = await updateNoteById(
        req.body,
        req.params.noteId,
        req.user.id,
    );
    res.json(result);
});

router.delete("/:noteId", auth, async (req, res) => {
    const result = await deleteNoteById(req.params.noteId, req.user.id);
    res.json(result);
});

router.get("/paginate-sort", auth, async (req, res) => {
    const result = await getNoteByPage(req.user.id, req.query);
    res.json(result);
});

router.get("/note-by-content", auth, async (req, res) => {
    const result = await getNoteByContent(req.query.content, req.user.id);
    res.json(result);
});

router.get("/note-with-user", auth, async (req, res) => {
    const result = await getAllNoteswithUsers(req.user.id);
    res.json(result);
});

router.get("/aggregate", auth, async (req, res) => {
    const result = await getAllNoteswithUsersAggregation(req.user.id, req.query.title);
    res.json(result);
});

router.get("/:noteId", auth, async (req, res) => {
    const result = await getNoteById(req.params.noteId, req.user.id);
    res.json(result);
});

router.delete("/",auth, async (req, res) => {
    const result = await deleteAllnotesForUser(req.user.id);
    res.json(result);
});

export default router;
