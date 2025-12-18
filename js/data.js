// js/data.js

const ITEMS = [
  { id: "B001", name: "Safety Boots", type: "Boots" },
  { id: "H002", name: "Helmet", type: "Helmet" },
  { id: "V003", name: "Reflective Vest", type: "Vest" }
];

const RESERVATION_HISTORY = [
  {
    employeeId: "E1001",
    employeeName: "John Doe",
    itemId: "B001",
    itemName: "Safety Boots",
    status: "Returned",
    startDate: "2024-05-01",
    returnDate: "2024-05-10"
  },
  {
    employeeId: "E1002",
    employeeName: "Jane Smith",
    itemId: "H002",
    itemName: "Helmet",
    status: "Pending",
    startDate: "2024-06-01",
    returnDate: null
  },

  // ---- additional rows for pagination testing ----

  {
    employeeId: "E1003",
    employeeName: "Mark Taylor",
    itemId: "V003",
    itemName: "Reflective Vest",
    status: "Returned",
    startDate: "2024-04-10",
    returnDate: "2024-04-20"
  },
  {
    employeeId: "E1004",
    employeeName: "Anna White",
    itemId: "B001",
    itemName: "Safety Boots",
    status: "Overdue",
    startDate: "2024-03-15",
    returnDate: null
  },
  {
    employeeId: "E1005",
    employeeName: "Tom Brown",
    itemId: "H002",
    itemName: "Helmet",
    status: "Returned",
    startDate: "2024-02-01",
    returnDate: "2024-02-08"
  },
  {
    employeeId: "E1006",
    employeeName: "Lucy Green",
    itemId: "V003",
    itemName: "Reflective Vest",
    status: "Pending",
    startDate: "2024-06-05",
    returnDate: null
  },
  {
    employeeId: "E1007",
    employeeName: "Chris Black",
    itemId: "B001",
    itemName: "Safety Boots",
    status: "Returned",
    startDate: "2024-01-12",
    returnDate: "2024-01-22"
  },
  {
    employeeId: "E1008",
    employeeName: "Emma Wilson",
    itemId: "H002",
    itemName: "Helmet",
    status: "Overdue",
    startDate: "2024-03-01",
    returnDate: null
  },
  {
    employeeId: "E1009",
    employeeName: "Daniel King",
    itemId: "V003",
    itemName: "Reflective Vest",
    status: "Returned",
    startDate: "2024-04-05",
    returnDate: "2024-04-15"
  },
  {
    employeeId: "E1010",
    employeeName: "Sophia Young",
    itemId: "B001",
    itemName: "Safety Boots",
    status: "Pending",
    startDate: "2024-06-10",
    returnDate: null
  },
    {
    employeeId: "E1011",
    employeeName: "steve Young",
    itemId: "B001",
    itemName: "Safety Boots",
    status: "Pending",
    startDate: "2024-06-10",
    returnDate: null
  }
];


const AVAILABLE_DATES = [
  "2024-06-10",
  "2024-06-11",
  "2024-06-15"
];
