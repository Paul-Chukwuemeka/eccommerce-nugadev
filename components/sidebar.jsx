import React from "react";
import { appContext } from "@/contexts/appContext";
import { useContext } from "react";
import { X } from "lucide-react";
import Link from "next/link";

const Sidebar = () => {
  const { isSideBar, categories, setIsSidebar } = useContext(appContext);
  return (
    <div
      className={` flex-col p-4 flex items-start lg:hidden duration-300 ${isSideBar ? "left-0" : "-left-full"} fixed w-80 h-dvh shadow-lg bg-white`}
    >
      <button
        onClick={() => setIsSidebar(false)}
        className="self-end text-lg shadow-xl cursor-pointer p-2 rounded-full"
      >
        <X />
      </button>
      <h1 className="font-extrabold text-2xl">Categories</h1>
      {categories &&
        categories.map((c, i) => {
          return (
            <Link href={`/category/${c}`} key={i} className="text-md my-1 font-medium capitalize">
              {c}
            </Link>
          );
        })}
    </div>
  );
};

export default Sidebar;
