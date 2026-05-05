import { createContext, useContext } from "react";
import { DARK } from "./index";

export const ThemeCtx = createContext(DARK);
export const useC = () => useContext(ThemeCtx);