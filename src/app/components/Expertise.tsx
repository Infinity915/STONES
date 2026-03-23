import { useState } from "react";
import { Link } from "react-router";

const SERVICES = [
  {
    number: "01",
    title: "MARBLE & GRANITE FLOORING",
    detail:
      "Polished, flamed, and brushed finishes with precision book-matching and vein-matching. Our flooring solutions transform ordinary spaces into extraordinary experiences, combining technical precision with aesthetic excellence.",
    specs: ["Book-matched & Vein-matched Patterns", "Custom Borders & Medallions", "Polished, Honed & Brushed Finishes", "Large Format Slabs Up To 3200×1600mm"],
    image:
      "https://images.unsplash.com/photo-1651395268151-76ef9b6d5571?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJibGUlMjB0ZXh0dXJlJTIwY2xvc2UlMjB1cCUyMHZlaW5pbmclMjBhYnN0cmFjdHxlbnwxfHx8fDE3NzM4OTA1MDZ8MA&ixlib=rb-4.1.0&q=80&w=1920",
  },
  {
    number: "02",
    title: "PREMIUM CLADDING",
    detail:
      "High-end granite and marble wall cladding for interior and exterior architectural facades. Engineered for durability and designed for impact, our cladding systems redefine building aesthetics.",
    specs: ["Interior & Exterior Applications", "Ventilated Facade Systems", "Textured & 3D Finishes", "Weather-resistant Solutions"],
    image:
      "https://images.unsplash.com/photo-1582035100994-9ddfc34b1dae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwYmxhY2slMjBncmFuaXRlJTIwdGV4dHVyZSUyMGFic3RyYWN0JTIwc3VyZmFjZXxlbnwxfHx8fDE3NzM4OTA1MDl8MA&ixlib=rb-4.1.0&q=80&w=1920",
  },
  {
    number: "03",
    title: "CNC & WATERJET FABRICATION",
    detail:
      "Bespoke carving, intricate engraving, and custom marble inlay designs. Our advanced fabrication technologies enable limitless creative possibilities in stone, from intricate geometric patterns to sweeping organic forms.",
    specs: ["Precision CNC Cutting & Engraving", "Waterjet Pattern Cutting", "Custom Inlay & Marquetry", "3D Sculpting & Relief Work"],
    image:
      "https://images.unsplash.com/photo-1684259499227-e9844ab79747?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFuaXRlJTIwc3RvbmUlMjBpbmR1c3RyaWFsJTIwcHJvY2Vzc2luZyUyMHdvcmtzaG9wfGVufDF8fHx8MTc3Mzg5MDUwOHww&ixlib=rb-4.1.0&q=80&w=1920",
  },
  {
    number: "04",
    title: "ARCHITECTURAL DETAILS",
    detail:
      "Solid stone columns, custom countertops, luxurious fireplaces, and bespoke moldings. From structural elements to decorative accents, we craft architectural details that define the character of a space.",
    specs: ["Columns & Balustrades", "Kitchen & Bath Countertops", "Fireplace Surrounds", "Custom Moldings & Trim"],
    image:
      "https://images.unsplash.com/photo-1597420769013-25ceea27a4a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmFtYXRpYyUyMHdoaXRlJTIwbWFyYmxlJTIwc2xhYiUyMHN3ZWVwaW5nJTIwYXJjaGl0ZWN0dXJhbHxlbnwxfHx8fDE3NzM4OTA1MDB8MA&ixlib=rb-4.1.0&q=80&w=1920",
  },
];

const MATERIALS = [
  { name: "CALACATTA MARBLE", origin: "ITALY" },
  { name: "STATUARIO MARBLE", origin: "ITALY" },
  { name: "BOTTICINO MARBLE", origin: "ITALY" },
  { name: "MAKRANA MARBLE", origin: "RAJASTHAN, INDIA" },
  { name: "BLACK GALAXY GRANITE", origin: "ANDHRA PRADESH, INDIA" },
  { name: "ABSOLUTE BLACK GRANITE", origin: "RAJASTHAN, INDIA" },
  { name: "VIZAG BLUE GRANITE", origin: "ANDHRA PRADESH, INDIA" },
  { name: "MULTICOLOUR RED GRANITE", origin: "TAMIL NADU, INDIA" },
];

export function Expertise() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <div style={{ backgroundColor: "#fff", overflowX: "hidden" }}>
      {/* ── Opening — dark bg with typography ── */}
      <section
        style={{
          backgroundColor: "#111",
          padding: "180px 64px 120px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Subtle texture in background */}
        {hovered !== null && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: `url(${SERVICES[hovered].image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              opacity: 0.12,
              transition: "opacity 0.6s ease",
            }}
          />
        )}

        <div
          style={{
            maxWidth: "1600px",
            margin: "0 auto",
            position: "relative",
          }}
        >
          <p
            style={{
              fontSize: "8px",
              letterSpacing: "0.45em",
              color: "#444",
              marginBottom: "60px",
              fontWeight: 300,
            }}
          >
            OUR EXPERTISE
          </p>
          <h1
            style={{
              fontSize: "clamp(40px, 8vw, 110px)",
              fontWeight: 200,
              letterSpacing: "0.03em",
              color: "#fff",
              lineHeight: 1,
              margin: "0 0 80px",
            }}
          >
            WHAT
            <br />
            WE DO
          </h1>

          {/* ── Interactive Service List ── */}
          {SERVICES.map((svc, i) => (
            <div key={i}>
              <div
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => setExpanded(expanded === i ? null : i)}
                style={{
                  borderTop: "1px solid #1e1e1e",
                  padding: "40px 0",
                  display: "flex",
                  alignItems: "center",
                  gap: "40px",
                  cursor: "pointer",
                  position: "relative",
                }}
              >
                <span
                  style={{
                    fontSize: "9px",
                    letterSpacing: "0.3em",
                    color: hovered === i ? "#666" : "#2a2a2a",
                    fontWeight: 300,
                    minWidth: "28px",
                    transition: "color 0.3s ease",
                  }}
                >
                  {svc.number}
                </span>
                <p
                  style={{
                    flex: 1,
                    fontSize: "clamp(22px, 3.5vw, 54px)",
                    fontWeight: 200,
                    letterSpacing: "0.04em",
                    color: hovered === i ? "#fff" : "#555",
                    transition: "color 0.4s ease",
                    lineHeight: 1,
                  }}
                >
                  {svc.title}
                </p>
                <span
                  style={{
                    fontSize: "9px",
                    letterSpacing: "0.25em",
                    color: "#333",
                    fontWeight: 300,
                    transition: "color 0.3s ease",
                  }}
                >
                  {expanded === i ? "CLOSE" : "VIEW"}
                </span>
              </div>

              {/* Expanded detail panel */}
              <div
                style={{
                  overflow: "hidden",
                  maxHeight: expanded === i ? "400px" : "0",
                  transition: "max-height 0.6s ease",
                }}
              >
                <div
                  style={{
                    padding: "0 0 60px 68px",
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "80px",
                  }}
                >
                  <div>
                    <p
                      style={{
                        fontSize: "12px",
                        letterSpacing: "0.08em",
                        lineHeight: 2.2,
                        color: "#666",
                        fontWeight: 300,
                        marginBottom: "32px",
                      }}
                    >
                      {svc.detail}
                    </p>
                  </div>
                  <div>
                    <p
                      style={{
                        fontSize: "8px",
                        letterSpacing: "0.4em",
                        color: "#444",
                        marginBottom: "20px",
                        fontWeight: 300,
                      }}
                    >
                      KEY CAPABILITIES
                    </p>
                    {svc.specs.map((spec, si) => (
                      <div
                        key={si}
                        style={{
                          borderTop: "1px solid #1a1a1a",
                          padding: "12px 0",
                        }}
                      >
                        <p
                          style={{
                            fontSize: "10px",
                            letterSpacing: "0.2em",
                            color: "#777",
                            fontWeight: 300,
                          }}
                        >
                          {spec}
                        </p>
                      </div>
                    ))}
                    <div style={{ borderTop: "1px solid #1a1a1a" }} />
                  </div>
                </div>
              </div>
            </div>
          ))}
          <div style={{ borderTop: "1px solid #1e1e1e" }} />
        </div>
      </section>

      {/* ── Materials Collection — white section ── */}
      <section style={{ padding: "160px 64px", backgroundColor: "#fff" }}>
        <div style={{ maxWidth: "1600px", margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              marginBottom: "80px",
            }}
          >
            <p
              style={{
                fontSize: "8px",
                letterSpacing: "0.45em",
                color: "#bbb",
                fontWeight: 300,
              }}
            >
              MATERIALS WE WORK WITH
            </p>
            <p
              style={{
                fontSize: "9px",
                letterSpacing: "0.25em",
                color: "#aaa",
                fontWeight: 300,
              }}
            >
              50+ VARIETIES
            </p>
          </div>

          {MATERIALS.map((mat, i) => (
            <div
              key={i}
              style={{
                borderTop: "1px solid #f0f0f0",
                padding: "28px 0",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <p
                style={{
                  fontSize: "clamp(14px, 1.6vw, 24px)",
                  fontWeight: 300,
                  letterSpacing: "0.1em",
                  color: "#111",
                }}
              >
                {mat.name}
              </p>
              <p
                style={{
                  fontSize: "9px",
                  letterSpacing: "0.25em",
                  color: "#aaa",
                  fontWeight: 300,
                }}
              >
                {mat.origin}
              </p>
            </div>
          ))}
          <div style={{ borderTop: "1px solid #f0f0f0" }} />
        </div>
      </section>

      {/* ── Process Banner ── */}
      <section
        style={{
          backgroundColor: "#f8f8f8",
          padding: "120px 64px",
        }}
      >
        <div style={{ maxWidth: "1600px", margin: "0 auto" }}>
          <p
            style={{
              fontSize: "8px",
              letterSpacing: "0.45em",
              color: "#bbb",
              marginBottom: "80px",
              fontWeight: 300,
            }}
          >
            OUR PROCESS
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "0",
            }}
          >
            {[
              { step: "01", label: "CONSULTATION", desc: "Understanding your vision, material preferences, and project requirements." },
              { step: "02", label: "SELECTION", desc: "Guided curation of stone varieties at our Pune showroom or factory." },
              { step: "03", label: "FABRICATION", desc: "Precision cutting and finishing at our Abu Road facility." },
              { step: "04", label: "INSTALLATION", desc: "Expert on-site installation with white-glove quality control." },
            ].map((s, i) => (
              <div
                key={i}
                style={{
                  padding: "0 40px",
                  borderRight: i < 3 ? "1px solid #eee" : "none",
                }}
              >
                <p
                  style={{
                    fontSize: "9px",
                    letterSpacing: "0.3em",
                    color: "#ccc",
                    marginBottom: "24px",
                    fontWeight: 300,
                  }}
                >
                  {s.step}
                </p>
                <p
                  style={{
                    fontSize: "clamp(14px, 1.4vw, 20px)",
                    fontWeight: 300,
                    letterSpacing: "0.12em",
                    color: "#111",
                    marginBottom: "20px",
                  }}
                >
                  {s.label}
                </p>
                <p
                  style={{
                    fontSize: "11px",
                    letterSpacing: "0.08em",
                    lineHeight: 2,
                    color: "#999",
                    fontWeight: 300,
                  }}
                >
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section
        style={{
          padding: "120px 64px",
          backgroundColor: "#fff",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontSize: "8px",
            letterSpacing: "0.45em",
            color: "#ccc",
            marginBottom: "48px",
            fontWeight: 300,
          }}
        >
          BEGIN YOUR PROJECT
        </p>
        <p
          style={{
            fontSize: "clamp(24px, 3.5vw, 52px)",
            fontWeight: 200,
            letterSpacing: "0.03em",
            lineHeight: 1.3,
            color: "#111",
            marginBottom: "60px",
            maxWidth: "700px",
            margin: "0 auto 60px",
          }}
        >
          Every great space
          <br />
          begins with the right stone.
        </p>
        <Link
          to="/contact"
          style={{
            display: "inline-block",
            padding: "18px 56px",
            border: "1px solid #111",
            fontSize: "9px",
            letterSpacing: "0.3em",
            color: "#111",
            textDecoration: "none",
            fontWeight: 300,
            transition: "all 0.3s ease",
            backgroundColor: "transparent",
          }}
          className="hover:bg-black hover:!text-white"
        >
          GET IN TOUCH
        </Link>
      </section>
    </div>
  );
}
