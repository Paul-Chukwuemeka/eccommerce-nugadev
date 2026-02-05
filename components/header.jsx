import { useEffect, useRef, useState, useContext } from "react";
import { ShoppingCart, SearchIcon, Menu } from "lucide-react";
import { appContext } from "@/contexts/appContext";
import Link from "next/link";

const Header = () => {
  const [search, setSearch] = useState("");
  const [active, setActive] = useState(false);

  const inputRef = useRef(null);

  const { setIsSidebar, categories, setIsCart } = useContext(appContext);

  useEffect(() => {
    if (!active) return;
    inputRef.current.focus();
  }, [active]);

  return (
    <div className="w-full items-center gap-4 flex justify-between shadow-lg px-4 py-4 font-extrabold">
      <button onClick={() => setIsSidebar(true)} className="lg:hidden">
        <Menu />
      </button>

      <h1 className="flex-1 text-xl">Our Shop</h1>

      <div className="flex gap-4 max-lg:hidden items-center flex-2">
        {categories &&
          categories.map((c, i) => {
            return (
              <Link
                href={`/category/${c}`}
                key={i}
                className="text-md my-1 hover:font-extrabold hover:text-xl duration-300 delay-75 font-normal capitalize"
              >
                {c}
              </Link>
            );
          })}
      </div>
      <div className="flex  items-center gap-2">
        <form
          className="gap-1 h-10 rounded-full pr-1.5 pl-1 w-fit flex items-center border"
          onSubmit={(e) => {
            e.preventDefault();
          }}
        >
          <input
            type="text"
            className={`duration-300 md:w-80 lg:w-100  outline-none ${active ? "max-md:w-60 max-md:px-2" : "max-md:w-0"}`} //ternary opertor (alternative to if/else)
            onInput={(e) => {
              setSearch(e.target.value);
            }}
            ref={inputRef}
            onBlur={() => setActive(false)}
          />
          <button
            type={active ? "submit" : "button"}
            onClick={() => {
              if (active) return;
              setActive(true);
            }}
            className="cursor-pointer"
          >
            <SearchIcon />
          </button>
        </form>
      </div>

      <button onClick={() => setIsCart(true)}>
        <ShoppingCart />
      </button>
    </div>
  );
};

export default Header;
