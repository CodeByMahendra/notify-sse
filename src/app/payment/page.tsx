"use client";
import { useEffect, useState } from "react";

interface Payment { id:number; amount:number; }

export default function PaymentPage() {
  const [payments, setPayments] = useState<Payment[]>([]);

  useEffect(()=>{
    setPayments([
      { id:1, amount:100 },
      { id:2, amount:250 }
    ])
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Payment Page</h1>
      <ul className="space-y-2">
        {payments.map(p => <li key={p.id} className="p-2 bg-gray-100 rounded shadow">Payment: ${p.amount}</li>)}
      </ul>
    </div>
  )
}
