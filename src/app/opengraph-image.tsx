import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "stretch",
          background:
            "radial-gradient(circle at top left, rgba(255,255,255,0.14), transparent 28%), radial-gradient(circle at top right, rgba(255,255,255,0.08), transparent 26%), linear-gradient(180deg, #0a0a0a 0%, #060606 100%)",
          color: "#f4f1eb",
          display: "flex",
          height: "100%",
          padding: "44px",
          width: "100%",
        }}
      >
        <div
          style={{
            border: "1px solid rgba(255,255,255,0.10)",
            borderRadius: 32,
            display: "flex",
            flex: 1,
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "44px",
            background:
              "linear-gradient(180deg, rgba(14,18,24,0.92) 0%, rgba(9,12,17,0.86) 100%)",
          }}
        >
          <div style={{ display: "flex", gap: 12 }}>
            {["OpenHarness study", "Agent loop", "Architecture explorer"].map((item) => (
              <div
                key={item}
                style={{
                  border: "1px solid rgba(255,255,255,0.10)",
                  borderRadius: 999,
                  color: "#b8b2a8",
                  display: "flex",
                  fontSize: 18,
                  letterSpacing: 1.6,
                  padding: "10px 16px",
                  textTransform: "uppercase",
                }}
              >
                {item}
              </div>
            ))}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 920 }}>
            <div
              style={{
                color: "#f1ede6",
                display: "flex",
                fontSize: 22,
                letterSpacing: 3.2,
                textTransform: "uppercase",
              }}
            >
              Open agent harness, mapped as a reading experience
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 82,
                fontWeight: 700,
                letterSpacing: -4,
                lineHeight: 0.95,
              }}
            >
              OpenHarness, unpacked for people building agent systems.
            </div>
            <div
              style={{
                color: "#b8b2a8",
                display: "flex",
                fontSize: 30,
                lineHeight: 1.45,
              }}
            >
              A study microsite inspired by ccunpacked.dev, reframing OpenHarness
              as a visual walkthrough of tools, permissions, memory, and
              coordination.
            </div>
          </div>

          <div style={{ display: "flex", gap: 16 }}>
            {[
              ["43+", "Tools"],
              ["54", "Commands"],
              ["114", "Passing Tests"],
            ].map(([value, label]) => (
              <div
                key={label}
                style={{
                  border: "1px solid rgba(255,255,255,0.10)",
                  borderRadius: 24,
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                  minWidth: 190,
                  padding: "18px 20px",
                  background: "rgba(255,255,255,0.03)",
                }}
              >
                <div style={{ display: "flex", fontSize: 38, fontWeight: 700, letterSpacing: -1.8 }}>
                  {value}
                </div>
                <div
                  style={{
                    color: "#b7af9f",
                    display: "flex",
                    fontSize: 18,
                    letterSpacing: 2,
                    textTransform: "uppercase",
                  }}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
