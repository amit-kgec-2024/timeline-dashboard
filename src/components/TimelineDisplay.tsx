"use client";
import { useTimelineStore } from "@/src/store/timelineStore";
import { generateHourlyTimeline } from "@/src/utils/generateTimeline";

export default function TimelineDisplay() {
  const selectedHours = useTimelineStore((s) => s.selectedHours);
  const hours = generateHourlyTimeline();

  return (
    <div className="p-4 bg-gray-100 rounded">
      <strong>Timeline Display:</strong>{" "}
      {selectedHours.length === 1
        ? hours[selectedHours[0]]
        : `${hours[selectedHours[0]]} → ${hours[selectedHours[1]]}`}
    </div>
  );
}
