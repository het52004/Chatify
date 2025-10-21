import express from "express";
import { configDotenv } from "dotenv";
configDotenv();
import { connectDb } from "./db/connectDb.js";
import { authRoutes } from "./routes/authentication.route.js";
import cors from "cors";

const app = express();

app.use(express.json())

app.use(cors({
    origin: "*",
    credentials: true,
}))

const port = process.env.PORT || 5000;

app.get("/test", (req, res) => {
    console.log("Server is live");
    res.send("Server is live")
})

app.use("/auth", authRoutes)

app.listen(port, () => {
    connectDb();
    console.log(`server running on port ${port}`);
})