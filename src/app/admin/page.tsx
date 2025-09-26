"use client";
import { useEffect, useState } from "react";

interface User { id:number; name:string; }

export default function AdminPage() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(()=>{
    setUsers([
      { id:1, name:"Mahendra Singh" },
      { id:2, name:"Satyam Singh" }
    ])
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
      <ul className="space-y-2">
        {users.map(u => <li key={u.id} className="p-2 bg-gray-100 rounded shadow">{u.name}</li>)}
      </ul>
    </div>
  )
}
