export interface Note {
  _id?: string;
  title: string;
  description: string;
  createdAt?: string;
  userId?: string;
}

export interface AuthResponse {
  token: string;
  user: {
    id: string;
    email: string;
  };
}
