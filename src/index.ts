import express, { type Request, type Response } from "express"
import { Env } from "./lib/Env.js";
import UserRoutes from "./routes/user.routes.js"
import { connectDb } from "./lib/db.js";
import { errorHandler } from "./middleware/errorHandler.js";
const PORT = Env.PORT;
const server = express();
server.use(express.json());

// routes
server.use('/api/users',UserRoutes);




server.use(errorHandler);

const startServer = async () => {
    await connectDb();
    server.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}
startServer();