import { createContext, useContext, useState, useEffect } from "react";

const StoreContext = createContext(null);

const STORAGE_KEY = "online_dokon_data";

const loadData = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : { products: [], sellers: [] };
  } catch {
    return { products: [], sellers: [] };
  }
};

export function StoreProvider({ children }) {
  const [role, setRole] = useState(() => localStorage.getItem("dokon_role"));
  const [currentSeller, setCurrentSeller] = useState(() => {
    try {
      const s = localStorage.getItem("dokon_seller");
      return s ? JSON.parse(s) : null;
    } catch { return null; }
  });
  const [data, setData] = useState(loadData);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  useEffect(() => {
    if (role) localStorage.setItem("dokon_role", role);
    else localStorage.removeItem("dokon_role");
  }, [role]);

  useEffect(() => {
    if (currentSeller) localStorage.setItem("dokon_seller", JSON.stringify(currentSeller));
    else localStorage.removeItem("dokon_seller");
  }, [currentSeller]);

  const registerSeller = (seller) => {
    const newSeller = { ...seller, id: Date.now().toString(), createdAt: new Date().toISOString() };
    setData((prev) => ({ ...prev, sellers: [...prev.sellers, newSeller] }));
    setCurrentSeller(newSeller);
    return newSeller;
  };

  const addProduct = (product) => {
    const newProduct = {
      ...product,
      id: Date.now().toString(),
      sellerId: currentSeller?.id,
      sellerName: currentSeller?.name,
      createdAt: new Date().toISOString(),
    };
    setData((prev) => ({ ...prev, products: [newProduct, ...prev.products] }));
  };

  const deleteProduct = (productId) => {
    setData((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== productId),
    }));
  };

  const logout = () => {
    setRole(null);
    setCurrentSeller(null);
  };

  return (
    <StoreContext.Provider
      value={{
        role, setRole,
        currentSeller, setCurrentSeller,
        sellers: data.sellers,
        products: data.products,
        registerSeller, addProduct, deleteProduct, logout,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
};
