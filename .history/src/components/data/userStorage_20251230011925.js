// Demo-only in-memory storage (Vercel safe)

let users = [];
let pendingRequests = [];
let currentUser = null;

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
let currentUser = null;

export function setCurrentUser(user) {
  currentUser = user;
}

export function getCurrentUser() {
  return currentUser;
}