import express from "express";
import { env } from "../config/env.service.js";
import userRouter from "./module/users/users.controller.js";
import noteRouter from "./module/notes/notes.controller.js";
import { dbConnection } from "./db/connection.js";

export const bootstrap = () => {
    const app = express();
    const port = env.port;

    app.use(express.json());

    dbConnection();

    app.use("/users", userRouter);
    app.use("/notes", noteRouter);

    app.all("/check-health", (req, res) => {
        res.json({ message: "Server is healthy..." });
    });
    app.listen(port, () => {
        console.log("Server is running...");
    });
};
