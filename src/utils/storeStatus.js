// Store hours: 8:30 AM to 10:00 PM
export const getStoreStatus = () => {
  const now = new Date();
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();
  const currentTime = currentHour * 60 + currentMinute;
  
  const openTime = 8 * 60 + 30; // 8:30 AM
  const closeTime = 22 * 60; // 10:00 PM (22:00)
  
  if (currentTime >= openTime && currentTime < closeTime) {
    return {
      isOpen: true,
      message: "Open Now",
      messageFull: "Open Now - Visit us in Thiruverkadu",
      nextChange: null,
    };
  } else {
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(8, 30, 0, 0);
    
    return {
      isOpen: false,
      message: "Closed",
      messageFull: "Closed - Opening at 8:30 AM",
      nextChange: tomorrow,
    };
  }
};
