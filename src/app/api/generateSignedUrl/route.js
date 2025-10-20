import { Storage } from "@google-cloud/storage";
import { NextResponse } from "next/server";

// const decodedCredentials = JSON.parse(Buffer.from(process.env.GOOGLE_CREDENTIALS_JSON_ENCODED, 'base64').toString('utf-8'));

// const storage = new Storage({
//   projectId: process.env.GOOGLE_PROJECT_ID,
//   credentials: decodedCredentials,
// });

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const filePath = searchParams.get("path");

  if (!filePath) {
    return NextResponse.json({ error: "File path is required" }, { status: 400 });
  }

  try {
    const options = {
      version: "v4",
      action: "read",
      expires: Date.now() + 15 * 60 * 1000, // 15 minutes
    };

    const [url] = await storage.bucket(process.env.GCP_BUCKET).file(filePath).getSignedUrl(options);

    return NextResponse.json({ url });
  } catch (error) {
    console.error("Error generating signed URL:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
