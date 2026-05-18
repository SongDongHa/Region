import { useState } from "react";
import TerritoryTreemap from "./components/TerritoryTreemap";
import TerritoryView from "./components/TerritoryView";
import ProfileView from "./components/ProfileView";
import IntroOverlay from "./components/IntroOverlay";
import { initialPostsByTerritory } from "./data/posts";

export default function App() {
  const [currentTerritory, setCurrentTerritory] = useState(null);
  const [postsByTerritory, setPostsByTerritory] = useState(initialPostsByTerritory);
  const [currentScreen, setCurrentScreen] = useState("map");
  const [introOpen, setIntroOpen] = useState(true);
  const handleAddPost = (territoryName, newPost) => {
    setPostsByTerritory(prev => ({
      ...prev,
      [territoryName]: [
        {
          id: Date.now(),
          time: '방금 전',
          likes: 0,
          views: 0,
          ...newPost,
        },
        ...(prev[territoryName] || []),
      ],
    }));
  };
  if (currentScreen === "profile") {
    return (
      <>
        <IntroOverlay isOpen={introOpen} onClose={() => setIntroOpen(false)} />
        <ProfileView onBack={() => setCurrentScreen("map")} />
      </>
    );
  }

  if (currentTerritory) {
    return (
      <>
        <IntroOverlay isOpen={introOpen} onClose={() => setIntroOpen(false)} />
        <TerritoryView
          territory={currentTerritory}
          posts={postsByTerritory[currentTerritory.name] || []}
          onAddPost={handleAddPost}
          onBack={() => setCurrentTerritory(null)}
        />
      </>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#f7f6f2" }}>
      <IntroOverlay isOpen={introOpen} onClose={() => setIntroOpen(false)} />

      <div
        style={{
          position: "fixed",
          top: 14,
          right: 18,
          zIndex: 20,
          display: "flex",
          gap: 8,
        }}
      >
        <button
          onClick={() => {
            setCurrentTerritory(null);
            setCurrentScreen("map");
          }}
          style={{
            border: "none",
            background: currentScreen === "map" ? "#111" : "#f1efe9",
            color: currentScreen === "map" ? "#fff" : "#5d5851",
            padding: "10px 14px",
            borderRadius: 999,
            fontSize: 13,
            fontWeight: 700,
            cursor: "pointer",
            boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
          }}
        >
          지도
        </button>

        <button
          onClick={() => {
            setCurrentTerritory(null);
            setCurrentScreen("profile");
          }}
          style={{
            border: "none",
            background: currentScreen === "profile" ? "#111" : "#f1efe9",
            color: currentScreen === "profile" ? "#fff" : "#5d5851",
            padding: "10px 14px",
            borderRadius: 999,
            fontSize: 13,
            fontWeight: 700,
            cursor: "pointer",
            boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
          }}
        >
          프로필
        </button>

        <button
          onClick={() => setIntroOpen(true)}
          style={{
            border: "none",
            background: "#f1efe9",
            color: "#5d5851",
            padding: "10px 14px",
            borderRadius: 999,
            fontSize: 13,
            fontWeight: 700,
            cursor: "pointer",
            boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
          }}
        >
          소개
        </button>
      </div>

      <TerritoryTreemap onEnterTerritory={setCurrentTerritory} />
    </div>
  );
}