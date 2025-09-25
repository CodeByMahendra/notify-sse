// app/api/notifications/stream/route.ts


import { NextRequest } from "next/server";

let clients: { send: (msg: any) => void }[] = [];

export function GET(req: NextRequest) {
  return new Response(
    new ReadableStream({
      start(controller) {
        const send = (msg: any) => {
          controller.enqueue(
            new TextEncoder().encode(`data: ${JSON.stringify(msg)}\n\n`)
          );
        };

        send({ message: "connected" });

        const client = { send };
        clients.push(client);

        req.signal.addEventListener("abort", () => {
          clients = clients.filter((c) => c !== client);
        });
      },
    }),
    {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    }
  );
}

// Push notification to all connected admins
export function sendToAllClients(message: string) {
  clients.forEach((client) => {
    try {
      client.send({ message });
    } catch {
      clients = clients.filter((c) => c !== client);
    }
  });
}


// import { connectToDatabase } from "@/app/lib/mongodb";
// import { NextRequest } from "next/server";



// export interface Notification {
//   _id?: string;
//   message: string;
//   type: "REGISTERED" | "UPDATED";
//   timestamp: string; 
  
// }



// let clients: any[] = [];

// export async function GET(req: NextRequest) {
//   const { db } = await connectToDatabase();

//   return new Response(
//     new ReadableStream({
//       async start(controller) {
//         const encoder = new TextEncoder();

//         const send = (msg: any) => {
//           controller.enqueue(encoder.encode(`data: ${JSON.stringify(msg)}\n\n`));
//         };

//         // Only send last 10 notifications
//         const lastNotifications: Notification[] = await db
//           .collection<Notification>("notifications")
//           .find({})
//           .sort({ timestamp: -1 })
//           .limit(10)
//           .toArray();

//         lastNotifications.reverse().forEach((n) => send(n));

//         // Add this client to clients array
//         const client = { send };
//         clients.push(client);

//         // Remove client on disconnect
//         req.signal.addEventListener("abort", () => {
//           clients = clients.filter((c) => c !== client);
//         });
//       },
//     }),
//     {
//       headers: {
//         "Content-Type": "text/event-stream",
//         "Cache-Control": "no-cache",
//         Connection: "keep-alive",
//       },
//     }
//   );
// }

// // Function to send live notifications to all connected clients
// export function sendToAllClients(notification: Notification) {
//   clients.forEach((client) => client.send(notification));
// }
