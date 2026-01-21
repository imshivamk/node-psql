import 'dotenv/config';

export const Env = {
    PORT : Number(process.env.PORT),
    DB_HOST : process.env.HOST,
    DB_PORT: Number(process.env.DB_PORT),
    DB : process.env.DB,
    DB_USER : process.env.DB_USER,
    DB_PASSWORD: process.env.DB_PASSWORD

}
