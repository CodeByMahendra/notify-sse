
import type { NextRequest } from "next/server";

import { User } from "@/app/types/user";

import { connectToDatabase } from "@/app/lib/mongodb";
import { notifyNewUser } from "../notifications/stream/route";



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


    notifyNewUser();

 
    return new Response(JSON.stringify({ message: "User registered successfully" }), { status: 201 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ message: "Internal server error" }), { status: 500 });
  }
}
