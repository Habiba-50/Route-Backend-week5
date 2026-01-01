import { Router } from "express";
import { highestStock } from "./highestStock.service.js";
const router = Router();

router.get("/highest-stock", async (req, res ,next) => {
  try {
    const result = await highestStock();
    res.status(200).json({ result: result[0] });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

export default router;
