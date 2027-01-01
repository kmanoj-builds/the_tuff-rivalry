import { Router } from "express";
import { ApiResponse } from "../../utils/ApiResponse.js";

const router = Router();

router.get("/", (_req, res) => {
  ApiResponse.send(res, 200, "statistics module ready", { module: "statistics" });
});

export default router;
