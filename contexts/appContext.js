"use client";
import { useState, useEffect, createContext } from "react";
import axios from "axios";
export const appContext = createContext({});

export const Provider = ({ children }) => {
  const [isSideBar, setIsSidebar] = useState(false);
  const [isCart, setIsCart] = useState(false);
  const [categories, setCategories] = useState(null);
  const [products, setProducts] = useState(null);
  const [id, setId] = useState(null);
  const [current, setCurrent] = useState(null);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    async function fetchCats() {
      const res = await axios.get(
        "https://fakestoreapi.com/products/categories",
      );
      const data = res.data;
      setCategories(data);
    }

    async function fetchProd() {
      const res = await axios.get("https://fakestoreapi.com/products");
      const data = res.data;
      setProducts(data);
    }

    fetchProd();
    fetchCats();
  }, []);

  useEffect(() => {
    if (!id) return;
    async function getProductById() {
      const res = await axios.get(`https://fakestoreapi.com/products/${id}`);
      const data = res.data;
      setCurrent(data);
    }
    getProductById();
  }, [id]);

  return (
    <appContext.Provider
      value={{
        isSideBar,
        setId,
        current,
        setIsSidebar,
        isCart,
        setIsCart,
        categories,
        products,
        cart,
        setCart,
      }}
    >
      {children}
    </appContext.Provider>
  );
};
