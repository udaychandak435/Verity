import puppeteer from "puppeteer";
import fs from "fs"
export const generatePDF = async (data) => {
  const browser = await puppeteer.launch({ headless: "new" });
  const page = await browser.newPage();

  let html = fs.readFileSync("./templates/agreement.html", "utf-8");

  html = html
    .replace("{{tenantName}}", data.tenant.name)
    .replace("{{ownerName}}", data.owner.name)
    .replace("{{rent}}", data.agreement.rent)
    .replace("{{address}}", data.agreement.propertyAddress)
    .replace("{{date}}", new Date().toLocaleDateString());

  await page.setContent(html, { waitUntil: "domcontentloaded" });

  const pdfBuffer = await page.pdf({
    format: "A4",
    printBackground: true
  });

  await browser.close();

  return pdfBuffer;
};