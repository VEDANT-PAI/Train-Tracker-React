import React, { useState } from "react";
import { DetectionPlayground } from "@/components/DetectionPlayground";
import { ScheduleExplorer } from "@/components/ScheduleExplorer";

export function DemoPage() {
  const [activeTab, setActiveTab] = useState("vision");

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs font-semibold tracking-wider text-amber-700 uppercase">
            Interactive Workbench
          </p>
          <h1 className="font-display mt-2 text-3xl tracking-tight text-slate-900 sm:text-5xl">
            Explore Vision &amp; Schedule Tools
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            Switch between the YOLO26 computer-vision frame inspector and the
            IRCTC schedule explorer to test filtering, thresholds, and
            normalized output schemas.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Demo sections"
          className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-xs"
        >
          <button
            id="tab-vision"
            role="tab"
            type="button"
            aria-selected={activeTab === "vision"}
            onClick={() => setActiveTab("vision")}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
              activeTab === "vision"
                ? "bg-rail-navy text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            AI Vision Inspector
          </button>
          <button
            id="tab-schedule"
            role="tab"
            type="button"
            aria-selected={activeTab === "schedule"}
            onClick={() => setActiveTab("schedule")}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
              activeTab === "schedule"
                ? "bg-rail-navy text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Schedule Explorer
          </button>
        </div>
      </div>

      <div className="mt-8 space-y-10">
        {activeTab === "vision" ? (
          <DetectionPlayground />
        ) : (
          <ScheduleExplorer />
        )}
      </div>
    </main>
  );
}

export default DemoPage;
