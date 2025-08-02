import { User } from '../types';

// Mock users for demo
const mockUsers: User[] = [
  { id: '1', username: 'admin', role: 'admin' },
  { id: '2', username: 'user', role: 'user' }
];

// Mock passwords (in real app, these would be hashed)
const mockCredentials: Record<string, string> = {
  admin: 'admin123',
  user: 'user123'
};

export const authenticateUser = (username: string, password: string): User | null => {
  if (mockCredentials[username] === password) {
    return mockUsers.find(user => user.username === username) || null;
  }
  return null;
};

export const generateMockJWT = (user: User): string => {
  // In a real app, this would be a proper JWT
  const payload = {
    id: user.id,
    username: user.username,
    role: user.role,
    exp: Date.now() + (24 * 60 * 60 * 1000) // 24 hours
  };
  return btoa(JSON.stringify(payload));
};

export const validateMockJWT = (token: string): User | null => {
  try {
    const payload = JSON.parse(atob(token));
    if (payload.exp < Date.now()) {
      return null; // Token expired
    }
    return {
      id: payload.id,
      username: payload.username,
      role: payload.role
    };
  } catch {
    return null;
  }
};