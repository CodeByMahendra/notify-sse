export interface Notification {
  _id?: string;
  message: string;
  type: "REGISTERED" | "UPDATED";
  timestamp: string; 
  
}