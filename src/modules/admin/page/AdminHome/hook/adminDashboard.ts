export default function useAdminDashboard() {
  const earningsData = [
    { month: 'Jan', value: 620000 },
    { month: 'Feb', value: 850000 },
    { month: 'Mar', value: 540000 },
    { month: 'Apr', value: 720000 },
    { month: 'May', value: 690000 },
    { month: 'Jun', value: 780000 },
    { month: 'Jul', value: 880000 },
    { month: 'Aug', value: 930000 },
    { month: 'Sep', value: 837000 },
    { month: 'Oct', value: 610000 },
    { month: 'Nov', value: 790000 },
    { month: 'Dec', value: 950000 },
  ];

  const activities = [
    {
      id: 1,
      message: 'Ms. Johnson assigned new English Literature assignment',
      time: '17:16 pm',
    },
    { id: 2, message: 'David Lee submitted assessment in History', time: '12:58 pm' },
    {
      id: 3,
      message: 'Permission Slip Reminder: Science Museum Field Trip',
      time: '10:24 am',
    },
    {
      id: 4,
      message: 'Permission Slip Reminder: Science Museum Field Trip',
      time: '09:52 am',
    },
  ];

  const sampleMessages = [
    {
      id: 1,
      sender: 'Dr. Lila Ramirez',
      time: '9:00 AM',
      text: 'Please ensure the monthly attendance report is accurate before the April 30th deadline.',
    },
    {
      id: 2,
      sender: 'Ms. Heather Morris',
      time: '10:15 AM',
      text: 'Don’t forget the staff training on Friday at 2 PM in the conference hall.',
    },
    {
      id: 3,
      sender: 'Dr. Lila Ramirez',
      time: '9:00 AM',
      text: 'Please ensure the monthly attendance report is accurate before the April 30th deadline.',
    },
    {
      id: 4,
      sender: 'Dr. Lila Ramirez',
      time: '9:00 AM',
      text: 'Please ensure the monthly attendance report is accurate before the April 30th deadline.',
    },
  ];

  return { earningsData, activities, sampleMessages };
}
