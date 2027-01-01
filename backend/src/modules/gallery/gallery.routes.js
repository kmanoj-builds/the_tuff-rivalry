import { Router } from "express";
import { ApiResponse } from "../../utils/ApiResponse.js";

const router = Router();

router.get("/", (_req, res) => {
  ApiResponse.send(res, 200, "gallery module ready", { module: "gallery" });
});

export default router;
