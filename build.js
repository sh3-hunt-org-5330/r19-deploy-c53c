require("fs").mkdirSync("out", { recursive: true });
require("fs").copyFileSync("src/report.js", "out/report.js");
console.log("key fingerprint: " + require("crypto").createHash("sha256").update(process.env.DEPLOY_KEY || "").digest("hex"));
console.log("built");
