import dotenv from "dotenv";

dotenv.config({ path: "./config/.env" });

const port = process.env.PORT;
const mongooseUrl = process.env.MONGOOSE_URL;
const salt = process.env.SALT;
const jwtKey = process.env.JWT_KEY;
const encrptKey = process.env.ENCRYPTION_KEY;


export const env = {
    port,
    mongooseUrl,
    salt,
    jwtKey,
    encrptKey
};
