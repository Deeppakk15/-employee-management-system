const employees = [
  {
    id: 1,
    firstname: "Rahul",
    email: "rahul@company.com",
    password: "123",
    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0,
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Design Homepage",
        taskDescription: "Create the homepage UI using React.",
        taskDate: "2026-07-09",
        category: "Design",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Fix Navbar",
        taskDescription: "Resolve responsive navbar issues.",
        taskDate: "2026-07-05",
        category: "Bug Fix",
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Connect API",
        taskDescription: "Fetch user data from backend API.",
        taskDate: "2026-07-11",
        category: "Development",
      },
    ],
  },

  {
    id: 2,
    firstname: "Amit",
    email: "amit@company.com",
    password: "123",
    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1,
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Dashboard UI",
        taskDescription: "Build dashboard layout.",
        taskDate: "2026-07-10",
        category: "Design",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Login Page",
        taskDescription: "Complete login page styling.",
        taskDate: "2026-07-04",
        category: "Frontend",
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Unit Testing",
        taskDescription: "Write tests for authentication.",
        taskDate: "2026-07-06",
        category: "Testing",
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Profile Page",
        taskDescription: "Implement profile update feature.",
        taskDate: "2026-07-12",
        category: "Development",
      },
    ],
  },

  {
    id: 3,
    firstname: "Aman",
    email: "aman@company.com",
    password: "123",
    taskNumbers: {
      active: 3,
      newTask: 1,
      completed: 1,
      failed: 1,
    },
    tasks: [
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Footer Component",
        taskDescription: "Create reusable footer.",
        taskDate: "2026-07-02",
        category: "Frontend",
      },
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Dark Mode",
        taskDescription: "Add dark mode support.",
        taskDate: "2026-07-10",
        category: "Feature",
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Optimize Images",
        taskDescription: "Compress assets for faster loading.",
        taskDate: "2026-07-13",
        category: "Optimization",
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Payment Integration",
        taskDescription: "Integrate payment gateway.",
        taskDate: "2026-07-01",
        category: "Backend",
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Settings Page",
        taskDescription: "Develop user settings page.",
        taskDate: "2026-07-15",
        category: "Development",
      },
    ],
  },

  {
    id: 4,
    firstname: "Neha",
    email: "neha@company.com",
    password: "123",
    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1,
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Notification Panel",
        taskDescription: "Create notifications component.",
        taskDate: "2026-07-09",
        category: "Frontend",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Search Feature",
        taskDescription: "Implement search functionality.",
        taskDate: "2026-07-07",
        category: "Development",
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Email Service",
        taskDescription: "Configure email notifications.",
        taskDate: "2026-07-03",
        category: "Backend",
      },
    ],
  },

  {
    id: 5,
    firstname: "Vikas",
    email: "vikas@company.com",
    password: "123",
    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1,
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Admin Dashboard",
        taskDescription: "Develop admin dashboard.",
        taskDate: "2026-07-08",
        category: "Development",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Code Review",
        taskDescription: "Review teammate pull requests.",
        taskDate: "2026-07-05",
        category: "Review",
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Database Cleanup",
        taskDescription: "Remove unused records.",
        taskDate: "2026-07-11",
        category: "Database",
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Deploy Server",
        taskDescription: "Deploy latest production build.",
        taskDate: "2026-07-06",
        category: "Deployment",
      },
    ],
  },
];

  const admin = [
    {
      "id": 1,
      "email": "admin@company.com",
      "password": "123"
    }
  ]

  export const setLocalStorage=()=>{
    localStorage.setItem("employees",JSON.stringify(employees));
    localStorage.setItem("admin",JSON.stringify(admin));
  }
  export const getLocalStorage=()=>{
    const employeesData = JSON.parse(localStorage.getItem("employees"));
    const adminData = JSON.parse(localStorage.getItem("admin"));      
    return { employees: employeesData, admin: adminData };  
  } 