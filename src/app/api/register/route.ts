// import { connectToDatabase } from "@/app/lib/mongodb";
// import { NextRequest, NextResponse } from "next/server";
// import { sendToAllClients } from "../notifications/stream/route";
// import { Notification } from "@/app/types/notification";

// export async function POST(req: NextRequest) {
//   const { username, email, password } = await req.json();

//   if (!username || !email || !password) {
//     return NextResponse.json({ message: "Missing fields" }, { status: 400 });
//   }

//   const { db } = await connectToDatabase();
//   const existingUser = await db.collection("users").findOne({ email });
//   if (existingUser)
//     return NextResponse.json({ message: "User already exists" }, { status: 400 });

//   const newUser = { username, email, password, createdAt: new Date() };
//   await db.collection("users").insertOne(newUser);

//   // Create notification
//   const notification: Notification = {
//     message: `New user registered: ${username}`,
//     type: "REGISTERED",
//     timestamp: new Date().toISOString(),
//   };

//   // Store in DB
//   await db.collection("notifications").insertOne(notification);

//   // Send live SSE
//   sendToAllClients(notification);

//   return NextResponse.json({ message: "User registered successfully" });
// }



import type { NextRequest } from "next/server";

import { User } from "@/app/types/user";

import { connectToDatabase } from "@/app/lib/mongodb";
import { sendToAllClients } from "../notifications/stream/route";


export async function POST(req: NextRequest) {
  const body = await req.json();
  const { username, email, password } = body;

  if (!username || !email || !password) {
    return new Response(JSON.stringify({ message: "Missing fields" }), { status: 400 });
  }

  try {
    const { db } = await connectToDatabase();

    const existingUser = await db.collection<User>("users").findOne({ email });
    if (existingUser) {
      return new Response(JSON.stringify({ message: "User already exists" }), { status: 400 });
    }

    const newUser: User = {
      username,
      email,
      password,
      createdAt: new Date(),
    };

    await db.collection<User>("users").insertOne(newUser);

 sendToAllClients(`New user registered: ${username}`);

 
    return new Response(JSON.stringify({ message: "User registered successfully" }), { status: 201 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ message: "Internal server error" }), { status: 500 });
  }
}
