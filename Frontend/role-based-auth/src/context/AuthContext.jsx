import {
  createContext,
  useContext,
  useState,
} from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {

  const [user, setUser] = useState(() => {
    return JSON.parse(
      localStorage.getItem("role_user")
    );
  });

  const login = (data) => {

    const loggedUser = {
      name: data.email.split("@")[0],
      email: data.email,
      role: data.role,
    };

    localStorage.setItem(
      "role_user",
      JSON.stringify(loggedUser)
    );

    setUser(loggedUser);

  };

  const logout = () => {

    localStorage.removeItem("role_user");

    setUser(null);

  };

  return (
    <AuthContext.Provider
      value={{ user, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () =>
  useContext(AuthContext);