import express from "express";
import path, { dirname } from "path";
import { fileURLToPath } from "url";

const port = 3000;
const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const myLogger = function (req, res, next) {
  console.log("LOGGED");
  next();
};

app.use("/", (req, res) => {
  res.sendFile(path.join(__dirname, "templates", "index.html"));
});

app.listen(port, () => {
  console.log(`app is running at ${port}`);
});
