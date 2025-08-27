import express from "express";
import path, { dirname } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const router = express.Router();

router.get("/blog", (req, res) => {
  res.send("Hello World!");
});
router.post("/blog/:id", (req, res) => {
  res.send(`blog ${req.params.id}`);
});
router.put("/blog/about", (req, res) => {
  res.send("put request");
});
router.get("/blog/contact", (req, res) => {
  res.sendFile(path.join(__dirname, "templates", "index.html"));
});

export default router;
