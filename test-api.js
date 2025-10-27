// Simple test to verify the bell schedule API
const testData = {
  schedule_name: "Test Schedule",
  is_default: false,
  periods: [
    {
      period_number: 1,
      period_name: "Period 1",
      start_time: "08:00",
      end_time: "08:50",
      is_break: false,
      period_type: "class"
    }
  ]
};

console.log('Test data:', JSON.stringify(testData, null, 2));
console.log('This would be sent to POST /api/admin/bell-schedules');

