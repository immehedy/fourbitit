"use client";
import { StaticData } from "@/app/_constants";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useWindowScroll } from "@uidotdev/usehooks";

const Header = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [{ x, y }, scrollTo] = useWindowScroll();

  return (
    <header className=" text-white w-full py-2 absolute bg-transparent z-50 mt-2">
      <nav className="px-4 md:px-20 flex items-center justify-between">
        <div className="flex justify-center items-center">
          <a href="/">
            <Image
              src="/fourbit-logo_white.svg"
              width={0}
              height={0}
              sizes="100vw"
              className="w-1/2 2xl:w-2/3 pr-2"
              alt="Fourbit Logo"
            />
          </a>
        </div>

        <ul className="hidden lg:flex gap-8 items-center justify-center">
          {StaticData.navlinks.map((link, i) => {
            return (
              <li
                className={`${
                  link?.item === "Contact"
                    ? "border border-red-200 rounded-md px-8 py-2 text-sm hover:border-primary hover:text-primary"
                    : "hover:text-primary"
                }`}
                key={i}>
                <Link href={link?.url}>{link?.item}</Link>
              </li>
            );
          })}
        </ul>
        <div className="lg:hidden">
          <button
            data-collapse-toggle="navbar-hamburger"
            type="button"
            className="inline-flex items-center justify-center p-2 w-10 h-10 ml-3 text-sm text-white rounded-lg hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600 focus:text-gray-600"
            aria-controls="navbar-hamburger"
            aria-expanded="false"
            aria-label="nav-bar"
            onClick={() => setIsMobile(!isMobile)}>
            <svg
              className="w-5 h-5"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 17 14">
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M1 1h15M1 7h15M1 13h15"
              />
            </svg>
            <input type="checkbox" className="w-full hidden peer" />
          </button>
        </div>
      </nav>

      <div
        className={`${
          isMobile
            ? "absolute h-60 opacity-100 z-50 backdrop-blur-md w-full mt-2 px-4"
            : "opacity-0 h-0"
        }  transition-all duration-300`}
        id="navbar-hamburger">
        <ul className="flex flex-col justify-end font-medium mt-4 text-white w-[85%]">
          {StaticData.navlinks.map((link, i) => {
            return (
              <li key={i}>
                <Link
                  href={link?.url}
                  className="block py-2 pl-3 pr-4 rounded hover:text-gray-600 hover:bg-gray-100">
                  {link?.item}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      <div
        className={`w-full fixed left-0 ${
          y > 50 ? " translate-y-0 top-4" : "-translate-y-full top-0"
        } duration-500 md:flex justify-center hidden `}>
        <div className="p-2 rounded-full backdrop-blur-md border border-gray-400">
          <div className="flex justify-between gap-4">
            <div className="flex justify-center items-center">
              <a href="/">
                <img
                  src="/icons_purple.svg"
                  className="w-16"
                  alt="Fourbit logo"
                />
              </a>
            </div>

            <ul className="flex gap-8 items-center justify-center text-white">
              {StaticData.navlinks.map((link, i) => {
                return (
                  <li
                    className={`font-medium ${
                      link?.item === "Contact"
                        ? "px-8 py-3 text-sm bg-[#5b3b8a] text-white rounded-full"
                        : ""
                    }`}
                    key={i}>
                    <Link href={link?.url}>{link?.item}</Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
