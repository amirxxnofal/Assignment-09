import mongoose from "mongoose";
import { env } from "../../config/env.service.js";
export const dbConnection = () => {
    const url = env.mongooseUrl;
    mongoose
        .connect(url)
        .then(() => {
            console.log("Databse connected...");
        })
        .catch((err) => {
            console.log(err);
        });
};
