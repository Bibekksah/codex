import { ImageResponse } from "next/og";

export async function GET() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 76px", color: "#f5f5f5", background: "radial-gradient(circle at 84% 20%, rgba(197,194,187,.12), transparent 38%), radial-gradient(circle at 8% 100%, rgba(197,194,187,.05), transparent 34%), #080808", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 21, color: "#8a8f98" }}><span style={{ width: 10, height: 10, borderRadius: 10, background: "#c5c2bb" }} /> AI/ML ENGINEERING · CSE ’27</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ display: "flex", fontSize: 72, lineHeight: 1.04, letterSpacing: -3, fontWeight: 700 }}>Bibek Kumar Sah</div>
        <div style={{ display: "flex", fontSize: 35, lineHeight: 1.25, color: "#c5c2bb" }}>Building intelligent systems. Learning by building.</div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, color: "#74777d" }}><span>Computer Science · AI &amp; Machine Learning</span><span>Portfolio</span></div>
    </div>,
    { width: 1200, height: 630 },
  );
}
