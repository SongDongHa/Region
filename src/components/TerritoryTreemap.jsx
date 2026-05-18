import { useEffect, useMemo, useRef, useState } from "react";
import * as d3 from "d3";
import { territories } from "../data/territories";

const MOOD_COLORS = {
  활기: "#e8524a",
  설렘: "#e07b3a",
  잔잔: "#c8c8be",
  지적: "#8b7fc4",
  감각적: "#d4687a",
  열정: "#c45a2a",
  고요: "#5a7a9a",
};

export default function TerritoryTreemap({ onEnterTerritory }) {
  const svgRef = useRef(null);
  const [dims, setDims] = useState({ w: 900, h: 600 });
  const [currentNode, setCurrentNode] = useState(territories);
  const [history, setHistory] = useState([]);

  const isRootView = currentNode.name === "REGION";

  useEffect(() => {
    const update = () => {
      const el = svgRef.current?.parentElement;
      if (el) setDims({ w: el.offsetWidth, h: el.offsetHeight });
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const visibleChildren = useMemo(() => {
    let children = currentNode.children || [];

    if (currentNode.name === "REGION") {
      const baseNodes = children.filter((child) => child.type === "base");
      const promotedNodes = children
        .filter((child) => child.type === "promoted")
        .sort((a, b) => {
          const aScore =
            (a.promotionMeta?.userCount || 0) +
            (a.promotionMeta?.influence || 0) +
            (a.promotionMeta?.velocity || 0);
          const bScore =
            (b.promotionMeta?.userCount || 0) +
            (b.promotionMeta?.influence || 0) +
            (b.promotionMeta?.velocity || 0);
          return bScore - aScore;
        })
        .slice(0, 1);

      children = [...baseNodes, ...promotedNodes];
    }

    return children.map((child) => ({
      ...child,
      value:
        child.type === "promoted" && currentNode.name === "REGION"
          ? Math.round(child.value * 0.72)
          : child.isPrimary
          ? Math.round(child.value * 1.15)
          : child.value,
    }));
  }, [currentNode]);

  useEffect(() => {
    const { w, h } = dims;
    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const layoutRoot = d3
      .hierarchy({
        name: currentNode.name,
        children: visibleChildren,
      })
      .sum((d) => d.value || 0)
      .sort((a, b) => (b.value || 0) - (a.value || 0));

    d3.treemap().size([w, h]).padding(isRootView ? 8 : 6).round(true)(layoutRoot);

    const nodes = layoutRoot.children || [];

    const g = svg
      .attr("width", w)
      .attr("height", h)
      .style("display", "block")
      .selectAll("g")
      .data(nodes)
      .join("g")
      .attr("transform", (d) => `translate(${d.x0},${d.y0})`)
      .style("cursor", "pointer")
      .on("click", (_, d) => {
        const nodeData = d.data;

        if (nodeData.children && nodeData.children.length > 0) {
          setHistory((prev) => [...prev, currentNode]);
          setCurrentNode(nodeData);
        } else {
          onEnterTerritory({
            ...nodeData,
            parentName: currentNode.name === "REGION" ? null : currentNode.name,
          });
        }
      });

    g.append("rect")
      .attr("width", (d) => Math.max(0, d.x1 - d.x0))
      .attr("height", (d) => Math.max(0, d.y1 - d.y0))
      .attr("fill", (d) => {
        const base = MOOD_COLORS[d.data.mood] || "#e8e8e8";
        if (!isRootView) return base;
        return d3.color(base)?.brighter(0.6)?.formatHex() || base;
      })
      .attr("stroke", isRootView ? "#f3efe9" : "#fff")
      .attr("stroke-width", (d) => {
        if (isRootView) return d.data.type === "promoted" ? 2.5 : 1.5;
        return d.data.type === "promoted" ? 3 : 2;
      })
      .attr("rx", isRootView ? 14 : 10);

    g.append("text")
      .attr("x", 14)
      .attr("y", 26)
      .attr("font-size", (d) => {
        const area = (d.x1 - d.x0) * (d.y1 - d.y0);
        if (isRootView) {
          return area > 90000 ? 22 : area > 45000 ? 17 : area > 22000 ? 14 : 12;
        }
        return area > 70000 ? 18 : area > 30000 ? 15 : area > 15000 ? 13 : 11;
      })
      .attr("font-weight", isRootView ? "700" : "800")
      .attr("fill", "#111")
      .text((d) => d.data.name);

    g.filter((d) => {
      const area = (d.x1 - d.x0) * (d.y1 - d.y0);
      return isRootView ? area > 32000 : area > 18000;
    })
      .append("text")
      .attr("x", 14)
      .attr("y", isRootView ? 50 : 46)
      .attr("font-size", isRootView ? 11 : 12)
      .attr("font-weight", isRootView ? "500" : "600")
      .attr("fill", isRootView ? "#5f5a54" : "#333")
      .text((d) => d.data.realtimeLabel || "");

    if (!isRootView) {
      g.filter((d) => d.data.type === "promoted" && (d.x1 - d.x0) * (d.y1 - d.y0) > 22000)
        .append("text")
        .attr("x", 14)
        .attr("y", 66)
        .attr("font-size", 11)
        .attr("font-weight", "700")
        .attr("fill", "#7a4b56")
        .text("승격 영토");

      g.filter((d) => d.data.parentCategory && (d.x1 - d.x0) * (d.y1 - d.y0) > 32000)
        .append("text")
        .attr("x", 14)
        .attr("y", 84)
        .attr("font-size", 10)
        .attr("fill", "#555")
        .text((d) => `from ${d.data.parentCategory}`);
    }

    g.on("mouseenter", function () {
      d3.select(this).select("rect").attr("opacity", 0.92);
    }).on("mouseleave", function () {
      d3.select(this).select("rect").attr("opacity", 1);
    });
  }, [dims, visibleChildren, currentNode, onEnterTerritory, isRootView]);

  const handleBack = () => {
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    setHistory((prevHistory) => prevHistory.slice(0, -1));
    setCurrentNode(prev);
  };

  const subtitle =
    currentNode.name === "REGION"
      ? "지금 점유 중인 영토"
      : `${currentNode.name} 안쪽 영토`;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        background: "#f7f6f2",
      }}
    >
      <div
        style={{
          height: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 24px",
          background: "#ffffff",
          borderBottom: "1px solid #ece8e1",
          flexShrink: 0,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span
            style={{
              fontSize: 18,
              fontWeight: 900,
              letterSpacing: "0.08em",
              color: "#111111",
            }}
          >
            REGION
          </span>
          <span
            style={{
              fontSize: 13,
              color: "#8a857d",
              fontWeight: 500,
            }}
          >
            {subtitle}
          </span>
        </div>

        {history.length > 0 && (
          <button
            onClick={handleBack}
            style={{
              border: "none",
              background: "#f1efe9",
              color: "#5d5851",
              padding: "8px 14px",
              borderRadius: 999,
              fontSize: 13,
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            ← 바깥 영토로
          </button>
        )}
      </div>

      <div
        className="treemap-wrapper"
        style={{
          flex: 1,
          minHeight: 0,
          background: "#f7f6f2",
          padding: 14,
        }}
      >
        <svg ref={svgRef} />
      </div>
    </div>
  );
}