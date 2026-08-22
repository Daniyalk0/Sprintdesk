import { refreshAccessToken } from "./authService";
import { useAuthStore } from "../stores/authStore";
import { isTokenExpired, resetTokenExpiration } from "./TokenManager";
// import { isTokenExpired, resetTokenExpiration } from "./tokenManager";

const REFRESH_TOKEN_KEY = "sprintdesk_refresh_token";
const API_URL = "https://dummyjson.com";

export async function apiClient(
  endpoint: string,
  options: RequestInit = {},
) {
  const makeRequest = (token: string | null) =>
    fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers: {
        ...options.headers,
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });

  let accessToken = useAuthStore.getState().accessToken;

  if (isTokenExpired()) {
    accessToken = await refreshToken();
  }

  let response = await makeRequest(accessToken);

  if (response.status === 401) {
    accessToken = await refreshToken();
    response = await makeRequest(accessToken);
  }

  return response;
}

async function refreshToken() {
  const refreshToken = localStorage.getItem(REFRESH_TOKEN_KEY);

  if (!refreshToken) {
    useAuthStore.getState().logout();
    throw new Error("Session expired");
  }

  try {
    const data = await refreshAccessToken(refreshToken);

    useAuthStore.getState().setAuth(
      {
        id: data.id,
        username: data.username,
        email: data.email,
        firstName: data.firstName,
        lastName: data.lastName,
        image: data.image,
      },
      data.accessToken,
    );

    if (data.refreshToken) {
      localStorage.setItem(
        REFRESH_TOKEN_KEY,
        data.refreshToken,
      );
    }

    resetTokenExpiration();

    return data.accessToken;
  } catch {
    useAuthStore.getState().logout();
    localStorage.removeItem(REFRESH_TOKEN_KEY);
    throw new Error("Session expired");
  }
}