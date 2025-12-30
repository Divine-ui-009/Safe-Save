// Demo-only in-memory storage (Vercel safe)

let users = [];
let pendingRequests = [];
let currentUser = null;

// data/userStorage.js

let users = [
  { email: 'demo@example.com', password: '123456', accountType: 'member' },
  { email: 'admin@example.com', password: 'admin123', accountType: 'admin' },
];
let currentUser = null;

export const getUsers = () => users;
export const addUser = (user) => users.push(user);
export const emailExists = (email) => users.some(u => u.email === email);

export const setCurrentUser = (user) => { currentUser = user; };
export const getCurrentUser = () => currentUser;

// USERS
export const getUsers = () => users;

export const addUser = (user) => {
  users.push(user);
};

export const emailExists = (email) => {
  return users.some((u) => u.email === email);
};

// CURRENT USER
export const setCurrentUser = (user) => {
  currentUser = user;
};

export const getCurrentUser = () => currentUser;

// PENDING REQUESTS
export const getPendingRequests = () => pendingRequests;

export const addPendingRequest = (request) => {
  pendingRequests.push(request);
};

// RESET (optional – useful for testing)
export const resetDemoData = () => {
  users = [];
  pendingRequests = [];
  currentUser = null;
};


