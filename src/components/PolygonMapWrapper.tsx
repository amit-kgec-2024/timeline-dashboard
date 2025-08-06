"use client";
import dynamic from "next/dynamic";
const PolygonMapClient = dynamic(() => import("./PolygonMapClient"), { ssr: false });

export default function PolygonMapWrapper() {
  return <PolygonMapClient />;
}
