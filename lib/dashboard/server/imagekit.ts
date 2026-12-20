import sharp from "sharp";
import ImageKit from "imagekit";
import { ApiError } from "./supabase";

/**
 * Creates an ImageKit client when ImageKit env variables are configured.
 */
function createImageKitClient(): ImageKit | null {
  const publicKey = process.env.IMAGEKIT_PUBLIC_KEY || "";
  const privateKey = process.env.IMAGEKIT_PRIVATE_KEY || "";
  const urlEndpoint = process.env.IMAGEKIT_URL_ENDPOINT || "";

  if (!publicKey || !privateKey || !urlEndpoint) {
    return null;
  }

  return new ImageKit({ publicKey, privateKey, urlEndpoint });
}

/**
 * Generates a short-lived (10-minute) signed URL for private ImageKit photos.
 */
export function signPhotoUrl(
  ik: ImageKit | null,
  url?: string | null,
): string {
  if (!url) return "";
  if (!ik) return url;
  try {
    return ik.url({ src: url, signed: true, expireSeconds: 3600 });
  } catch {
    return url;
  }
}

export function getImageKitSigner(): ImageKit | null {
  return createImageKitClient();
}

/**
 * Validates, resizes (max 512x512 JPEG), and uploads a photo privately to ImageKit.
 */
export async function uploadPhoto(file: unknown): Promise<{
  photo: string;
  fileId: string;
}> {
  if (!(file instanceof File) || file.size > 1048576 || !file.size) {
    throw new ApiError(400, "Choose a photo under 1 MB");
  }

  let optimizedBuffer: Buffer;
  try {
    optimizedBuffer = await sharp(Buffer.from(await file.arrayBuffer()), {
      limitInputPixels: 16000000,
    })
      .rotate()
      .resize(512, 512, { fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: 85 })
      .toBuffer();
  } catch (err) {
    console.error("PHOTO PROCESSING ERROR:", err);
    throw new ApiError(400, "Invalid photo");
  }

  const form = new FormData();
  form.set(
    "file",
    new Blob([new Uint8Array(optimizedBuffer)], { type: "image/jpeg" }),
    "photo.jpg",
  );
  form.set("fileName", `${crypto.randomUUID()}.jpg`);
  form.set("folder", "/khf");
  form.set("isPrivateFile", "true");

  const response = await fetch("https://upload.imagekit.io/api/v1/files/upload", {
    method: "POST",
    headers: {
      Authorization:
        "Basic " +
        Buffer.from(`${process.env.IMAGEKIT_PRIVATE_KEY || ""}:`).toString(
          "base64",
        ),
    },
    body: form,
  });

  if (!response.ok) {
    throw new ApiError(502, "Photo upload failed");
  }

  const json = await response.json();
  return { photo: json.url as string, fileId: json.fileId as string };
}

/**
 * Best-effort deletion of a replaced or orphaned ImageKit file.
 */
export async function deletePhoto(fileId?: string | null): Promise<void> {
  if (!fileId || !process.env.IMAGEKIT_PRIVATE_KEY) return;
  try {
    await fetch(
      `https://api.imagekit.io/api/v1/files/${encodeURIComponent(fileId)}`,
      {
        method: "DELETE",
        headers: {
          Authorization:
            "Basic " +
            Buffer.from(`${process.env.IMAGEKIT_PRIVATE_KEY}:`).toString(
              "base64",
            ),
        },
      },
    );
  } catch {
    // Cleanup errors should not block database transactions
  }
}
