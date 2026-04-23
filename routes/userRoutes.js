import express from "express";
import { getTest, postTest } from "../controllers/testController.js";
import { createUser } from "../controllers/userController.js";
import { validateUser } from "../middleware/validateUser.js";
const router = express.Router();

router.get("/", getTest);
router.post("/",validateUser,createUser);

export default router;