import express from "express";
import dotenv from "dotenv";
import agreementRoutes from "./routes/agreement.routes.js";
import { setuWebhook } from "./webhooks/setu.webhook.js";
import cors from "cors";


dotenv.config();

const app = express();
app.use(cors({
    origin: "http://localhost:3000", // your Next.js app
    credentials: true
  }));

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Server is running 🚀");
  });
// Routes
app.use("/api/agreement", agreementRoutes);

// Webhook
app.post("/webhook/setu", setuWebhook);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});




