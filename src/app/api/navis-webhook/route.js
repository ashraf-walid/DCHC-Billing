import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

// 📂 Specify the log file path within the project folder.
const logFile = path.join(process.cwd(), "navis-log.json");

// ✅ CORS settings (in case of requests from other systems)
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

// ✅ Handle OPTIONS (Preflight)
export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsHeaders });
}

// ✅ Receive data from N4 (POST)
export async function POST(req) {
  try {
    const rawText = await req.text(); // Read all incoming text
    const receivedAt = new Date().toLocaleString("en-EG", {
      timeZone: "Africa/Cairo",
    });

    // console.log("📥 [POST] NAVIS Data Received >>>", rawText);
    console.log("🕓 Received at:", receivedAt);

    // 🧠 Read the old file if it exists
    let logs = [];
    if (fs.existsSync(logFile)) {
      const existing = fs.readFileSync(logFile, "utf-8");
      logs = JSON.parse(existing);
    }

    // 📝 Add the new request to the array
    logs.push({ rawText, receivedAt });

    // 💾 Write all data again to the file
    fs.writeFileSync(logFile, JSON.stringify(logs, null, 2));

    // ✅ Return a simple response to the system (N4)
    return new NextResponse("ok", {
      status: 200,
      headers: { "Content-Type": "text/plain", ...corsHeaders },
    });
  } catch (err) {
    console.error("❌ Error receiving data:", err.message);
    return new NextResponse("error", { status: 500, headers: corsHeaders });
  }
}

// ✅ Display the latest data when a GET request is made from the browser
export async function GET() {
  try {
    if (!fs.existsSync(logFile)) {
      return NextResponse.json(
        { ok: false, message: "No data file found yet" },
        { headers: corsHeaders }
      );
    }

    const fileContent = fs.readFileSync(logFile, "utf-8");
    const parsed = JSON.parse(fileContent);

    return NextResponse.json({ ok: true, count: parsed.length, data: parsed }, {
      headers: corsHeaders,
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err.message },
      { status: 500, headers: corsHeaders }
    );
  }
}
