
import { adminSeen } from "../stream/route";
export function POST(){ adminSeen();
   return new Response(JSON.stringify({ok:true}))
   }


// import { NextRequest } from "next/server";
// import { adminSeen } from "../stream/route";

// export function POST(req: NextRequest) {
//   adminSeen(); 
//   return new Response(JSON.stringify({ ok: true }), {
//     status: 200,
//     headers: { "Content-Type": "application/json" },
//   });
// }
