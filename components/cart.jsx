import React from "react";
import { appContext } from "@/contexts/appContext";
import { useContext } from "react";
import { X } from "lucide-react";
import Image from "next/image";

const Cart = () => {
  const { isCart, cart, setIsCart } = useContext(appContext);
let t = 0

const total = cart && cart.forEach((c)=>{
  t = t + c.price
  return t
})

console.log(total)

  return (
    <div
      className={` flex-col p-4 gap-5 flex items-center duration-300 ${isCart ? "right-0" : "-right-full"} fixed w-80 h-dvh shadow-lg bg-white`}
    >
      <button
        onClick={() => setIsCart(false)}
        className="self-start text-lg shadow-xl cursor-pointer p-2 rounded-full"
      >
        <X />
      </button>
      <h1 className="self-start font-semibold text-2xl">My cart</h1>
      <div className="flex flex-col w-full gap-2">
        {cart &&
          cart.map((c, i) => (
            <div key={i} className="shadow-[0_0_10px] shadow-gray-300/60 items-center font-semibold w-full flex gap-4 justify-between p-2 ">
              <p>{c.title}</p>
              <p>${c.price}</p>
            </div>
          ))}
      </div>
      <p>Total Price</p>
    </div>
  );
};

export default Cart;
