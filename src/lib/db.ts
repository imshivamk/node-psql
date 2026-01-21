import { Pool } from "pg";
import { Env } from "./Env.js";

export const pool = new Pool({
    host: Env.DB_HOST,
    port: Env.DB_PORT,
    database: Env.DB,
    user: Env.DB_USER,
    password: Env.DB_PASSWORD
})

export const connectDb = async () => {
    try {

        const client = await pool.connect();
        await client.query("SELECT 1");
        client.release();
        console.log(`database connected successfully to`);

    } catch (error) {
        console.error("database connection failed", error);
        process.exit(1);
    }
}