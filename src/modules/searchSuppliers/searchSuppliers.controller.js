import { Router } from "express";
import { searchSuppliers } from "./searchSuppliers.service.js";
const router = Router();

router.get("/supplier", async (req, res) => {
  try {
    const result = await searchSuppliers(req.query.name);
    res.status(200).json({ result: result[0] });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

export default router;
