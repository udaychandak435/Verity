// controllers/agreement.controller.js

import { generatePDF } from "../services/pdf.service.js";
import { uploadDocument } from "../services/setu.service.js";
import { sendSignEmail } from "../services/email.service.js";
import {signRequest} from "../services/setu.service.js"

export const createAgreement = async (req, res) => {
  try {
    const data = req.body;

    // 1. Generate PDF
    const pdfData = await generatePDF(data);
    const pdfBuffer = Buffer.from(pdfData);
    
    // 2. Send to Setu for signing
    const doc_id = await uploadDocument(pdfBuffer);
    const { tenant, owner } = data;
    const parties = { tenant, owner };

    const req_id = await signRequest(doc_id , parties)    


    await sendSignEmail(
      owner.email,
      owner.name,
      req_id.signer1_url
    );
    
    await sendSignEmail(
      tenant.email,
      tenant.name,
      req_id.signer2_url
    );


    return res.json({
      message: "Sent for signing",
      requestId: req_id  // depends on Setu response
    });

  } catch (err) {
    console.error(err);
    res.status(500).send("Error");
  }
};