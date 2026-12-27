import React, { useState } from "react";
import { CheckIcon, ClipboardDocumentIcon } from "@heroicons/react/24/outline";

const CLI_FLAGS = [
  {
    flag: "--source",
    defaultVal: "test.mp4",
    desc: "Video file path, RTSP/HTTP stream, or webcam index",
  },
  {
    flag: "--model",
    defaultVal: "yolo26n.pt",
    desc: "Ultralytics weights (yolo26n.pt, yolo11n.pt, yolov8n.pt)",
  },
  {
    flag: "--conf",
    defaultVal: "0.25",
    desc: "Minimum detection confidence threshold (0.05 – 0.95)",
  },
  {
    flag: "--all-classes",
    defaultVal: "false",
    desc: "Track all COCO classes instead of filtering to train (#6)",
  },
  {
    flag: "--output",
    defaultVal: "None",
    desc: "Export annotated MP4 video with telemetry HUD",
  },
  {
    flag: "--json-out",
    defaultVal: "None",
    desc: "Export structured JSON summary & sampled detections",
  },
  {
    flag: "--no-show",
    defaultVal: "false",
    desc: "Run headlessly without opening an OpenCV window",
  },
  {
    flag: "--gui",
    defaultVal: "false",
    desc: "Launch the two-tab Tkinter desktop application",
  },
];

const QUICKSTART_COMMANDS = `# 1. Clone & install Python AI tracker
git clone https://github.com/VEDANT-PAI/Train-Tracker-AI.git
cd Train-Tracker-AI
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt

# 2. Run YOLO26 tracking headlessly and save outputs
python main.py --source test.mp4 --model yolo26n.pt --output outputs/tracked.mp4 --json-out outputs/summary.json --no-show

# 3. Launch the Desktop GUI (supports Demo Mode or .env RAPIDAPI_KEY)
cp .env.example .env
python train_tracker.py`;

export function DocsPage() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(QUICKSTART_COMMANDS);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <header className="border-b border-slate-200 pb-8">
        <p className="font-mono text-xs font-semibold tracking-wider text-amber-700 uppercase">
          Documentation
        </p>
        <h1 className="font-display mt-2 text-3xl tracking-tight text-slate-900 sm:text-5xl">
          Architecture &amp; Setup Guide
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
          How <code className="font-mono">Train-Tracker-AI</code> and{" "}
          <code className="font-mono">Train-Tracker-React</code> are structured
          in v2.0.
        </p>
      </header>

      {/* Architecture Flow */}
      <section className="mt-10">
        <h2 className="text-xl font-bold text-slate-900">
          System Architecture
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="font-mono text-xs font-semibold text-amber-700">
              01 / VISION ENGINE
            </p>
            <h3 className="mt-2 text-base font-bold text-slate-900">
              train_tracker_core/vision_tracker.py
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Wraps Ultralytics{" "}
              <code className="font-mono">YOLO(&quot;yolo26n.pt&quot;)</code>{" "}
              with ByteTrack IDs, safe EOF handling, HUD rendering, and JSON
              telemetry export.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="font-mono text-xs font-semibold text-amber-700">
              02 / SCHEDULE CLIENT
            </p>
            <h3 className="mt-2 text-base font-bold text-slate-900">
              train_tracker_core/irctc_client.py
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Validates train numbers &amp; dates, reads{" "}
              <code className="font-mono">RAPIDAPI_KEY</code> from{" "}
              <code className="font-mono">.env</code>, and falls back to curated
              demo schedules offline.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="font-mono text-xs font-semibold text-amber-700">
              03 / WEB SHOWCASE
            </p>
            <h3 className="mt-2 text-base font-bold text-slate-900">
              Train-Tracker-React v2.0
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Built on React 19, Vite 8, Tailwind CSS v4, and React Router 7
              with zero legacy peer-dependency overrides and full Vitest
              coverage.
            </p>
          </div>
        </div>
      </section>

      {/* Quickstart Snippet */}
      <section className="mt-12">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">
            Quickstart Commands
          </h2>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            {copied ? (
              <>
                <CheckIcon className="h-4 w-4 text-emerald-600" />
                Copied
              </>
            ) : (
              <>
                <ClipboardDocumentIcon className="h-4 w-4" />
                Copy commands
              </>
            )}
          </button>
        </div>

        <pre className="mt-3 overflow-x-auto rounded-2xl bg-slate-950 p-5 font-mono text-xs leading-relaxed text-slate-100">
          {QUICKSTART_COMMANDS}
        </pre>
      </section>

      {/* CLI Reference Table */}
      <section className="mt-12">
        <h2 className="text-xl font-bold text-slate-900">
          CLI Flags (<code className="font-mono text-lg">main.py</code>)
        </h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold text-slate-600 uppercase">
              <tr>
                <th className="px-4 py-3">Flag</th>
                <th className="px-4 py-3">Default</th>
                <th className="px-4 py-3">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {CLI_FLAGS.map((row) => (
                <tr key={row.flag} className="hover:bg-slate-50/70">
                  <td className="text-rail-navy px-4 py-3 font-mono text-xs font-semibold">
                    {row.flag}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-amber-700">
                    {row.defaultVal}
                  </td>
                  <td className="px-4 py-3 text-slate-600">{row.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

export default DocsPage;
