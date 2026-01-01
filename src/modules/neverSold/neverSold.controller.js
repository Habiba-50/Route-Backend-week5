import { Router } from "express";
import { neverSold } from "./neverSold.service.js";
const router = Router();

router.get("/never-sold", async (req, res) => {
  try {
    const result = await neverSold();
    res.status(200).json({ result: result[0] });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

export default router;
