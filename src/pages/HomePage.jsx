import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRightIcon,
  CommandLineIcon,
  CpuChipIcon,
  MapPinIcon,
  VideoCameraIcon,
} from "@heroicons/react/24/outline";
import { DetectionPlayground } from "@/components/DetectionPlayground";
import { BENCHMARK_STATS, REPOS } from "@/data/mockData";

const CAPABILITIES = [
  {
    icon: VideoCameraIcon,
    title: "Ultralytics YOLO26 Tracking",
    description:
      "Upgraded from YOLOv8 to YOLO26n with ByteTrack persistence, COCO train-class filtering, live telemetry HUD, and headless MP4/JSON export.",
  },
  {
    icon: MapPinIcon,
    title: "IRCTC Live Schedule Client",
    description:
      "Refactored Tkinter desktop app with .env API key management, non-blocking threaded lookups, structured station timetables, and offline demo fallback.",
  },
  {
    icon: CpuChipIcon,
    title: "Edge-First CPU Throughput",
    description:
      "YOLO26 drops Distribution Focal Loss for 25.98 FPS CPU inference on the bundled 416-frame test clip—37% lower latency than YOLO11n.",
  },
  {
    icon: CommandLineIcon,
    title: "Scriptable CLI & CI Verified",
    description:
      "Run headless batch analytics via main.py flags or launch the two-tab desktop GUI, backed by pytest unit tests and Ruff linting.",
  },
];

export function HomePage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="bg-rail-navy relative overflow-hidden text-white">
        <img
          src={`${import.meta.env.BASE_URL}img/train-hero.jpg`}
          alt="Modern high-speed passenger train moving along curved railway tracks at dusk"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="via-rail-navy/80 to-rail-navy/60 absolute inset-0 bg-gradient-to-r from-slate-950/90" />

        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-widest text-amber-400 uppercase">
              Version 2.0 • YOLO26 + React 19
            </p>
            <h1 className="font-display mt-4 text-4xl leading-[1.08] tracking-tight text-white sm:text-6xl">
              Real-time railway vision &amp; live schedule intelligence.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-200 sm:text-lg">
              Train Tracker AI pairs an Ultralytics YOLO26 computer-vision
              pipeline for trackside video monitoring with an IRCTC RapidAPI
              schedule explorer—modernized across Python 3.12 and React 19.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                id="hero-demo-cta"
                to="/demo"
                className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-amber-400"
              >
                Explore Interactive Demo
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link
                id="hero-docs-cta"
                to="/docs"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
              >
                Setup &amp; CLI Reference
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Benchmark Strip */}
      <section
        aria-label="Verified Benchmarks"
        className="border-b border-slate-200 bg-white"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-y divide-slate-100 sm:divide-y-0 md:grid-cols-4 md:divide-x">
          {BENCHMARK_STATS.map((stat) => (
            <div key={stat.label} className="px-5 py-6">
              <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                {stat.label}
              </p>
              <p className="text-rail-navy mt-1.5 font-mono text-2xl font-bold">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-slate-500">{stat.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Two coordinated tools, rebuilt for reliability
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
            Every hardcoded secret, blocking UI call, and legacy dependency has
            been replaced with modular, tested components.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {CAPABILITIES.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="rounded-2xl border border-slate-200 bg-white p-6 transition-shadow hover:shadow-md"
            >
              <div className="text-rail-navy inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive Detection Preview */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Live Detection Preview
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Inspect real bounding boxes generated by{" "}
              <code className="font-mono">yolo26n.pt</code> and compare model
              profiles.
            </p>
          </div>
          <Link
            to="/demo"
            className="text-rail-navy inline-flex items-center gap-1.5 text-sm font-semibold hover:underline"
          >
            Open Full Interactive Demo
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        <DetectionPlayground compact />
      </section>

      {/* Quickstart Banner */}
      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-14 sm:flex-row sm:items-center sm:px-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Ready to run Train Tracker AI locally?
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Clone the Python engine, install Ultralytics 8.4+, and process{" "}
              <code className="font-mono">test.mp4</code> in seconds.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={REPOS.ai}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-rail-navy hover:bg-rail-steel rounded-lg px-4 py-2.5 text-sm font-semibold text-white"
            >
              View Train-Tracker-AI
            </a>
            <Link
              to="/docs"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Read Quickstart Docs
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default HomePage;
