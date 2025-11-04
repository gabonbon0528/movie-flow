import { createContext } from "react";

//Fast refresh only works when a file only exports components. Move your React context(s) to a separate file.eslint(react-refresh/only-export-components)
const AuthContext = createContext();

export default AuthContext;
