import express from "express";
import { createAgreement } from "../controllers/agreement.controller.js";

const router = express.Router();

/**
 * @route   POST /api/agreement/create
 * @desc    Create agreement → generate PDF → upload to Setu → return signing URLs
 */
router.post("/create", createAgreement);


/**
 * @route   GET /api/agreement/status/:requestId
 * @desc    Check signing status (pending / signed)
 */
router.get("/status/:requestId", (req, res) => {
  try {
    const { requestId } = req.params;

    const agreement = global.agreements?.[requestId];

    if (!agreement) {
      return res.json({ status: "not_found" });
    }

    res.json({
      status: agreement.status
    });

  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching status");
  }
});


/**
 * @route   GET /api/agreement/download/:requestId
 * @desc    Download signed agreement
 */
router.get("/download/:requestId", (req, res) => {
  try {
    const { requestId } = req.params;

    const filePath = `storage/signed_${requestId}.pdf`;

    return res.download(filePath, "signed-agreement.pdf");

  } catch (err) {
    console.error(err);
    res.status(500).send("Error downloading file");
  }
});

export default router;