"use client";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useContext } from "react";
import Header from "@/components/header";
import { appContext } from "@/contexts/appContext";
import Footer from "@/components/footer";
import Cart from "@/components/cart";
import Sidebar from "@/components/sidebar";
import Image from "next/image";
import { Minus, Plus } from "lucide-react";

const Page = () => {
  const { current, setId, cart, setCart } = useContext(appContext);

  const params = useParams();
  useEffect(() => {
    setId(params.id);
  }, [params, setId]);

  const curItem = cart && current && cart.find((c) => c.title == current.title);

  function handleIncrement() {
    const newCart = cart.map((c) => {
      if (c.title == curItem.title) {
        return { ...c, quantity: c.quantity + 1 };
      }
      return c;
    });

    setCart(newCart);
  }

  function handleDecrement() {
    if (curItem.quantity < 2) {
      setCart(() => cart.filter((c) => c.title != curItem.title));
      return;
    }
    const newCart = cart.map((c) => {
      if (c.title == curItem.title) {
        return { ...c, quantity: c.quantity - 1 };
      }

      return c;
    });

    setCart(newCart);
  }

  return (
    <div className="flex flex-col items-center h-fit min-h-dvh">
      <Header />
      <main className="flex-1 flex items-center max-md:items-start justify-center w-full max-w-300">
        {!current && "Loading....."}
        {current && (
          <div className="w-full gap-5 flex max-md:flex-col p-10">
            <div className="w-1/2 max-md:w-full flex items-center justify-center">
              <Image
                src={current.image}
                width={200}
                height={200}
                alt={current.title}
                className="w-100 max-md:w-60"
              />
            </div>
            <div className="flex flex-col gap-3">
              <h1 className="text-2xl max-md:text-lg font-semibold">
                {current.title}
              </h1>
              <p className="text-xl font-medium">${current.price}</p>
              <p className="text-lg font-semibold">
                Rating {current.rating.rate} out of {current.rating.count} votes
              </p>
              {cart && current && cart.some((c) => c.title == current.title) ? (
                <div className="flex w-full mt-4 gap-10 items-center text-xl">
                  <button
                    className="w-1/2 border hover:text-blue-950  hover:bg-white scale-95 duration-300 text-white bg-blue-950 text-center p-2 flex items-center justify-center "
                    onClick={handleIncrement}
                  >
                    <Plus />
                  </button>
                  <span className="text-2xl font-extrabold">
                    {curItem.quantity || 0}
                  </span>
                  <button
                    className="w-1/2 border hover:text-blue-950  hover:bg-white scale-95 duration-300 text-white bg-blue-950 text-center p-2 flex items-center justify-center "
                    onClick={handleDecrement}
                  >
                    <Minus />
                  </button>
                </div>
              ) : (
                <button
                  className="w-full border hover:text-blue-950 mt-4 hover:bg-white scale-95 duration-300 text-white bg-blue-950 text-center p-2 flex items-center justify-center "
                  onClick={() =>
                    setCart([...cart, { ...current, quantity: 1 }])
                  }
                >
                  Add to cart
                </button>
              )}
            </div>
          </div>
        )}
      </main>
      <Footer />
      <Cart />
      <Sidebar />
    </div>
  );
};

export default Page;
