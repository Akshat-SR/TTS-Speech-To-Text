import {
  createContext,
  startTransition,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { getCurrentUser, loginUser, registerUser } from "../services/auth";

const AUTH_STORAGE_KEY = "tts-auth";

const AuthContext = createContext(null);

function readStoredAuth() {
  const raw = localStorage.getItem(AUTH_STORAGE_KEY);
  if (!raw) {
    return { token: null, user: null };
  }

  try {
    return JSON.parse(raw);
  } catch {
    return { token: null, user: null };
  }
}

export function AuthProvider({ children }) {
  const [authState, setAuthState] = useState(() => readStoredAuth());
  const [isHydrating, setIsHydrating] = useState(Boolean(readStoredAuth().token));

  useEffect(() => {
    if (!authState.token) {
      setIsHydrating(false);
      return;
    }

    let cancelled = false;

    getCurrentUser(authState.token)
      .then((user) => {
        if (cancelled) {
          return;
        }

        startTransition(() => {
          const next = { token: authState.token, user };
          setAuthState(next);
          localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(next));
          setIsHydrating(false);
        });
      })
      .catch(() => {
        if (cancelled) {
          return;
        }

        startTransition(() => {
          setAuthState({ token: null, user: null });
          localStorage.removeItem(AUTH_STORAGE_KEY);
          setIsHydrating(false);
        });
      });

    return () => {
      cancelled = true;
    };
  }, [authState.token]);

  async function login(credentials) {
    const response = await loginUser(credentials);
    const next = { token: response.token, user: response.user };
    setAuthState(next);
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(next));
    return response;
  }

  async function register(payload) {
    const response = await registerUser(payload);
    const next = { token: response.token, user: response.user };
    setAuthState(next);
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(next));
    return response;
  }

  function logout() {
    setAuthState({ token: null, user: null });
    localStorage.removeItem(AUTH_STORAGE_KEY);
  }

  const value = useMemo(
    () => ({
      token: authState.token,
      user: authState.user,
      isAuthenticated: Boolean(authState.token),
      isHydrating,
      login,
      register,
      logout,
    }),
    [authState.token, authState.user, isHydrating],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}
