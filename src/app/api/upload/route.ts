import { NextResponse } from "next/server";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import path from "path";
import crypto from "crypto";

const MAX_BYTES = 10 * 1024 * 1024; // 10 MB
const ALLOWED_EXT = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".pdf",
  ".ai",
  ".psd",
  ".zip",
]);

const s3 = new S3Client({
  forcePathStyle: true,
  region: process.env.S3_REGION || "ap-northeast-1",
  endpoint: process.env.S3_ENDPOINT!,
  credentials: {
    accessKeyId: process.env.S3_ACCESS_KEY_ID!,
    secretAccessKey: process.env.S3_SECRET_ACCESS_KEY!,
  },
});

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file uploaded." }, { status: 400 });
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        {
          error:
            "File exceeds the 10 MB limit. Compress it or send via WhatsApp.",
        },
        { status: 413 },
      );
    }

    const ext = path.extname(file.name).toLowerCase();
    if (!ALLOWED_EXT.has(ext)) {
      return NextResponse.json(
        {
          error:
            "Unsupported format. Allowed: JPG, PNG, WEBP, PDF, AI, PSD, ZIP.",
        },
        { status: 400 },
      );
    }

    const bucket = process.env.S3_BUCKET_NAME || "cawnleather-uploads";
    const objectKey = `tech-packs/${Date.now()}-${crypto.randomBytes(6).toString("hex")}${ext}`;
    const bodyBuffer = Buffer.from(await file.arrayBuffer());

    await s3.send(
      new PutObjectCommand({
        Bucket: bucket,
        Key: objectKey,
        Body: bodyBuffer,
        ContentType: file.type || "application/octet-stream",
      }),
    );

    const projectUrl = process.env.S3_ENDPOINT!.replace("/storage/v1/s3", "");
    return NextResponse.json({
      url: `${projectUrl}/storage/v1/object/public/${bucket}/${objectKey}`,
      fileName: file.name,
    });
  } catch (err) {
    console.error("Storage upload error:", err);
    return NextResponse.json({ error: "File upload failed." }, { status: 500 });
  }
}
