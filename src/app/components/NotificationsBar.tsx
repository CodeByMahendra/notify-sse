"use client";
import { useEffect, useState } from "react";

interface Notification {
  message: string;
  id: number;
}

export default function NotificationBar() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [counter, setCounter] = useState(0); // unique ID generator

  useEffect(() => {
    const connect = () => {
      const evtSource = new EventSource("/api/notifications/stream");

      evtSource.onmessage = (event) => {
        const data = JSON.parse(event.data);

        // Ignore initial "connected" messages
        if (data.message === "connected") return;

        const id = counter + 1;
        setCounter(id);

        setNotifications((prev) => {
          const updated = [{ id, message: data.message }, ...prev];
          return updated.slice(0, 3); 
        });

        // Auto dismiss after 3 seconds
        setTimeout(() => {
          setNotifications((prev) => prev.filter((n) => n.id !== id));
        }, 3000);
      };

      evtSource.onerror = () => {
        evtSource.close();
        setTimeout(connect, 3000); // auto-reconnect
      };
    };

    connect();
  }, [counter]);

  if (notifications.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {notifications.map((n) => (
        <div
          key={n.id}
          className="bg-red-600 text-white px-4 py-2 rounded shadow-lg animate-fadeIn"
        >
          {n.message}
        </div>
      ))}
    </div>
  );
}








// "use client";

// import { useEffect, useState } from "react";
// import { v4 as uuidv4 } from "uuid";

// interface Notification {
//   message: string;
//   type: "REGISTERED" | "UPDATED";
//   timestamp: string;
//   id: string; 
// }

// export default function NotificationBar() {
//   const [notifications, setNotifications] = useState<Notification[]>([]);

//   useEffect(() => {
//     let evtSource: EventSource;

//     const connect = () => {
//       evtSource = new EventSource("/api/notifications/stream");

//       evtSource.onmessage = (event) => {
//         try {
//           const data = JSON.parse(event.data);
//           const id = uuidv4(); // Unique ID for each notification

//           setNotifications((prev) => {
          
//             const exists = prev.some(
//               (n) => n.message === data.message && n.timestamp === data.timestamp
//             );
//             if (exists) return prev;

//             return [{ ...data, id }, ...prev].slice(0, 10); // keep max 10
//           });

//           // Auto dismiss after 5 seconds
//           setTimeout(() => {
//             setNotifications((prev) =>
//               prev.filter((n) => n.id !== id)
//             );
//           }, 5000);
//         } catch {
//           console.warn("⚠️ Non-JSON SSE message ignored:", event.data);
//         }
//       };

//       evtSource.onerror = () => {
//         evtSource.close();
//         setTimeout(connect, 3000); // reconnect after 3s
//       };
//     };

//     connect();
//     return () => evtSource?.close();
//   }, []);

//   if (notifications.length === 0) return null;

//   return (
//     <div className="fixed top-4 right-4 z-50 space-y-2">
//       {notifications.map((n) => (
//         <div
//           key={n.id} // now always unique
//           className={`${
//             n.type === "REGISTERED" ? "bg-green-600" : "bg-blue-600"
//           } text-white px-4 py-2 rounded shadow-lg animate-fadeIn`}
//         >
//           {n.message}
//         </div>
//       ))}
//     </div>
//   );
// }






// "use client"
// import { useEffect, useState } from "react";

// interface Notification {
//   message: string;
// }

// export default function NotificationBar() {
//   const [notifications, setNotifications] = useState<Notification[]>([]);

//   useEffect(() => {
//     const evtSource = new EventSource("/api/notifications/stream");

//     evtSource.onmessage = (event) => {
//       const data: Notification = JSON.parse(event.data);
//       setNotifications((prev) => [data, ...prev]);
//     };

//     return () => evtSource.close();
//   }, []);

//   return (
//     <div style={{ position: "fixed", top: 0, width: "100%", zIndex: 1000 }}>
     
//       {notifications.map((n, idx) => (
//         <div key={idx} style={{ background: "red", color: "white", padding: "10px" }}>
//           {n.message}
//         </div>
//       ))}
//     </div>
//   );
// }
