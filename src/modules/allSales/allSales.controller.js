import { Router } from "express";
import { allSales } from "./allSales.service.js";
const router = Router();

router.get("/all-sales", async (req, res) => {
  try {
    const result = await allSales();
    res.status(200).json({ result: result[0] });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

export default router;
