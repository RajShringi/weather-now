import { AppContext } from "@/context/AppContext";
import { useContext } from "react";

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp should be used inside AppProvider");
  return context;
};
