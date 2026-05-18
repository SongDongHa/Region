import { useEffect, useRef } from "react";
import * as d3 from "d3";

const MOOD_COLORS = {
  활기: "#e8524a",
  설렘: "#e07b3a",
  잔잔: "#c8c8be",
  지적: "#8b7fc4",
  감각적: "#d4687a",
  열정: "#c45a2a",
  고요: "#5a7a9a",
};

export default function ProfileTerritoryMap({ territories }) {
  const svgRef = useRef(null);

  useEffect(() => {
    const svg = d3.select(svgRef.current);
    const width = 760;
    const height = 360;

    svg.selectAll("*").remove();

    const root = d3
      .hierarchy({
        name: "profile",
        children: territories.map((item) => ({
          ...item,
          value: item.score,
        })),
      })
      .sum((d) => d.value || 0)
      .sort((a, b) => (b.value || 0) - (a.value || 0));

    d3.treemap().size([width, height]).padding(8).round(true)(root);

    const nodes = root.children || [];

    const g = svg
      .attr("width", width)
      .attr("height", height)
      .style("display", "block")
      .selectAll("g")
      .data(nodes)
      .join("g")
      .attr("transform", (d) => `translate(${d.x0},${d.y0})`);

    g.append("rect")
      .attr("width", (d) => Math.max(0, d.x1 - d.x0))
      .attr("height", (d) => Math.max(0, d.y1 - d.y0))
      .attr("rx", 18)
      .attr("fill", (d) => {
        const base = MOOD_COLORS[d.data.mood] || "#ddd";
        return d3.color(base)?.brighter(0.35)?.formatHex() || base;
      })
      .attr("stroke", "#f3efe9")
      .attr("stroke-width", 2);

    g.append("text")
      .attr("x", 16)
      .attr("y", 30)
      .attr("font-size", (d) => {
        const area = (d.x1 - d.x0) * (d.y1 - d.y0);
        return area > 40000 ? 24 : area > 22000 ? 18 : 14;
      })
      .attr("font-weight", "800")
      .attr("fill", "#111")
      .text((d) => d.data.name);

    g.filter((d) => (d.x1 - d.x0) * (d.y1 - d.y0) > 18000)
      .append("text")
      .attr("x", 16)
      .attr("y", 54)
      .attr("font-size", 12)
      .attr("font-weight", "600")
      .attr("fill", "#5f5a54")
      .text((d) => `점유도 ${d.data.score}`);

    g.filter((d) => (d.x1 - d.x0) * (d.y1 - d.y0) > 26000)
      .append("text")
      .attr("x", 16)
      .attr("y", 74)
      .attr("font-size", 12)
      .attr("fill", "#7b746c")
      .text((d) => `신뢰도 ${d.data.trust} · 글 ${d.data.posts}`);

    g.filter((d) => (d.x1 - d.x0) * (d.y1 - d.y0) > 34000)
      .append("text")
      .attr("x", 16)
      .attr("y", 98)
      .attr("font-size", 11)
      .attr("fill", "#7b746c")
      .text((d) => d.data.headline);
  }, [territories]);

  return (
    <div
      style={{
        background: "#fff",
        border: "1px solid #ece8e1",
        borderRadius: 24,
        padding: 16,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          fontSize: 16,
          fontWeight: 800,
          marginBottom: 10,
          color: "#111",
        }}
      >
        내가 점유한 영토
      </div>

      <svg ref={svgRef} />
    </div>
  );
}