import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  ArrowTopRightOnSquareIcon,
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { REPOS } from "@/data/mockData";

const NAV_ITEMS = [
  { label: "Overview", to: "/" },
  { label: "Interactive Demo", to: "/demo" },
  { label: "Architecture & Setup", to: "/docs" },
];

export function Navbar() {
  const [openNav, setOpenNav] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setOpenNav(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6"
      >
        <Link
          to="/"
          className="flex items-center gap-2.5 text-slate-900 transition-opacity hover:opacity-85"
        >
          <span className="bg-rail-navy flex h-8 w-8 items-center justify-center rounded-lg font-mono text-xs font-semibold tracking-tight text-amber-400">
            TT
          </span>
          <span className="text-base font-bold tracking-tight">
            Train Tracker AI
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                `rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-rail-navy bg-slate-100"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={REPOS.ai}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
          >
            Python Repo
            <ArrowTopRightOnSquareIcon className="h-3.5 w-3.5 text-slate-400" />
          </a>
          <a
            href={REPOS.react}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-rail-navy hover:bg-rail-steel inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold text-white transition-colors"
          >
            Web Repo
            <ArrowTopRightOnSquareIcon className="h-3.5 w-3.5 text-slate-300" />
          </a>
        </div>

        <button
          type="button"
          aria-label={
            openNav ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={openNav}
          onClick={() => setOpenNav((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-700 hover:bg-slate-100 md:hidden"
        >
          {openNav ? (
            <XMarkIcon className="h-6 w-6" />
          ) : (
            <Bars3Icon className="h-6 w-6" />
          )}
        </button>
      </nav>

      {openNav && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map(({ label, to }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                onClick={() => setOpenNav(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-medium ${
                    isActive
                      ? "text-rail-navy bg-slate-100"
                      : "text-slate-700 hover:bg-slate-50"
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
            <div className="mt-3 flex gap-2 border-t border-slate-100 pt-3">
              <a
                href={REPOS.ai}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-center text-xs font-semibold text-slate-700"
              >
                Python Repo
              </a>
              <a
                href={REPOS.react}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-rail-navy flex-1 rounded-lg px-3 py-2 text-center text-xs font-semibold text-white"
              >
                Web Repo
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
