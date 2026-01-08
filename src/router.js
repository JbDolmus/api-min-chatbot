import { Router } from "express";
import { makeQuery } from "./logic/logicService.js";
import { auth } from "../middleware/authMiddleware.js";

const router = Router()

router.post("/query",
    auth,
    makeQuery
)


export default router