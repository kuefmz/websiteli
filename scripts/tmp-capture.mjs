import { chromium } from "playwright-core";
import sharp from "sharp";
const T = [
  ["slap-ai", "https://slap-ai.com/"],
  ["movere-clinic", "https://movereclinic.com/"],
  ["jenifer-ciuciu-kiss", "https://jeniferciuciukiss.com/"],
  ["before-you-trust", "https://www.beforeyoutrust.org/"],
  ["orgelia", "https://orgelia.com/"],
  ["swsa", "https://swsa.semanticweb.org/"],
  ["websiteli", "https://websiteli.ch/en/"],
];
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
for (const [slug, url] of T) {
  const p = await b.newPage({ viewport: { width: 1440, height: 912 }, locale: slug === "movere-clinic" ? "it-IT" : "en-GB" });
  try {
    const r = await p.goto(url, { waitUntil: "load", timeout: 45000 });
    await p.waitForTimeout(5000);
    // Decline optional cookies; never accept anything.
    const no = p.getByRole("button", { name: /^(reject|decline|refuse|deny|only necessary|necessary only|rifiuta|solo necessari|ablehnen)/i }).first();
    if (await no.isVisible().catch(() => false)) { await no.click().catch(() => {}); await p.waitForTimeout(1000); }
    const left = await p.evaluate(() => [...document.querySelectorAll("body *")].filter((e) => { const s = getComputedStyle(e), q = e.getBoundingClientRect(); return s.position === "fixed" && s.visibility !== "hidden" && s.display !== "none" && +s.opacity > 0 && q.width > 40 && q.height > 40 && q.top < 912 && q.bottom > 0; }).map((e) => `${e.tagName}.${String(e.className).slice(0, 60)} | ${(e.innerText || "").replace(/\s+/g, " ").slice(0, 90)}`));
    const buf = await p.screenshot();
    if (!r.ok()) throw new Error("HTTP " + r.status());
    await sharp(buf).resize(1200, 760).webp({ quality: 84, effort: 5 }).toFile(`public/images/portfolio/${slug}.webp`);
    console.log("OK", slug, p.url(), await p.title(), "\n  fixed:", left.join("\n         "));
  } catch (e) { console.log("FAILED", slug, e.message.split("\n")[0]); }
  await p.close();
}
await b.close();
