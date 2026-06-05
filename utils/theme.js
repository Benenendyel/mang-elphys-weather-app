import React, { createContext, useContext, useState } from "react";

export const lightTheme = {
  background: "#faf9f8",
  card: "#F5F0E8",
  cardAlt: "#f4f3f2",
  primary: "#5D6D3E",
  primaryDark: "#455528",
  text: "#4B3621",
  subtext: "#9B8B7A",
  border: "#E8E0D4",
  sunCard: "#6d665c",
  inputBackground: "#f4f3f2",
  navBackground: "#faf9f8",
  bottomNav: "#ffffff",
};

export const darkTheme = {
  background: "#1c1c1d",
  card: "#242627",
  cardAlt: "#4B3621",
  primary: "#bbcd96",
  primaryDark: "#dbeeb4",
  text: "#fff",
  subtext: "#76786c",
  border: "#45483d",
  sunCard: "#F5F0E8",
  inputBackground: "#2f3130",
  navBackground: "#1a1c1c",
  bottomNav: "#2f3130",
};

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(false);
  const theme = isDark ? darkTheme : lightTheme;
  return (
    <ThemeContext.Provider value={{ theme, isDark, setIsDark }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
