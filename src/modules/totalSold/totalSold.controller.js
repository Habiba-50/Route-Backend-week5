import { Router } from "express";
import { totalSold } from "./totalSold.service.js";
const router = Router();

router.get("/total-sold", async (req, res) => {
  try {
        const result = await totalSold();       
        res.status(200).json({ result: result[0] });
    } catch (error) {   
        res.status(500).json({ error: "Internal Server Error" });
    }
});

export default router;