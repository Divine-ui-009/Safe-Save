// Demo-only in-memory store (Safe-Save)

let users = [];

export function getUsers() {
  return users;
}

export function addUser(newUser) {
  if (!newUser.email) {
    throw new Error('Email is required');
  }

  const emailExists = users.some(u => u.email === newUser.email);
  if (emailExists) {
    throw new Error('Email already registered');
  }

  users.push(newUser);
  return newUser;
}

export function authenticateUser(email, password) {
  return users.find(
    u => u.email === email && u.password === password
  );
}
