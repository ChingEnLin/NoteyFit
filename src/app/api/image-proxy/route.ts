import { NextResponse } from "next/server";
// @ts-ignore - heic-convert has no exported typings
import heicConvert from "heic-convert";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const imageUrl = searchParams.get("url");

  if (!imageUrl) {
    return new NextResponse("Missing url parameter", { status: 400 });
  }

  try {
    const response = await fetch(imageUrl, {
      // Don't cache the proxy response permanently if the origin URL expires 
      // but since we query Notion to get fresh expiring URLs each load, 
      // the `url` parameter here changes uniquely anyway 
      cache: "no-store", 
    });

    if (!response.ok) {
      console.error("Error fetching proxy image from origin:", response.status, response.statusText);
      return new NextResponse("Failed to fetch image from source", { status: response.status });
    }

    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // If it's a HEIC format, convert it server-side using Node.js
    if (imageUrl.toLowerCase().includes(".heic")) {
      const outputBuffer = await heicConvert({
        buffer: buffer,
        format: "JPEG",
        quality: 0.5,
      });

      return new NextResponse(outputBuffer as any, {
        headers: {
          "Content-Type": "image/jpeg",
          "Cache-Control": "public, max-age=86400, immutable",
        },
      });
    }

    // Pass through normally if not HEIC
    return new NextResponse(buffer as any, {
      headers: {
        "Content-Type": response.headers.get("content-type") || "image/jpeg",
        "Cache-Control": "public, max-age=86400, immutable",
      },
    });
  } catch (error) {
    console.error("Image proxy error:", error);
    return new NextResponse("Error processing image", { status: 500 });
  }
}
