const AUTH_API_URL = "https://dummyjson.com/auth";

type AuthRequest = {
  username: string;
  password: string;
};

export type AuthResponse = {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image: string;
  accessToken: string;
  refreshToken: string;
};

export async function login(credentials: AuthRequest): Promise<AuthResponse> {
  const response = await fetch(`${AUTH_API_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(credentials),
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Login failed");
  }

  return response.json() as Promise<AuthResponse>;
}

export async function refreshAccessToken(refreshToken: string): Promise<AuthResponse> {
  const response = await fetch(`${AUTH_API_URL}/refresh`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      refreshToken,
      expiresInMins: 30,
    }),
  });

  if (!response.ok) {
    throw new Error("Session expired");
  }

  return response.json() as Promise<AuthResponse>;
}