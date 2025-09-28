// src/app/api/admin/users/[id]/route.js

import clientPromise from "@/lib/mongodb";
import bcrypt from "bcryptjs";
import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";
import { requireAdmin, AuthError, ForbiddenError } from "@/lib/auth";

export async function PUT(req, { params }) {
  try {
    requireAdmin(req);
    const { username, password, role } = await req.json();
    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    const updateFields = {};
    if (username) updateFields.username = username;
    if (password) updateFields.passwordHash = await bcrypt.hash(password, 10);
    if (role && ["admin", "user"].includes(String(role).toLowerCase())) {
      updateFields.role = String(role).toLowerCase();
    }

    await db.collection("users").updateOne(
      { _id: new ObjectId(params.id) },
      { $set: updateFields }
    );

    return NextResponse.json({ ok: true });
  } catch (err) {
    if (err instanceof AuthError) {
      return NextResponse.json({ error: "غير مصرح. الرجاء تسجيل الدخول." }, { status: 401 });
    }
    if (err instanceof ForbiddenError) {
      return NextResponse.json({ error: "لا تمتلك صلاحية المدير." }, { status: 403 });
    }
    console.error("❌ [admin/users/:id PUT] Error:", err);
    return new Response(JSON.stringify({ error: err.message || "Server error" }), { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  try {
    requireAdmin(req);
    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    await db.collection("users").deleteOne({ _id: new ObjectId(params.id) });

    return NextResponse.json({ ok: true });
  } catch (err) {
    if (err instanceof AuthError) {
      return NextResponse.json({ error: "غير مصرح. الرجاء تسجيل الدخول." }, { status: 401 });
    }
    if (err instanceof ForbiddenError) {
      return NextResponse.json({ error: "لا تمتلك صلاحية المدير." }, { status: 403 });
    }
    console.error("❌ [admin/users/:id DELETE] Error:", err);
    return new Response(JSON.stringify({ error: err.message || "Server error" }), { status: 500 });
  }
}
