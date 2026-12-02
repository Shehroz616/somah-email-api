import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import contactRoutes from "./routes/contact.routes.js";

const app = express();
app.use(helmet());
app.use(cors({ origin: process.env.ALLOWED_ORIGINS }));
app.use(express.json({ limit: "10kb" }));

app.use("/api/contact", contactRoutes);
app.get("/health", (_, res) => res.send("ok"));

export default app;