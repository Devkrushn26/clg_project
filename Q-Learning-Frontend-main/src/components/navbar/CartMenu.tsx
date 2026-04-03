import React, { useState, useEffect } from "react";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { useDispatch, useSelector } from "react-redux";
import { fetchCartItems } from "@/store/slice/cartSlice";
import Rating from "@mui/material/Rating";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";

function CartMenu() {
  const [isOpen, setIsOpen] = useState(false);
  // const [items, setItems] = useState<any[]>([]);
  const dispatch = useDispatch();
  const cartItems = useSelector((state: any) => state.cart.cartItems);
  const router = useRouter();
  const pathname = usePathname();

  if(pathname == "/")  {
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      dispatch(fetchCartItems(token));
    }
  }, []);}

  
  
  const toggleDropdown = () => {
    const token = localStorage.getItem("token");
    if (token && pathname == "/") {
      // dispatch(fetchCartItems(token));
      setIsOpen(true);
    }
  };
  const toggleDropdown2 = () => {
    setIsOpen(false);
  };

  const handleCartClick = () => {
    router.push("/cart");
  };

  return (
    <div className="relative">
      {/* Cart icon */}
      <button id="cartBtn">
        <AiOutlineShoppingCart
          size={25}
          onMouseOver={toggleDropdown}
          onMouseLeave={toggleDropdown2}
          onClick={handleCartClick}
        />
        <div className="absolute inline-flex items-center justify-center w-4 h-4 text-xs font-bold text-white bg-red-500 border-2 border-white rounded-full -top-2 -end-2 dark:border-gray-900">
          {localStorage.getItem("cart")}
        </div>
      </button>

      {/* Dropdown content */}
      {isOpen && (
        <div className="absolute top-full right-0 bg-white divide-y rounded-lg">
          <div className="flex flex-col max-w-3xl p-6 space-y-4 sm:p-10 dark:bg-gray-50 dark:text-gray-800">
            {cartItems.length === 0 ? (
              <div className="text-center text-xl">Your cart is empty</div>
            ) : (
              <>
                <h2 className="text-xl font-semibold">Your cart</h2>
                <ul className="flex flex-col divide-y dark:divide-gray-300">
                  {cartItems
                    .slice()
                    .reverse()
                    .map((item: any, index: number) => (
                      <li
                        key={index}
                        className="flex flex-col py-6 sm:flex-row sm:justify-between"
                      >
                        <div className="flex w-full space-x-2 sm:space-x-4">
                          <div className="flex flex-col justify-between w-full pb-4">
                            <div className="flex justify-between w-full pb-2 space-x-2">
                              <div className="space-y-1">
                                <h3 className="text-lg font-semibold leading-snug sm:pr-8">
                                  {item.course.title}
                                </h3>
                                <p className="text-sm dark:text-gray-600">
                                  by {item.course.created_by}
                                </p>
                                <p className="flex justify-center mt-3 text-sm text-gray-600">
                                  <span className="mr-2 mt-1 font-semibold">
                                    {item.course.rating}
                                  </span>
                                  <Rating
                                    defaultValue={item.rating}
                                    precision={0.1}
                                    readOnly
                                  />
                                </p>
                              </div>
                              <div className="text-right">
                                <p className="text-lg font-semibold">
                                  Rs.{item.course.price}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                    ))}
                </ul>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default CartMenu;
