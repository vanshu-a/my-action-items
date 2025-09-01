import { createContext, useContext, useState } from "react";
const ColorContext = createContext();

export function ColorProvider({ children }) {
  const [color, setColor] = useState([]);

  const changeColor = (newColor) => setColor(newColor);

  return (
    <ColorContext.Provider value={{ color, changeColor }}>
      {children}
    </ColorContext.Provider>
  );
}
export function useColor() {
  return useContext(ColorContext);
}
