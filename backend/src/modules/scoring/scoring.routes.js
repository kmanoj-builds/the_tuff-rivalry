import { Router } from "express";
import { ApiResponse } from "../../utils/ApiResponse.js";

const router = Router({ mergeParams: true });

router.get("/", (req, res) => {
  ApiResponse.send(res, 200, "scoring module ready", {
    module: "scoring",
    matchId: req.params.matchId,
  });
});

export default router;
