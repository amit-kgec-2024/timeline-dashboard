import TimelineSlider from "@/src/components/TimelineSlider";
import TimelineDisplay from "@/src/components/TimelineDisplay";
import MapWrapper from "@/src/components/MapWrapper";
import PolygonMapWrapper from "@/src/components/PolygonMapWrapper";
import PolygonList from "@/src/components/PolygonList";
import Sidebar from "@/src/components/Sidebar";

export default function Home() {
  return (
     <div className="grid grid-cols-[1fr_auto] gap-4 p-4">
      <div className="flex flex-col gap-4">
        <TimelineSlider />
        <TimelineDisplay />
        <MapWrapper />
        <PolygonMapWrapper />
        <PolygonList />
      </div>
      <Sidebar />
    </div>
  );
}
