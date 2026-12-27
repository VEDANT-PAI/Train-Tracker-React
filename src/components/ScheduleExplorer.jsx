import React, { useMemo, useState } from "react";
import { MagnifyingGlassIcon, ClockIcon } from "@heroicons/react/24/outline";
import { SAMPLE_SCHEDULES } from "@/data/mockData";

export function ScheduleExplorer() {
  const [selectedTrain, setSelectedTrain] = useState(
    SAMPLE_SCHEDULES[0].trainNumber,
  );
  const [stationFilter, setStationFilter] = useState("");
  const [showJson, setShowJson] = useState(false);

  const schedule = useMemo(
    () =>
      SAMPLE_SCHEDULES.find((item) => item.trainNumber === selectedTrain) ??
      SAMPLE_SCHEDULES[0],
    [selectedTrain],
  );

  const filteredStops = useMemo(() => {
    const query = stationFilter.trim().toLowerCase();
    if (!query) return schedule.stops;
    return schedule.stops.filter(
      (stop) =>
        stop.code.toLowerCase().includes(query) ||
        stop.name.toLowerCase().includes(query),
    );
  }, [schedule, stationFilter]);

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-slate-50/70 px-5 py-4">
        <div>
          <h3 className="text-base font-bold text-slate-900">
            IRCTC Live Train Schedule Explorer (Preview)
          </h3>
          <p className="text-xs text-slate-500">
            Matches the normalized schema produced by{" "}
            <code className="font-mono">IRCTCClient</code> in Train-Tracker-AI
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {SAMPLE_SCHEDULES.map((item) => (
            <button
              key={item.trainNumber}
              type="button"
              onClick={() => {
                setSelectedTrain(item.trainNumber);
                setStationFilter("");
              }}
              className={`rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                item.trainNumber === schedule.trainNumber
                  ? "bg-rail-navy text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
              }`}
            >
              {item.trainNumber}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5">
        <div className="mb-5 flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50/60 p-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-rail-navy rounded px-2 py-0.5 font-mono text-xs font-semibold text-amber-300">
                {schedule.trainNumber}
              </span>
              <h4 className="text-base font-bold text-slate-900">
                {schedule.trainName}
              </h4>
              <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
                {schedule.status}
              </span>
            </div>
            <p className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-slate-600">
              <span>{schedule.source}</span>
              <span>&rarr;</span>
              <span>{schedule.destination}</span>
              <span className="text-slate-300">|</span>
              <span className="inline-flex items-center gap-1 font-mono">
                <ClockIcon className="h-3.5 w-3.5" />
                {schedule.duration} • {schedule.distanceKm} km
              </span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <MagnifyingGlassIcon className="pointer-events-none absolute top-2.5 left-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                aria-label="Filter stations"
                placeholder="Filter station..."
                value={stationFilter}
                onChange={(e) => setStationFilter(e.target.value)}
                className="focus:border-rail-navy w-44 rounded-lg border border-slate-300 bg-white py-1.5 pr-3 pl-8 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={() => setShowJson((prev) => !prev)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              {showJson ? "Table View" : "JSON Schema"}
            </button>
          </div>
        </div>

        {showJson ? (
          <div className="rounded-xl bg-slate-950 p-4 font-mono text-xs text-emerald-300">
            <pre className="max-h-80 overflow-auto">
              {JSON.stringify(schedule, null, 2)}
            </pre>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold text-slate-600 uppercase">
                <tr>
                  <th className="px-4 py-3">Code</th>
                  <th className="px-4 py-3">Station</th>
                  <th className="px-4 py-3">Arrival</th>
                  <th className="px-4 py-3">Departure</th>
                  <th className="px-4 py-3">Halt</th>
                  <th className="px-4 py-3">Day</th>
                  <th className="px-4 py-3">Distance</th>
                  <th className="px-4 py-3">Platform</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {filteredStops.length === 0 ? (
                  <tr>
                    <td
                      colSpan={8}
                      className="px-4 py-8 text-center text-xs text-slate-500"
                    >
                      No stations matched &ldquo;{stationFilter}&rdquo;.
                    </td>
                  </tr>
                ) : (
                  filteredStops.map((stop) => (
                    <tr key={stop.code} className="hover:bg-slate-50/80">
                      <td className="text-rail-navy px-4 py-2.5 font-mono text-xs font-semibold">
                        {stop.code}
                      </td>
                      <td className="px-4 py-2.5 font-medium text-slate-900">
                        {stop.name}
                      </td>
                      <td className="px-4 py-2.5 font-mono text-xs">
                        {stop.arrival}
                      </td>
                      <td className="px-4 py-2.5 font-mono text-xs">
                        {stop.departure}
                      </td>
                      <td className="px-4 py-2.5 font-mono text-xs text-slate-500">
                        {stop.halt}
                      </td>
                      <td className="px-4 py-2.5 font-mono text-xs">
                        {stop.day}
                      </td>
                      <td className="px-4 py-2.5 font-mono text-xs">
                        {stop.distance} km
                      </td>
                      <td className="px-4 py-2.5 font-mono text-xs text-amber-700">
                        {stop.platform}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default ScheduleExplorer;
