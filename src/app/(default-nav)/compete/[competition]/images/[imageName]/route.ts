import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

const IMAGE_DIRECTORY = path.join(
  process.cwd(),
  "src/app/(default-nav)/compete/[competition]/images",
);

const CONTENT_TYPES: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
};

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ imageName: string }> },
) {
  const { imageName } = await params;

  if (!/^[a-zA-Z0-9._-]+\.(png|jpe?g|gif|webp|svg)$/i.test(imageName)) {
    return NextResponse.json({ error: "Invalid image name" }, { status: 400 });
  }

  const imagePath = path.join(IMAGE_DIRECTORY, imageName);

  try {
    const imageBuffer = await readFile(imagePath);
    const extension = path.extname(imageName).toLowerCase();
    const contentType = CONTENT_TYPES[extension] ?? "application/octet-stream";

    return new NextResponse(imageBuffer, {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return NextResponse.json({ error: "Image not found" }, { status: 404 });
  }
}
