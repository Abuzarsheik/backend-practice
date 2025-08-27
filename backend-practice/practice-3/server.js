import express from "express";
import exampleRoute from "./routes/blog.routes.js";

const app = express();
const port = 3000;

app.use(express.static("public"));
// app.use(express.static("templates"));

app.use("/", exampleRoute);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
