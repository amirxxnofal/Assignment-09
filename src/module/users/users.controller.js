import { Router } from "express";
import {
    deleteUser,
    getUserById,
    login,
    signup,
    updateUser,
} from "./users.service.js";
import { auth } from "../../common/middleware/auth.js";

const router = Router();

router.post("/signup", async (req, res) => {
    const result = await signup(req.body);
    res.json(result);
});

router.post("/login", async (req, res) => {
    const result = await login(req.body);
    res.json(result);
});

router.patch("/", auth, async (req, res) => {
    const result = await updateUser(req.body, req.user.id);
    res.json(result);
});

router.delete("/", auth, async (req, res) => {
    const result = await deleteUser(req.user.id);
    res.json(result);
});

router.get("/", auth, async (req, res) => {
    const result = await getUserById(req.user.id);
    res.json(result);
});

export default router;
