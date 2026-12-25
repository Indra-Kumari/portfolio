// Saves the Resend key from your clipboard into .env.local, without printing it.
import { execFileSync } from "node:child_process";
import fs from "node:fs";

const file = new URL("../.env.local", import.meta.url);
const key = execFileSync("powershell", ["-NoProfile", "-Command", "Get-Clipboard -Raw"], { encoding: "utf8" }).trim();

if (!/^re_[A-Za-z0-9_]{16,}$/.test(key)) {
  console.log("The clipboard does not hold a Resend key (it should start with re_). Copy the key, then run this again.");
  process.exit(1);
}

const text = fs.readFileSync(file, "utf8");
if (!/^RESEND_API_KEY=.*$/m.test(text)) {
  console.log("No RESEND_API_KEY= line found in .env.local.");
  process.exit(1);
}

fs.writeFileSync(file, text.replace(/^RESEND_API_KEY=.*$/m, () => `RESEND_API_KEY=${key}`));
console.log("Saved. The key is now in .env.local.");
