"use client";

import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCartItems, removeCartItem } from "@/store/slice/cartSlice";
import { fetchCoursePayments } from "@/store/slice/paymentSlice";
import Rating from "@mui/material/Rating";
import CheckOut from "./CheckOut";
import TestCheckOut from "./TestCheckOut";
import Image from "next/image";
import Link from "next/link";

function CartComponent() {
  const [items, setItems] = useState<any[]>([]);
  const dispatch = useDispatch();
  const cartItems = useSelector((state: any) => state.cart.cartItems);

  // useEffect(() => {
  //   const token = localStorage.getItem("token");
  //   if (token) {
  //     dispatch(fetchCartItems(token));
  //   }
  // }, [dispatch, removeCartItem]);

  useEffect(() => {
    if (cartItems.length >= 0) {
      setItems(cartItems);
    }
  }, [cartItems]);

  const handleRemove = (itemId: any) => {
    const token = localStorage.getItem("token");
    dispatch(removeCartItem({ itemId, token })).then(() => {
      dispatch(fetchCartItems(token));
    });
  };

  const subTotal = items.reduce((acc, item) => {
    if (item.checked) {
      return acc + item.course.price;
    } else {
      return acc;
    }
  }, 0);

  const handleCheckboxChange = (courseId: number, e: any) => {
    setItems((prevState) => {
      return prevState.map((item) => {
        if (item.course.id === courseId) {
          return { ...item, checked: e.target.checked };
        }
        return item;
      });
    });
  };

  const checkedCourses = items
    .filter((item) => item.checked)
    .map((item) => item.course.id);

  const isEmptyCart = items.length === 0;

  useEffect(() => {
    const checkPaidCourses = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await dispatch(fetchCoursePayments(token));
        const data = await dispatch(fetchCartItems(token));
        const paidCourseIds = response.payload.map((item: any) => item.course.id);
        const cartCourses = data.payload.map((item: any) => item.course.id);
        cartCourses.forEach((cartItemId: number) => {
          if (paidCourseIds.includes(cartItemId)) {
            handleRemove(cartItemId);
          }
        });
      } catch (error) {
        console.error("Error checking paid courses:", error);
      }
    };
    checkPaidCourses();
  }, []);

  return (
    <div className="h-full bg-gray-300 mt-20">
      <div className="py-12">
        <div className="max-w-md mx-auto bg-gray-100 shadow-lg rounded-lg  md:max-w-5xl">
          <div className="md:flex ">
            <div className="w-full p-4 px-5 py-5">
              <div className="md:grid md:grid-cols-3 gap-2 ">
                <div className="col-span-2 p-5">
                  <div className="flex justify-between items-center">
                    <h1 className="text-xl font-medium">Shopping Cart</h1>
                    <Link href="/payment/myCourses">
                      <button
                        type="button"
                        className="px-3 py-2 rounded-md bg-indigo-600 text-white font-semibold text-sm shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                      >
                        My Courses
                      </button>
                    </Link>
                  </div>

                  {isEmptyCart ? (
                    <div className="text-center text-xl">
                      Your cart is empty
                    </div>
                  ) : (
                    items.map((item) => (
                      <div
                        key={item.id}
                        className="flex flex-col md:flex-row justify-between items-center mt-6 pt-6 border-t"
                      >
                        <div className="flex items-center w-full md:w-auto">
                          <input
                            type="checkbox"
                            className="w-4 h-4 rounded mx-2"
                            onChange={(e) =>
                              handleCheckboxChange(item.course.id, e)
                            }
                            checked={item.checked}
                          />
                          <Image
                            src={`${process.env.NEXT_PUBLIC_BACKEND_URL}${item.course.thumbnail}`}
                            width={1000}
                            height={1000}
                            alt={item.course.title}
                            className="w-24 h-16"
                          />
                          <div className="flex flex-col ml-3">
                            <span className="text-md font-medium">
                              {item.course.title}
                            </span>
                            <p className="text-sm text-gray-600">
                              by {item.course.created_by}
                            </p>
                            <p className="text-sm text-gray-600 flex items-center">
                              <span className="mr-2 mt-1 font-semibold">
                                {Number(item.course.rating)}
                              </span>
                              <Rating
                                defaultValue={Number(item.course.rating)}
                                precision={0.1}
                                readOnly
                              />
                            </p>
                          </div>
                        </div>
                        <div className="flex justify-between items-center w-full mt-4 md:mt-0 md:w-auto">
                          <div className="pr-8">
                            <span className="text-xm font-medium">
                              Rs.{item.course.price.toFixed(2)}
                            </span>
                          </div>
                          <button
                            onClick={() => handleRemove(item.course.id)}
                            className="text-red-500 hover:text-red-700"
                          >
                            remove
                          </button>
                        </div>
                      </div>
                    ))
                  )}

                  <div className="flex justify-between items-center mt-6 pt-6 border-t">
                    <div className="flex items-center">
                      <i className="fa fa-arrow-left text-sm pr-2"></i>
                      <a href="/">
                        <span className="text-md  font-medium text-blue-500">
                          Continue Shopping
                        </span>
                      </a>
                    </div>

                    <div className="flex justify-center items-end">
                      <span className="text-lg font-medium text-gray-600 mr-1">
                        Subtotal:
                      </span>
                      <span className="text-lg font-bold text-gray-800 ">
                        Rs.{subTotal}
                      </span>
                    </div>
                  </div>
                </div>
                <div className=" p-5 bg-gray-800 rounded overflow-visible">
                  <span className="text-xl font-medium text-gray-100 block pb-3">
                    Card Details
                  </span>

                  <span className="text-xs text-gray-400 ">Card Type</span>

                  <div className="overflow-visible flex justify-between items-center mt-2">
                    <div className="rounded w-52 h-28 bg-gray-500 py-2 px-4 relative right-10">
                      <span className="italic text-lg font-medium text-gray-200 underline">
                        VISA
                      </span>

                      <div className="flex justify-between items-center pt-4 ">
                        <span className="text-xs text-gray-200 font-medium">
                          ****
                        </span>
                        <span className="text-xs text-gray-200 font-medium">
                          ****
                        </span>
                        <span className="text-xs text-gray-200 font-medium">
                          ****
                        </span>
                        <span className="text-xs text-gray-200 font-medium">
                          ****
                        </span>
                      </div>

                      <div className="flex justify-between items-center mt-3">
                        <span className="text-xs  text-gray-200">
                          Raj Patel
                        </span>
                        <span className="text-xs  text-gray-200">12/18</span>
                      </div>
                    </div>
                    <div className="flex justify-center  items-center flex-col">
                      <Image
                        src="https://img.icons8.com/color/96/000000/mastercard-logo.png"
                        width={40}
                        height={100}
                        alt="card image"
                        style={{ width: "auto", height: "auto" }}
                        className="relative right-5"
                      />
                      <span className="text-xs font-medium text-gray-200 bottom-2 relative right-5">
                        mastercard.
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-center flex-col pt-3">
                    <label className="text-xs text-gray-400 ">
                      Name on Card
                    </label>
                    <input
                      type="text"
                      className="focus:outline-none w-full h-6 bg-gray-800 text-white placeholder-gray-300 text-sm border-b border-gray-600 py-4"
                      placeholder="Raj Patel"
                    />
                  </div>

                  <div className="flex justify-center flex-col pt-3">
                    <label className="text-xs text-gray-400 ">
                      Card Number
                    </label>
                    <input
                      type="text"
                      className="focus:outline-none w-full h-6 bg-gray-800 text-white placeholder-gray-300 text-sm border-b border-gray-600 py-4"
                      placeholder="****     ****      ****      ****"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-2 mb-3">
                    <div className="col-span-2 ">
                      <label className="text-xs text-gray-400">
                        Expiration Date
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          className="focus:outline-none w-full h-6 bg-gray-800 text-white placeholder-gray-300 text-sm border-b border-gray-600 py-4"
                          placeholder="mm"
                        />
                        <input
                          type="text"
                          className="focus:outline-none w-full h-6 bg-gray-800 text-white placeholder-gray-300 text-sm border-b border-gray-600 py-4"
                          placeholder="yyyy"
                        />
                      </div>
                    </div>
                    <div className="">
                      <label className="text-xs text-gray-400">CVV</label>
                      <input
                        type="text"
                        className="focus:outline-none w-full h-6 bg-gray-800 text-white placeholder-gray-300 text-sm border-b border-gray-600 py-4"
                        placeholder="XXX"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <TestCheckOut
                      totalPrice={subTotal}
                      checkedCourses={checkedCourses}
                    />
                    
                    <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-300"></div>
                      </div>
                      <div className="relative flex justify-center text-sm">
                        <span className="px-2 bg-white text-gray-500">OR</span>
                      </div>
                    </div>
                    
                    <CheckOut
                      totalPrice={subTotal}
                      checkedCourses={checkedCourses}
                    />
                    <p className="text-xs text-gray-500 text-center">
                      Real Stripe payment (requires Stripe keys)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default CartComponent;
