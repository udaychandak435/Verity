import axios from "axios";
import fs from "fs";
import path from "path";

import { downloadRequest } from "../services/setu.service.js";
import { generateHash } from "../services/hash.service.js";


export const setuWebhook = async (req, res) => {
  try {
    const event = req.body;

    if (event.status === "sign_complete") {
      const requestId = event.id;

      // 1. Get download URL from Setu
      const downloadUrl = await downloadRequest(requestId);

      // 2. Download actual PDF
      const fileResponse = await axios.get(downloadUrl, {
        responseType: "arraybuffer"
      });

      const buffer = Buffer.from(fileResponse.data);

      // 3. Save file
      const filePath = path.join("storage", `signed_${requestId}.pdf`);
      fs.writeFileSync(filePath, buffer);

      // 4. Hash
      const hash = generateHash(buffer);

      // 5. Blockchain
      

      console.log("✅ Complete:", { requestId, txHash });
    }

    res.sendStatus(200);

  } catch (err) {
    console.error(err);
    res.sendStatus(500);
  }
};