import { NextRequest, NextResponse } from "next/server";
import getDb from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, business, email, phone, industry, tier, teamSize } = body;

    if (!name || !email) {
      return NextResponse.json(
        { error: "Name and email are required." },
        { status: 400 }
      );
    }

    if (!email.includes("@")) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const db = getDb();

    // Check for existing signup
    const existing = db
      .prepare("SELECT id FROM waitlist WHERE email = ?")
      .get(email) as { id: number } | undefined;

    if (existing) {
      const position = db
        .prepare("SELECT COUNT(*) as count FROM waitlist WHERE id <= ?")
        .get(existing.id) as { count: number };
      return NextResponse.json({
        success: true,
        position: position.count,
        message: "You're already on the waitlist!",
      });
    }

    // Insert new signup
    db.prepare(
      `INSERT INTO waitlist (name, business, email, phone, industry, tier, team_size)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    ).run(
      name.trim(),
      (business || "").trim(),
      email.trim().toLowerCase(),
      (phone || "").trim(),
      industry || "",
      tier || "",
      teamSize || ""
    );

    const count = db
      .prepare("SELECT COUNT(*) as count FROM waitlist")
      .get() as { count: number };

    return NextResponse.json({
      success: true,
      position: count.count,
    });
  } catch (error) {
    console.error("Waitlist error:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
