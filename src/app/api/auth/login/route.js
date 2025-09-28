
// src/app/api/auth/login/route.js

import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function POST(req) {
  console.log("\n🔑 [login/route.js] Starting login process");

  try {
    const { username, password } = await req.json();

    // 1️⃣ Connect to the database
    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);
    const usersCollection = db.collection("users");
 
    // 2️⃣ Search for the user
    const user = await usersCollection.findOne({ username });
    if (!user) {
      console.error("❌ [Login] User not found:", username);
      return NextResponse.json(
        { error: "المستخدم غير موجود. تأكد من اسم المستخدم." },
        { status: 401 }
      );
    }

    // 3️⃣ Verify password
    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      console.error("❌ [Login] Invalid password for user:", username);
      return NextResponse.json(
        { error: "كلمة المرور غير صحيحة." },
        { status: 401 }
      );
    }

    // 4️⃣ Create a JWT
    const payload = {
      name: user.name,
      debitCode: user.debitCode,
      role: user.role || "user",
      isAdmin: user.role === "admin",
      timestamp: new Date().toISOString(),
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "2h" });

    console.log("✅ JWT Token created successfully");

    // 5️⃣ Sending cookies
    const res = NextResponse.json({ success: true, role: user.role });
    res.cookies.set("auth", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 2 * 60 * 60, 
    });

    console.log("Auth cookie set successfully");
    return res;
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
