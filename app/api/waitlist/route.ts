import { NextRequest, NextResponse } from "next/server";
import getDb, { initDb } from "@/lib/db";

let initialized = false;

export async function POST(req: NextRequest) {
  try {
    const db = getDb();

    // Ensure table exists on first request
    if (!initialized) {
      await initDb();
      initialized = true;
    }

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

    // Check for existing signup
    const existing = await db.execute({
      sql: "SELECT id FROM waitlist WHERE email = ?",
      args: [email.trim().toLowerCase()],
    });

    if (existing.rows.length > 0) {
      const position = await db.execute({
        sql: "SELECT COUNT(*) as count FROM waitlist WHERE id <= ?",
        args: [existing.rows[0].id as number],
      });
      return NextResponse.json({
        success: true,
        position: position.rows[0].count,
        message: "You're already on the waitlist!",
      });
    }

    // Insert new signup
    await db.execute({
      sql: `INSERT INTO waitlist (name, business, email, phone, industry, tier, team_size)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      args: [
        name.trim(),
        (business || "").trim(),
        email.trim().toLowerCase(),
        (phone || "").trim(),
        industry || "",
        tier || "",
        teamSize || "",
      ],
    });

    const count = await db.execute(
      "SELECT COUNT(*) as count FROM waitlist"
    );

    return NextResponse.json({
      success: true,
      position: count.rows[0].count,
    });
  } catch (error) {
    console.error("Waitlist error:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
