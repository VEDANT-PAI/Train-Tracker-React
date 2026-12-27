import React, { useMemo, useState } from "react";
import {
  AdjustmentsHorizontalIcon,
  EyeIcon,
} from "@heroicons/react/24/outline";
import { DETECTION_SCENES, MODEL_PROFILES } from "@/data/mockData";

export function DetectionPlayground({ compact = false }) {
  const [sceneId, setSceneId] = useState(DETECTION_SCENES[0].id);
  const [modelKey, setModelKey] = useState("yolo26n.pt");
  const [confThreshold, setConfThreshold] = useState(0.25);
  const [trainOnly, setTrainOnly] = useState(false);

  const scene = useMemo(
    () =>
      DETECTION_SCENES.find((item) => item.id === sceneId) ??
      DETECTION_SCENES[0],
    [sceneId],
  );

  const modelProfile = MODEL_PROFILES[modelKey];

  const adjustedDetections = useMemo(() => {
    return scene.detections
      .map((det) => {
        const adjustedConf = Math.max(
          0.05,
          Math.min(
            0.99,
            Number((det.confidence + modelProfile.confidenceBoost).toFixed(3)),
          ),
        );
        return { ...det, effectiveConfidence: adjustedConf };
      })
      .filter(
        (det) =>
          (!trainOnly || det.className === "train") &&
          det.effectiveConfidence >= confThreshold,
      );
  }, [scene, modelProfile, trainOnly, confThreshold]);

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-slate-50/70 px-5 py-4">
        <div>
          <h3 className="text-base font-bold text-slate-900">
            Interactive AI Detection Frame Inspector
          </h3>
          <p className="text-xs text-slate-500">
            Tune confidence, model weights, and COCO class filtering on real
            YOLO26n output
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {DETECTION_SCENES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSceneId(item.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                item.id === scene.id
                  ? "bg-rail-navy text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>
      </div>

      <div
        className={`grid gap-6 p-5 ${compact ? "lg:grid-cols-12" : "lg:grid-cols-12"}`}
      >
        {/* Annotated Frame Viewport */}
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
            {/* Viewport Telemetry Header (never obscures bounding boxes) */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-950 px-3.5 py-2 font-mono text-[11px] text-slate-200">
              <div className="flex items-center gap-2 text-amber-300">
                <EyeIcon className="h-3.5 w-3.5" />
                <span>{modelKey}</span>
                <span className="text-slate-500">•</span>
                <span>{modelProfile.cpuFps}</span>
              </div>
              <div className="text-slate-300">
                Detections: {adjustedDetections.length} | Filter:{" "}
                {trainOnly ? "train (COCO #6)" : "all classes"}
              </div>
            </div>

            <div className="relative">
              <img
                src={scene.image}
                alt={scene.alt}
                className="block aspect-video w-full object-cover"
              />

              {/* Bounding Boxes */}
              {adjustedDetections.map((det) => {
                const isTrain = det.className === "train";
                return (
                  <div
                    key={det.id}
                    data-testid={`bbox-${det.id}`}
                    style={{
                      left: `${det.boxPct.x}%`,
                      top: `${det.boxPct.y}%`,
                      width: `${det.boxPct.w}%`,
                      height: `${det.boxPct.h}%`,
                    }}
                    className={`pointer-events-none absolute rounded-sm border-2 transition-all duration-150 ${
                      isTrain
                        ? "border-amber-400 bg-amber-400/10"
                        : "border-sky-400 bg-sky-400/10"
                    }`}
                  >
                    <span
                      className={`absolute -top-6 left-0 inline-flex items-center gap-1.5 rounded-t px-1.5 py-0.5 font-mono text-[11px] font-semibold whitespace-nowrap ${
                        isTrain
                          ? "bg-amber-400 text-slate-950"
                          : "bg-sky-400 text-slate-950"
                      }`}
                    >
                      #{det.trackId} {det.className}{" "}
                      {(det.effectiveConfidence * 100).toFixed(1)}%
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
          <p className="mt-2.5 flex items-center justify-between text-xs text-slate-500">
            <span>{scene.subtitle}</span>
            <span className="font-mono">tracker: bytetrack.yaml</span>
          </p>
        </div>

        {/* Controls & Telemetry */}
        <div className="flex flex-col justify-between gap-5 lg:col-span-5">
          <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/60 p-4">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-slate-700 uppercase">
              <AdjustmentsHorizontalIcon className="text-rail-navy h-4 w-4" />
              Inference Parameters
            </div>

            <div>
              <label
                htmlFor="model-select"
                className="block text-xs font-semibold text-slate-700"
              >
                Ultralytics Model Weights
              </label>
              <select
                id="model-select"
                value={modelKey}
                onChange={(e) => setModelKey(e.target.value)}
                className="focus:border-rail-navy mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:outline-none"
              >
                {Object.entries(MODEL_PROFILES).map(([key, profile]) => (
                  <option key={key} value={key}>
                    {profile.name} — {profile.cpuFps}
                  </option>
                ))}
              </select>
              <p className="mt-1 text-xs text-slate-500">
                {modelProfile.notes}
              </p>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                <label htmlFor="conf-slider">Confidence Threshold</label>
                <span className="text-rail-navy font-mono">
                  {confThreshold.toFixed(2)}
                </span>
              </div>
              <input
                id="conf-slider"
                type="range"
                min="0.15"
                max="0.95"
                step="0.05"
                value={confThreshold}
                onChange={(e) => setConfThreshold(parseFloat(e.target.value))}
                className="accent-rail-navy mt-2 w-full"
              />
              <div className="mt-1 flex justify-between font-mono text-[11px] text-slate-400">
                <span>0.15</span>
                <span>0.55</span>
                <span>0.95</span>
              </div>
            </div>

            <label className="flex cursor-pointer items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-800">
              <span>Filter to COCO &ldquo;train&rdquo; class (#6)</span>
              <input
                type="checkbox"
                checked={trainOnly}
                onChange={(e) => setTrainOnly(e.target.checked)}
                className="accent-rail-navy h-4 w-4"
              />
            </label>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs text-slate-200">
            <div className="mb-2 flex items-center justify-between text-[11px] text-slate-400">
              <span>Telemetry Output</span>
              <span>--conf {confThreshold.toFixed(2)}</span>
            </div>
            <pre className="max-h-44 overflow-auto leading-relaxed text-emerald-300">
              {JSON.stringify(
                {
                  model: modelKey,
                  params: modelProfile.params,
                  detections: adjustedDetections.map((d) => ({
                    track_id: d.trackId,
                    class: d.className,
                    conf: d.effectiveConfidence,
                  })),
                },
                null,
                2,
              )}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DetectionPlayground;
