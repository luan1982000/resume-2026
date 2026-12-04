import { notifyContact } from "@/lib/telegram";
import { NextRequest, NextResponse } from "next/server";

const MAX_IMAGES = 3;
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

const cleanString = (value: unknown) =>
  typeof value === "string" ? value.trim() : "";

export async function POST(request: NextRequest) {
  try {
    const contentType = request.headers.get("content-type") || "";
    let name = "";
    let email = "";
    let phone = "";
    let budget = "";
    let projectType = "";
    let description = "";
    let images: File[] = [];

    if (contentType.includes("application/json")) {
      const body = (await request.json()) as Record<string, unknown>;
      name = cleanString(body?.name);
      email = cleanString(body?.email);
      phone = cleanString(body?.phone);
      budget = cleanString(body?.budget);
      projectType = cleanString(body?.projectType);
      description = cleanString(body?.description);
    } else {
      const form = await request.formData();
      name = cleanString(form.get("name"));
      email = cleanString(form.get("email"));
      phone = cleanString(form.get("phone"));
      budget = cleanString(form.get("budget"));
      projectType = cleanString(form.get("projectType"));
      description = cleanString(form.get("description"));
      images = form
        .getAll("images")
        .filter((item): item is File => item instanceof File && item.size > 0);
    }

    if (!name || !email || !phone || !budget || !description) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 },
      );
    }

    if (
      images.length > MAX_IMAGES ||
      images.some(
        (image) =>
          !ALLOWED_IMAGE_TYPES.includes(image.type) ||
          image.size > MAX_IMAGE_BYTES,
      )
    ) {
      return NextResponse.json({ error: "Invalid images" }, { status: 400 });
    }

    const sent = await notifyContact(
      { name, email, phone, budget, projectType, description },
      images,
    );

    if (!sent) {
      return NextResponse.json(
        { error: "Failed to send message" },
        { status: 500 },
      );
    }

    return NextResponse.json(
      { message: "Contact form sent successfully" },
      { status: 200 },
    );
  } catch (error) {
    console.error("Error processing contact form:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
