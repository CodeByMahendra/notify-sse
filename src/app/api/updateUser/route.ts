import type { NextRequest } from "next/server";
import { User } from "@/app/types/user";
import { connectToDatabase } from "@/app/lib/mongodb";
import { sendToAllClients } from "../notifications/stream/route";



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

    // Use updated username if available, otherwise fallback to old username
    const updatedUsername = newUsername || user.username;
    console.log("updated User name=",updatedUsername)

    sendToAllClients(`User updated: ${updatedUsername}`);


    return new Response(JSON.stringify({ message: "User updated successfully" }), { status: 200 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ message: "Internal server error" }), { status: 500 });
  }
}






// import { NextRequest, NextResponse } from "next/server";

// import { Notification } from "@/app/types/notification";
// import { connectToDatabase } from "@/app/lib/mongodb";
// import { sendToAllClients } from "../notifications/stream/route";

// export async function PUT(req: NextRequest) {
//   const { email, newUsername, newEmail, newPassword } = await req.json();
//   if (!email) return NextResponse.json({ message: "Missing email" }, { status: 400 });

//   const { db } = await connectToDatabase();
//   const user = await db.collection("users").findOne({ email });
//   if (!user) return NextResponse.json({ message: "User not found" }, { status: 404 });

//   const updateFields: any = {};
//   if (newUsername) updateFields.username = newUsername;
//   if (newEmail) updateFields.email = newEmail;
//   if (newPassword) updateFields.password = newPassword;

//   await db.collection("users").updateOne({ email }, { $set: updateFields });

//   const notification: Notification = {
//     message: `User ${user.username} updated profile`,
//     type: "UPDATED",
//     timestamp: new Date().toISOString(),
//   };

//   await db.collection("notifications").insertOne(notification);
//   sendToAllClients(notification);

//   return NextResponse.json({ message: "User updated successfully" });
// }
