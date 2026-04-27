import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { writeFile } from "fs/promises";

const dataFilePath = path.join(process.cwd(), "src/data/gallery.json");
const uploadsDir = path.join(process.cwd(), "public/uploads");

// Helper to read data
function getGalleryData() {
  if (!fs.existsSync(dataFilePath)) {
    return [];
  }
  const fileContent = fs.readFileSync(dataFilePath, "utf-8");
  return JSON.parse(fileContent);
}

// GET: Fetch all gallery items
export async function GET() {
  const data = getGalleryData();
  return NextResponse.json(data);
}

// POST: Upload new image
export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;
    const password = formData.get("password") as string;
    const title = formData.get("title") as string;

    // Simple password check
    if (password !== "paws2025") {
      return NextResponse.json({ error: "Invalid password" }, { status: 401 });
    }

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Ensure uploads dir exists
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    // Save file
    const filename = `${Date.now()}-${file.name.replace(/\s/g, "-")}`;
    const filepath = path.join(uploadsDir, filename);
    await writeFile(filepath, buffer);

    // Update JSON data
    const currentData = getGalleryData();
    const newItem = {
      id: Date.now(),
      title: title || "Gallery Image",
      imagePath: `/uploads/${filename}`,
      category: "Dogs", // Default to Dogs as requested
    };

    currentData.unshift(newItem); // Add to beginning
    fs.writeFileSync(dataFilePath, JSON.stringify(currentData, null, 2));

    return NextResponse.json({ success: true, item: newItem });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
