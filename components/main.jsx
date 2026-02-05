import React from "react";
import { appContext } from "@/contexts/appContext";
import { useContext } from "react";
import Image from "next/image";
import Link from "next/link";

const Main = () => {
  const { products } = useContext(appContext);

  return (
    <div className="flex-1 flex items-start justify-center p-5">
      {!products && "Loading......"}
      <div className="flex w-full max-w-400 items-start gap-10 justify-center flex-wrap">
        {products &&
          products.map((p, i) => {
            console.log(p);
            return (
              <Link
                href={`/product/${p.id}`}
                key={i}
                className=" w-90 flex bg-gray-200 flex-col items-center gap-3 p-2 h-110"
              >
                <div className=" bg-white w-full flex items-center justify-center h-5/8">
                  <Image
                    src={p.image}
                    alt={p.title}
                    width={150}
                    height={200}
                    className="object-contain"
                  />
                </div>
                <div className="w-full flex flex-col items-start gap-2">
                  <p className="bg-amber-50 p-2 font-semibold">{p.category}</p>
                  <h1 className="text-lg  font-semibold ">{p.title}</h1>
                  <p className="text-xl font-semibold">$ {p.price}</p>
                  
                </div>
              </Link>
            );
          })}
      </div>
    </div>
  );
};

export default Main;
