"use client";
import { createContext, Dispatch, ReactNode, RefObject, SetStateAction, useContext, useEffect, useRef, useState } from "react";
import { CategoriesType } from "./categories";

interface ProductProps {
  price: number;
  title: string;
  count: number;
}

interface MainPageContextProps {
  category: CategoriesType | null;
  setCategory: Dispatch<SetStateAction<CategoriesType | null>>;
  Products: ProductProps[];
  setProducts: Dispatch<SetStateAction<ProductProps[]>>;
  menuAnimation: boolean;
  setMenuAnimation: Dispatch<SetStateAction<boolean>>;
  openMenu: boolean;
  setOpenMenu: Dispatch<SetStateAction<boolean>>;
  menuRef: RefObject<HTMLDivElement | null>;
  handleOpenMenu: () => void;
  handleCloseMenu: () => void;
}

export const MainPageContext = createContext<MainPageContextProps | null>(null);

export const MainPageContextProvider = ({ children }: { children: ReactNode }) => {
  const [category, setCategory] = useState<CategoriesType | null>(null);
  const [Products, setProducts] = useState<ProductProps[]>([]);
  const [menuAnimation, setMenuAnimation] = useState(false);
  const [openMenu, setOpenMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const handleOpenMenu = () => {
    setOpenMenu(true);
    setMenuAnimation(true);
  };

  const handleCloseMenu = () => {
    if (menuRef.current)
      void menuRef.current.offsetHeight;
    setMenuAnimation(false);
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
      handleCloseMenu();
    }
  }

  useEffect(() => {
    if (openMenu) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [openMenu]);

  return (
    <MainPageContext.Provider value={{ 
      category, setCategory,
      Products, setProducts,
      menuAnimation, setMenuAnimation,
      openMenu, setOpenMenu,
      handleOpenMenu, handleCloseMenu, menuRef }}>
      {children}
    </MainPageContext.Provider>
  )
}

export const UseMainPageContext = () => {
  const context = useContext(MainPageContext);
  if (!context) throw new Error("useMainPageContext must be used within a MainPageContextProvider");
  return context;
};