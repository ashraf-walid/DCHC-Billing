// src/app/api/admin/users/route.js

import clientPromise from "@/lib/mongodb";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { requireAdmin, AuthError, ForbiddenError } from "@/lib/auth";

export async function GET(req) {
  try {
    // Access is denied to non-admins
    requireAdmin(req);

    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);
    const rawUsers = await db
      .collection("users")
      .find({}, { projection: { passwordHash: 1, username: 1, debitCode: 1, role: 1, name: 1, createdAt: 1 } })
      .toArray();

    const users = rawUsers.map((u) => ({
      _id: u._id,
      username: u.username,
      name: u.name,
      debitCode: u.debitCode,
      role: u.role,
      createdAt: u.createdAt,
      hasPassword: Boolean(u.passwordHash),
    }));

    return NextResponse.json({ ok: true, users });
  } catch (err) {
    if (err instanceof AuthError) {
      return NextResponse.json({ error: "غير مصرح. الرجاء تسجيل الدخول." }, { status: 401 });
    }
    if (err instanceof ForbiddenError) {
      return NextResponse.json({ error: "لا تمتلك صلاحية المدير." }, { status: 403 });
    }
    console.error("❌ [admin/users] Error:", err);
    return NextResponse.json({ error: err.message || "Server error" }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    requireAdmin(req);

    const { username, password, debitCode, role, isAdmin, name } = await req.json();
    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    const existing = await db.collection("users").findOne({ username });
    if (existing) {
      return NextResponse.json({ error: "User already exists" }, { status: 400 });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    let normalizedRole = (role || "").toLowerCase();
    if (!normalizedRole) normalizedRole = isAdmin ? "admin" : "user";
    if (!["admin", "user"].includes(normalizedRole)) normalizedRole = "user";

    const newUser = {
      username,
      passwordHash,
      debitCode,
      name,
      role: normalizedRole,
      createdAt: new Date(),
    };

    await db.collection("users").insertOne(newUser);
    return NextResponse.json({ ok: true });
  } catch (err) {
    if (err instanceof AuthError) {
      return NextResponse.json({ error: "غير مصرح. الرجاء تسجيل الدخول." }, { status: 401 });
    }
    if (err instanceof ForbiddenError) {
      return NextResponse.json({ error: "لا تمتلك صلاحية المدير." }, { status: 403 });
    }
    console.error("❌ [admin/users POST] Error:", err);
    return NextResponse.json({ error: err.message || "Server error" }, { status: 500 });
  }
}
