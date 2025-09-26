
import { paymentSeen } from "../stream/route";
export function POST(){ paymentSeen(); return new Response(JSON.stringify({ok:true})) }
