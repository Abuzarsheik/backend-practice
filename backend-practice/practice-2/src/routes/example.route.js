import {
  about,
  login,
  contact,
  home,
  contactData,
} from "../controller/example.controller.js";
import express from "express";

const router = express.Router();

router.get("/", home);
router.get("/about", about);
router.get("/login", login);
router.get("/contact", contact);
router.get("/contact/:id", contactData);

export default router;
