export interface EventDetails {
  name: string;
  description: string;
  host: string;
  duration: number; // in minutes
  timezone: string;
  contact: {
    phone: string;
    email: string;
  };
}

/**
 * Defines a single time slot for booking.
 */
export interface TimeSlot {
  time: string; // e.g., "9:00 AM"
  available: boolean;
  dateTime: Date;
}

/**
 * Defines the overall schedule map, keyed by date "YYYY-MM-DD".
 */
export interface ScheduleData {
  [dateKey: string]: TimeSlot[];
}

export const DUMMY_EVENT_DETAILS: EventDetails = {
  name: "Stella Maris School Tour",
  description: "A guided tour of Stella Maris School for parents and visitors.",
  host: "Mr Charles Desmond",
  duration: 30,
  timezone: "GMT+1",
  contact: {
    phone: "+234 810 234 5678",
    email: "hello@schoolname.com",
  },
};
export const DUMMY_FORM_DATA = {
    name: "Eleanor Vance",
    email: "eleanor.vance@example.com",
    notes: "Please confirm if street parking is available near the main entrance.",
    source: "search",
    guestEmail: "",
    guests: ["jake.vance@example.com", "sarah.vance@example.com"],
    agreedToTerms: true,
};

export const monthNames = ["January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];
export const dayNames = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

/**
 * Generates dummy schedule data for a given month/year.
 */
export const getDummyScheduleData = (month: number, year: number): ScheduleData => {
    const data: ScheduleData = {};
    // Available days of the month for demonstration
    const availableDays = [17, 18, 19, 20, 21, 24, 25];

    availableDays.forEach(day => {
        const dateKey = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        
        // Generate time slots every 15 minutes between 9:00 AM and 11:30 AM
        const slots: TimeSlot[] = [];
        for (let h = 9; h <= 11; h++) {
            for (let m = 0; m < 60; m += 15) {
                if (h === 11 && m > 30) continue; 
                
                const date = new Date(year, month - 1, day, h, m);
                const timeStr = date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
                
                // Set the 11:15 AM slot to unavailable for demo
                const isAvailable = !(h === 11 && m === 15); 
                
                if (isAvailable) {
                     slots.push({ time: timeStr, available: true, dateTime: date });
                }
            }
        }
        data[dateKey] = slots;
    });
    return data;
};