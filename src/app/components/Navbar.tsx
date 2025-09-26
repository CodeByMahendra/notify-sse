"use client";
import { useNotification } from "../context/NotificationContext";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const { newUserFlag, paymentFlag, setNewUserFlag, setPaymentFlag } = useNotification();
  const router = useRouter();

  const handleAdminClick = () => {
    setNewUserFlag(false);
    fetch("/api/notifications/admin-seen", { method: "POST" });
    router.push("/admin");
  };

  const handlePaymentClick = () => {
    setPaymentFlag(false);
    fetch("/api/notifications/payment-seen", { method: "POST" });
    router.push("/payment");
  };

  const handleHomeClick = () => router.push("/");

  return (
    <nav className="p-4 bg-gray-800 text-white flex justify-between">
      <div className="cursor-pointer font-bold" onClick={handleHomeClick}>Home</div>
      <div className="flex items-center space-x-4">
        <button onClick={handleAdminClick} className="relative">
          Admin
          {newUserFlag && <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-600 rounded-full animate-pulse"></span>}
        </button>
        <button onClick={handlePaymentClick} className="relative">
          Payment
          {paymentFlag && <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-600 rounded-full animate-pulse"></span>}
        </button>
      </div>
    </nav>
  );
}







// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";

// export default function Navbar() {
//   const [newUserFlag, setNewUserFlag] = useState(false);
//   const router = useRouter();

//   useEffect(() => {
//     const evtSource = new EventSource("/api/notifications/stream");

//     evtSource.onmessage = (event) => {
//       const data = JSON.parse(event.data);
//       setNewUserFlag(data.newUserFlag);
//     };

//     evtSource.onerror = () => {
//       evtSource.close();
//       setTimeout(() => {
//         new EventSource("/api/notifications/stream");
//       }, 3000);
//     };
//   }, []);

//   const handleAdminClick = () => {
//     setNewUserFlag(false);
//     fetch("/api/notifications/admin-seen", { method: "POST" });
//     router.push("/admin");
//   };

//   const handleHomeClick = () => {
//     router.push("/");
//   };

//   return (
//     <nav className="p-4 bg-gray-800 text-white flex justify-between">
//       <div className="cursor-pointer font-bold" onClick={handleHomeClick}>
//         Home
//       </div>
//       <div className="flex items-center space-x-4">
//         <button onClick={handleAdminClick} className="relative">
//           Admin
//           {newUserFlag && (
//             <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-600 rounded-full animate-pulse"></span>
//           )}
//         </button>
//       </div>
//     </nav>
//   );
// }
