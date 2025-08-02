export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: string;
  year: number;
}

export interface User {
  id: string;
  username: string;
  role: 'admin' | 'user';
}

export interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
}

export interface FilterOptions {
  search: string;
  sortBy: 'title' | 'artist' | 'album' | 'year';
  sortOrder: 'asc' | 'desc';
  groupBy: 'none' | 'artist' | 'album';
}