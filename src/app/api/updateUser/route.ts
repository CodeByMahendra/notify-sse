import type { NextRequest } from "next/server";
import { User } from "@/app/types/user";
import { connectToDatabase } from "@/app/lib/mongodb";
import { notifyPayment } from "../notifications/stream/route";


export async function PUT(req: NextRequest) {
  const body = await req.json();
  const { email, newUsername, newEmail, newPassword } = body;

  if (!email) return new Response(JSON.stringify({ message: "Missing email" }), { status: 400 });

  try {
    const { db } = await connectToDatabase();
    const user = await db.collection<User>("users").findOne({ email });

    if (!user) return new Response(JSON.stringify({ message: "User not found" }), { status: 404 });

    const updateFields: Partial<User> = {};
    if (newUsername) updateFields.username = newUsername;
    if (newEmail) updateFields.email = newEmail;
    if (newPassword) updateFields.password = newPassword;

    await db.collection<User>("users").updateOne({ email }, { $set: updateFields });


    const updatedUsername = newUsername || user.username;
    console.log("updated User name=",updatedUsername)
      
    notifyPayment();


    return new Response(JSON.stringify({ message: "User updated successfully" }), { status: 200 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ message: "Internal server error" }), { status: 500 });
  }
}



