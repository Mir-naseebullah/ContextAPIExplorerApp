import React, { createContext, ReactNode, useState } from 'react';

interface ThemeContextType {
  darkTheme: boolean;
  toggleTheme: () => void;
}

interface Props {
  children: ReactNode;
}

export const ThemeContext = createContext<ThemeContextType>({} as ThemeContextType);

export const ThemeProvider = ({ children }: Props) => {
  const [darkTheme, setDarkTheme] = useState(false);
  const toggleTheme = () => setDarkTheme(prev => !prev);

  return (
    <ThemeContext.Provider value={{ darkTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
