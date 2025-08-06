"use client";
import { Range } from "react-range";
import { generateHourlyTimeline } from "@/src/utils/generateTimeline";
import { useTimelineStore } from "@/src/store/timelineStore";

const STEP = 1;
const MIN = 0;
const MAX = 720;

export default function TimelineSlider() {
  const hours = generateHourlyTimeline();
  const selectedHours = useTimelineStore((s) => s.selectedHours);
  const setSelectedHours = useTimelineStore((s) => s.setSelectedHours);

  return (
    <div className="p-4 bg-white shadow rounded">
      <Range
        step={STEP}
        min={MIN}
        max={MAX}
        values={selectedHours}
        onChange={setSelectedHours}
        renderTrack={({ props, children }) => (
          <div {...props} className="h-2 bg-gray-300 rounded">{children}</div>
        )}
        renderThumb={({ props }) => (
          <div {...props} className="w-4 h-4 bg-blue-500 rounded-full cursor-pointer" />
        )}
      />
      <div className="mt-2 text-sm font-bold">
        {selectedHours.length === 1
          ? `Selected: ${hours[selectedHours[0]]}`
          : `Range: ${hours[selectedHours[0]]} → ${hours[selectedHours[1]]}`}
      </div>
    </div>
  );
}
