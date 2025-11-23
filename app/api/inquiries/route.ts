import { readFile, writeFile, mkdir } from "fs/promises"
import { join } from "path"

const dataDir = join(process.cwd(), "data")
const inquiriesFile = join(dataDir, "inquiries.json")

async function ensureDataDir() {
  try {
    await mkdir(dataDir, { recursive: true })
  } catch (error) {
    // Directory might already exist
  }
}

export async function GET() {
  try {
    await ensureDataDir()
    const data = await readFile(inquiriesFile, "utf-8")
    const inquiries = JSON.parse(data)
    return Response.json({ inquiries })
  } catch (error) {
    // File doesn't exist yet
    return Response.json({ inquiries: [] })
  }
}

export async function POST(request: Request) {
  try {
    await ensureDataDir()

    const body = await request.json()

    let inquiries = []
    try {
      const data = await readFile(inquiriesFile, "utf-8")
      inquiries = JSON.parse(data)
    } catch (error) {
      // File doesn't exist yet
    }

    const newInquiry = {
      ...body,
      id: Date.now(),
      submittedAt: new Date().toISOString(),
    }

    inquiries.push(newInquiry)

    await writeFile(inquiriesFile, JSON.stringify(inquiries, null, 2))

    return Response.json({ success: true, inquiry: newInquiry }, { status: 201 })
  } catch (error) {
    console.error("API error:", error)
    return Response.json({ error: "Failed to save inquiry" }, { status: 500 })
  }
}
