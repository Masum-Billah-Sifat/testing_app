import AsyncStorage from "@react-native-async-storage/async-storage";
import {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useState,
} from "react";

type DemoUser = {
  id: string;
  name: string;
  role: "TUTOR";
  phone: string;
};

type AuthContextValue = {
  user: DemoUser | null;
  loading: boolean;
  login: (phone: string) => Promise<void>;
  logout: () => Promise<void>;
};

const AUTH_STORAGE_KEY = "mini_tutor_auth_user";

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<DemoUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadSavedUser() {
      try {
        const savedUser = await AsyncStorage.getItem(AUTH_STORAGE_KEY);

        if (savedUser) {
          setUser(JSON.parse(savedUser));
        }
      } catch (error) {
        console.log("Failed to load saved user:", error);
      } finally {
        setLoading(false);
      }
    }

    loadSavedUser();
  }, []);

  async function login(phone: string) {
    const demoUser: DemoUser = {
      id: "demo-user-1",
      name: "Demo Tutor",
      role: "TUTOR",
      phone,
    };

    setUser(demoUser);
    await AsyncStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(demoUser));
  }

  async function logout() {
    setUser(null);
    await AsyncStorage.removeItem(AUTH_STORAGE_KEY);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const value = useContext(AuthContext);

  if (!value) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return value;
}
