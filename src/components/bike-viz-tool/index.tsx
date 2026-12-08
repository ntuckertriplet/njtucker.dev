"use client";

import { Bike, Geometry } from "@/lib/types";
import { useRef, useState } from "react";

type ComparisonBike = {
  id: number;
  size: Geometry;
  manufacturer: string;
  model: string;
};

const COLORS = ["#d97706", "#2563eb", "#059669", "#db2777", "#7c3aed"];
const SCALE = 3.4;
const REAR_WHEEL = { x: 170, y: 440 };
const WHEEL_RADIUS = (62.2 * SCALE) / 2;

const getFramePoints = (size: Geometry) => {
  const frontWheel = {
    x: REAR_WHEEL.x + size.wheelbase * SCALE,
    y: REAR_WHEEL.y,
  };
  const bb = {
    x:
      REAR_WHEEL.x +
      Math.sqrt(
        Math.max(
          0,
          Math.pow(size.chainStayLength, 2) -
            Math.pow(size.bottomBracketDrop, 2)
        )
      ) *
        SCALE,
    y: REAR_WHEEL.y + size.bottomBracketDrop * SCALE,
  };
  const seatTop = {
    x:
      bb.x -
      size.seatTubeLength *
        SCALE *
        Math.cos((size.seatTubeAngle * Math.PI) / 180),
    y:
      bb.y -
      size.seatTubeLength *
        SCALE *
        Math.sin((size.seatTubeAngle * Math.PI) / 180),
  };
  const headTop = {
    x: seatTop.x + size.topTubeHorizontal * SCALE,
    y: bb.y - size.stack * SCALE,
  };
  const headBottom = {
    x:
      headTop.x +
      size.headTubeLength *
        SCALE *
        Math.cos((size.headTubeAngle * Math.PI) / 180),
    y:
      headTop.y +
      size.headTubeLength *
        SCALE *
        Math.sin((size.headTubeAngle * Math.PI) / 180),
  };

  return { frontWheel, bb, seatTop, headTop, headBottom };
};

const BikeVizTool = ({ bikes }: { bikes: Bike[] }) => {
  const [currentManufacturer, setCurrentManufacturer] = useState("");
  const [currentModel, setCurrentModel] = useState("");
  const [currentSize, setCurrentSize] = useState("");
  const [comparisonBikes, setComparisonBikes] = useState<ComparisonBike[]>([]);
  const nextId = useRef(0);

  const manufacturers = Array.from(
    new Set(bikes.map((bike) => bike.manufacturer))
  );
  const models = bikes.filter(
    (bike) => bike.manufacturer === currentManufacturer
  );
  const selectedBike = models.find((bike) => bike.model === currentModel);
  const selectedSize = selectedBike?.sizes.find(
    (size) => String(size.frameSize) === currentSize
  );

  const addBike = () => {
    if (!selectedBike || !selectedSize) return;

    setComparisonBikes((current) => [
      ...current,
      {
        id: nextId.current++,
        size: selectedSize,
        manufacturer: selectedBike.manufacturer,
        model: selectedBike.model,
      },
    ]);
  };

  return (
    <main className="w-full">
      <section className="mx-auto max-w-6xl px-6 pb-10 pt-16 md:pt-24">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-700">
          Interactive tool
        </p>
        <h1 className="mt-4 text-5xl font-medium tracking-[-0.055em] text-stone-950 md:text-7xl">
          Bike Geometry
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-stone-600">
          Compare frame geometry side by side. Add bikes to overlay their frame
          shapes and see how the fit dimensions differ.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="overflow-hidden rounded-[1.75rem] border border-stone-200 bg-white shadow-sm">
          <div className="border-b border-stone-200 px-5 py-5 md:px-8">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end">
              <label className="block text-sm font-semibold text-stone-700">
                Manufacturer
                <select
                  value={currentManufacturer}
                  onChange={(event) => {
                    setCurrentManufacturer(event.target.value);
                    setCurrentModel("");
                    setCurrentSize("");
                  }}
                  className="mt-2 block w-full rounded-xl border border-stone-300 bg-[#f5f4ef] px-4 py-3 font-normal text-stone-900 outline-none transition focus:border-amber-600 focus:ring-2 focus:ring-amber-600/20"
                >
                  <option value="">Select manufacturer</option>
                  {manufacturers.map((manufacturer) => (
                    <option key={manufacturer} value={manufacturer}>
                      {manufacturer}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-sm font-semibold text-stone-700">
                Model
                <select
                  value={currentModel}
                  onChange={(event) => {
                    setCurrentModel(event.target.value);
                    setCurrentSize("");
                  }}
                  disabled={!currentManufacturer}
                  className="mt-2 block w-full rounded-xl border border-stone-300 bg-[#f5f4ef] px-4 py-3 font-normal text-stone-900 outline-none transition focus:border-amber-600 focus:ring-2 focus:ring-amber-600/20 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <option value="">Select model</option>
                  {models.map((bike) => (
                    <option key={bike.model} value={bike.model}>
                      {bike.model} ({bike.year})
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-sm font-semibold text-stone-700">
                Frame size
                <select
                  value={currentSize}
                  onChange={(event) => setCurrentSize(event.target.value)}
                  disabled={!selectedBike}
                  className="mt-2 block w-full rounded-xl border border-stone-300 bg-[#f5f4ef] px-4 py-3 font-normal text-stone-900 outline-none transition focus:border-amber-600 focus:ring-2 focus:ring-amber-600/20 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <option value="">Select size</option>
                  {selectedBike?.sizes.map((size) => (
                    <option key={size.frameSize} value={size.frameSize}>
                      {size.frameSize}
                    </option>
                  ))}
                </select>
              </label>

              <button
                type="button"
                onClick={addBike}
                disabled={!selectedSize}
                className="rounded-full bg-stone-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-amber-700 disabled:cursor-not-allowed disabled:bg-stone-300"
              >
                Add to comparison
              </button>
            </div>
          </div>

          <figure className="p-3 sm:p-6 md:p-8">
            <svg
              viewBox="0 0 1000 620"
              role="img"
              aria-label="Overlay chart comparing selected bicycle frame geometries"
              className="h-auto w-full rounded-2xl bg-[#f5f4ef]"
            >
              <defs>
                <pattern
                  id="chart-grid"
                  width="34"
                  height="34"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 34 0 L 0 0 0 34"
                    fill="none"
                    stroke="#e7e5e4"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="1000" height="620" fill="url(#chart-grid)" />
              <g fill="none" stroke="#a8a29e" strokeWidth="3">
                <circle cx={REAR_WHEEL.x} cy={REAR_WHEEL.y} r={WHEEL_RADIUS} />
              </g>
              {comparisonBikes.map((bike, index) => {
                const color = COLORS[index % COLORS.length];
                const { frontWheel, bb, seatTop, headTop, headBottom } =
                  getFramePoints(bike.size);
                const points = [
                  REAR_WHEEL,
                  bb,
                  seatTop,
                  headTop,
                  headBottom,
                  frontWheel,
                ];

                return (
                  <g
                    key={bike.id}
                    fill="none"
                    stroke={color}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="5"
                  >
                    <polyline
                      points={points.map(({ x, y }) => `${x},${y}`).join(" ")}
                    />
                    <line
                      x1={bb.x}
                      y1={bb.y}
                      x2={headBottom.x}
                      y2={headBottom.y}
                    />
                    <circle cx={bb.x} cy={bb.y} r="7" fill={color} />
                    <circle cx={headTop.x} cy={headTop.y} r="6" fill={color} />
                    <circle
                      cx={frontWheel.x}
                      cy={frontWheel.y}
                      r={WHEEL_RADIUS}
                      strokeWidth="2"
                      strokeDasharray="7 7"
                      opacity="0.5"
                    />
                  </g>
                );
              })}
              {comparisonBikes.length === 0 && (
                <text
                  x="500"
                  y="310"
                  textAnchor="middle"
                  fill="#78716c"
                  fontSize="22"
                >
                  Choose a bike and add it to start comparing
                </text>
              )}
            </svg>
            <figcaption className="mt-3 text-center text-xs text-stone-400">
              Frame outlines share a rear axle reference. Wheel circles are a
              visual guide; frame drawings are schematic.
            </figcaption>
          </figure>

          <div className="border-t border-stone-200 px-5 py-5 md:px-8">
            {comparisonBikes.length ? (
              <ul className="flex flex-wrap gap-3">
                {comparisonBikes.map((bike, index) => (
                  <li
                    key={bike.id}
                    className="flex items-center gap-3 rounded-full border border-stone-200 bg-[#f5f4ef] py-2 pl-4 pr-2 text-sm text-stone-700"
                  >
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: COLORS[index % COLORS.length] }}
                    />
                    <span>
                      {bike.manufacturer} {bike.model} · size {bike.size.frameSize}
                    </span>
                    <button
                      type="button"
                      aria-label={`Remove ${bike.manufacturer} ${bike.model} size ${bike.size.frameSize}`}
                      onClick={() =>
                        setComparisonBikes((current) =>
                          current.filter((item) => item.id !== bike.id)
                        )
                      }
                      className="grid h-7 w-7 place-items-center rounded-full text-stone-500 transition hover:bg-white hover:text-stone-950"
                    >
                      ×
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-center text-sm text-stone-500">
                Your comparison is empty. Select a frame size above to begin.
              </p>
            )}
          </div>
        </div>
      </section>
    </main>
  );
};

export default BikeVizTool;
