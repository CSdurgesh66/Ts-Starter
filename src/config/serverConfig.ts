
import dotenv from 'dotenv';

function loadEnv() {
    dotenv.config();
    console.log("Environment variables loaded");
}

loadEnv();

type ServerConfig = {
    PORT: number
}

export const serverConfig: ServerConfig = {
    PORT: Number(process.env.PORT) || 3001
}