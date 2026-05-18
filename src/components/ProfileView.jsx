import ProfileTerritoryMap from "./ProfileTerritoryMap";
import { profileData } from "../data/profile";

const MOOD_COLORS = {
  활기: "#e8524a",
  설렘: "#e07b3a",
  잔잔: "#c8c8be",
  지적: "#8b7fc4",
  감각적: "#d4687a",
  열정: "#c45a2a",
  고요: "#5a7a9a",
};

export default function ProfileView({ onBack }) {
  const { user, territories } = profileData;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f7f6f2",
        color: "#111",
        fontFamily: "'Pretendard', 'Apple SD Gothic Neo', sans-serif",
      }}
    >
      <div
        style={{
          height: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 24px",
          background: "#fff",
          borderBottom: "1px solid #ece8e1",
          position: "sticky",
          top: 0,
          zIndex: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <button
            onClick={onBack}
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
            ← 지도로
          </button>

          <div
            style={{
              fontSize: 18,
              fontWeight: 900,
              letterSpacing: "-0.02em",
            }}
          >
            개인 영토 프로필
          </div>
        </div>
      </div>

      <div
        style={{
          maxWidth: 980,
          margin: "0 auto",
          padding: "24px 20px 64px",
        }}
      >
        <div
          style={{
            background: "#fff",
            border: "1px solid #ece8e1",
            borderRadius: 24,
            padding: 24,
            marginBottom: 18,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
            flexWrap: "wrap",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 76,
                height: 76,
                borderRadius: "50%",
                background: "#111",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 24,
                fontWeight: 800,
                letterSpacing: "-0.02em",
              }}
            >
              {user.avatarText}
            </div>

            <div>
              <div
                style={{
                  fontSize: 28,
                  fontWeight: 900,
                  letterSpacing: "-0.04em",
                  marginBottom: 6,
                }}
              >
                {user.nickname}
              </div>

              <div
                style={{
                  fontSize: 14,
                  color: "#5d5851",
                  marginBottom: 8,
                }}
              >
                {user.bio}
              </div>

              <div
                style={{
                  display: "flex",
                  gap: 10,
                  flexWrap: "wrap",
                }}
              >
                <span
                  style={{
                    background: "#f4f1eb",
                    color: "#5d5851",
                    padding: "6px 10px",
                    borderRadius: 999,
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  가입 {user.joinedAt}
                </span>

                <span
                  style={{
                    background: "#f4f1eb",
                    color: "#5d5851",
                    padding: "6px 10px",
                    borderRadius: 999,
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  영토 {user.territoryCount}
                </span>

                <span
                  style={{
                    background: "#f4f1eb",
                    color: "#5d5851",
                    padding: "6px 10px",
                    borderRadius: 999,
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  글 {user.totalPosts}
                </span>
              </div>
            </div>
          </div>

          <div
            style={{
              minWidth: 180,
              background: "#faf8f4",
              border: "1px dashed #ddd4ca",
              borderRadius: 20,
              padding: 18,
            }}
          >
            <div
              style={{
                fontSize: 12,
                color: "#8a857d",
                fontWeight: 700,
                marginBottom: 6,
              }}
            >
              종합 신뢰도
            </div>

            <div
              style={{
                fontSize: 36,
                fontWeight: 900,
                letterSpacing: "-0.05em",
                color: "#111",
                lineHeight: 1,
                marginBottom: 8,
              }}
            >
              {user.trustScore}
            </div>

            <div
              style={{
                height: 8,
                background: "#ece8e1",
                borderRadius: 999,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${user.trustScore}%`,
                  height: "100%",
                  background: "#111",
                  borderRadius: 999,
                }}
              />
            </div>
          </div>
        </div>

        <div style={{ marginBottom: 18 }}>
          <ProfileTerritoryMap territories={territories} />
        </div>

        <div
          style={{
            background: "#fff",
            border: "1px solid #ece8e1",
            borderRadius: 24,
            padding: 20,
          }}
        >
          <div
            style={{
              fontSize: 16,
              fontWeight: 800,
              marginBottom: 14,
            }}
          >
            대표 영토
          </div>

          <div style={{ display: "grid", gap: 12 }}>
            {territories.map((item) => {
              const accent = MOOD_COLORS[item.mood] || "#999";

              return (
                <div
                  key={item.name}
                  style={{
                    border: "1px solid #ece8e1",
                    borderRadius: 18,
                    padding: 16,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 16,
                    flexWrap: "wrap",
                  }}
                >
                  <div style={{ minWidth: 220, flex: 1 }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        marginBottom: 8,
                      }}
                    >
                      <span
                        style={{
                          width: 10,
                          height: 10,
                          borderRadius: 999,
                          background: accent,
                          display: "inline-block",
                        }}
                      />

                      <span
                        style={{
                          fontSize: 18,
                          fontWeight: 800,
                          letterSpacing: "-0.03em",
                        }}
                      >
                        {item.name}
                      </span>
                    </div>

                    <div
                      style={{
                        fontSize: 13,
                        color: "#8a857d",
                      }}
                    >
                      대표 글: {item.headline}
                    </div>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      flexWrap: "wrap",
                    }}
                  >
                    <span
                      style={{
                        background: `${accent}18`,
                        color: accent,
                        padding: "7px 10px",
                        borderRadius: 999,
                        fontSize: 12,
                        fontWeight: 700,
                      }}
                    >
                      점유도 {item.score}
                    </span>

                    <span
                      style={{
                        background: "#f4f1eb",
                        color: "#5d5851",
                        padding: "7px 10px",
                        borderRadius: 999,
                        fontSize: 12,
                        fontWeight: 700,
                      }}
                    >
                      신뢰도 {item.trust}
                    </span>

                    <span
                      style={{
                        background: "#f4f1eb",
                        color: "#5d5851",
                        padding: "7px 10px",
                        borderRadius: 999,
                        fontSize: 12,
                        fontWeight: 700,
                      }}
                    >
                      글 {item.posts}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}