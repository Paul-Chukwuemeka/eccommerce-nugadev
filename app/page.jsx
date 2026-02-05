"use client";
import { appContext } from "@/contexts/appContext";
import { useContext } from "react";
import Cart from "@/components/cart";
import Footer from "@/components/footer";
import Header from "@/components/header";
import Main from "@/components/main";
import Sidebar from "@/components/sidebar";

export default function Home() {

  return (
    <div className="text-blue-950 flex flex-col h-fit min-h-dvh">
      <Header />
      <Main />
      <Footer />
      <Cart />
      <Sidebar />
    </div>
  );
}
