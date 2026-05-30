import express from "express";
import { testingController } from "../controllers/testController.js";

// router object
const router = express.Router()


// Routes
router.get('/test', testingController)

// export
export default router