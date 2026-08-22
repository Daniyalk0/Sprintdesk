import { useEffect } from "react";
import { refreshAccessToken } from "../../services/authService";
import { useAuthStore } from "../../stores/authStore";

const REFRESH_TOKEN_KEY = "sprintdesk_refresh_token";

export default function AuthInitializer() {
  const isInitializing = useAuthStore(
    (state) => state.isInitializing,
  );

  const setAuth = useAuthStore((state) => state.setAuth);
  const logout = useAuthStore((state) => state.logout);
  const setInitializing = useAuthStore(
    (state) => state.setInitializing,
  );

  useEffect(() => {
    async function initializeSession() {
      const refreshToken = localStorage.getItem(REFRESH_TOKEN_KEY);

      if (!refreshToken) {
        setInitializing(false);
        return;
      }

      try {
        const data = await refreshAccessToken(refreshToken);

        setAuth(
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
      } catch {
        logout();
        localStorage.removeItem(REFRESH_TOKEN_KEY);
      } finally {
        setInitializing(false);
      }
    }

    initializeSession();
  }, [setAuth, logout, setInitializing]);

  if (isInitializing) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white">
        Validating session...
      </div>
    );
  }

  return null;
}