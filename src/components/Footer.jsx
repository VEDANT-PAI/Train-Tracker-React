import React from "react";
import { Link } from "react-router-dom";
import { REPOS } from "@/data/mockData";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="text-sm font-bold text-slate-900">Train Tracker AI</p>
          <p className="mt-1 text-xs text-slate-500">
            Ultralytics YOLO26 computer vision &amp; IRCTC schedule monitor •
            MIT License
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-600">
          <Link to="/" className="hover:text-slate-900">
            Overview
          </Link>
          <Link to="/demo" className="hover:text-slate-900">
            Interactive Demo
          </Link>
          <Link to="/docs" className="hover:text-slate-900">
            Docs &amp; CLI
          </Link>
          <a
            href={REPOS.ai}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-900"
          >
            Train-Tracker-AI
          </a>
          <a
            href={REPOS.react}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-900"
          >
            Train-Tracker-React
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
