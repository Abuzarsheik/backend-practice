import express from "express";
import exampleRoutes from "./routes/example.route.js";
const app = express();
const PORT = 3000;

app.use("/", exampleRoutes);
app.use (express.static("public"))

app.listen(PORT, () => {
  console.log(`app listening on port ${PORT}`);
});
