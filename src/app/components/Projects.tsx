import { useState, useEffect, useRef } from "react";

const PROJECTS = [
  {
    id: "della",
    name: "DELLA RESORT",
    location: "LONAVALA, MAHARASHTRA",
    material: "CALACATTA MARBLE",
    category: "HOSPITALITY",
    year: "2021",
    image:
      "https://images.unsplash.com/photo-1759177715489-74112089de1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMHJlc29ydCUyMGxvYmJ5JTIwbWFyYmxlJTIwZmxvb3IlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NzM4OTA1MDF8MA&ixlib=rb-4.1.0&q=80&w=1920",
    height: "110vh",
  },
  {
    id: "symphony",
    name: "SYMPHONY IT PARK",
    location: "NANDED CITY, PUNE",
    material: "BLACK GALAXY GRANITE",
    category: "COMMERCIAL",
    year: "2019",
    image:
      "https://images.unsplash.com/photo-1667384447354-0143807926d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjb21tZXJjaWFsJTIwYnVpbGRpbmclMjBsb2JieSUyMGdyYW5pdGUlMjBzdG9uZXxlbnwxfHx8fDE3NzM4OTA1MDJ8MA&ixlib=rb-4.1.0&q=80&w=1920",
    height: "90vh",
  },
  {
    id: "kothrud",
    name: "KOTHRUD CENTRAL MALL",
    location: "PUNE, MAHARASHTRA",
    material: "BOTTICINO MARBLE · GRANITE",
    category: "RETAIL",
    year: "2020",
    image:
      "https://images.unsplash.com/photo-1725471306346-28713a3b67e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzaG9wcGluZyUyMG1hbGwlMjByZXRhaWwlMjBhcmNoaXRlY3R1cmUlMjBpbnRlcmlvciUyMHN0b25lfGVufDF8fHx8MTc3Mzg5MDUwNnww&ixlib=rb-4.1.0&q=80&w=1920",
    height: "120vh",
  },
  {
    id: "palaces",
    name: "PRIVATE PALACES & VILLAS",
    location: "VARIOUS, INDIA",
    material: "STATUARIO MARBLE",
    category: "BESPOKE RESIDENTIAL",
    year: "ONGOING",
    image:
      "https://images.unsplash.com/photo-1721472803210-4db975c0ecf6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB2aWxsYSUyMHByaXZhdGUlMjBtYW5zaW9uJTIwbWFyYmxlJTIwaW50ZXJpb3IlMjBncmFuZHxlbnwxfHx8fDE3NzM4OTA1MDZ8MA&ixlib=rb-4.1.0&q=80&w=1920",
    height: "100vh",
  },
];

export function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sectionRefs.current.forEach((ref, i) => {
      if (!ref) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveIndex(i);
            }
          });
        },
        { threshold: 0.4 }
      );
      observer.observe(ref);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const active = PROJECTS[activeIndex];

  return (
    <div style={{ backgroundColor: "#111", overflowX: "hidden" }}>
      {/* ── Page Title ── */}
      <section
        style={{
          padding: "180px 64px 80px",
          backgroundColor: "#111",
        }}
      >
        <div
          style={{
            maxWidth: "1600px",
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
          }}
        >
          <div>
            <p
              style={{
                fontSize: "8px",
                letterSpacing: "0.45em",
                color: "#444",
                marginBottom: "32px",
                fontWeight: 300,
              }}
            >
              PORTFOLIO
            </p>
            <h1
              style={{
                fontSize: "clamp(40px, 8vw, 110px)",
                fontWeight: 200,
                letterSpacing: "0.03em",
                color: "#fff",
                lineHeight: 1,
                margin: 0,
              }}
            >
              SELECTED
              <br />
              WORKS
            </h1>
          </div>
          <p
            style={{
              fontSize: "10px",
              letterSpacing: "0.2em",
              color: "#444",
              fontWeight: 300,
              textAlign: "right",
            }}
          >
            {PROJECTS.length} PROJECTS<br />
            SCROLL TO EXPLORE
          </p>
        </div>
      </section>

      {/* ── Infinite Scroll Gallery ── */}
      <div style={{ position: "relative" }}>
        {/* Sticky metadata — pinned to bottom-left */}
        <div
          style={{
            position: "fixed",
            bottom: "48px",
            left: "64px",
            zIndex: 20,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(0,0,0,0.7)",
              backdropFilter: "blur(12px)",
              padding: "20px 28px",
              borderLeft: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <p
              style={{
                fontSize: "8px",
                letterSpacing: "0.45em",
                color: "#555",
                marginBottom: "8px",
                fontWeight: 300,
                transition: "opacity 0.4s ease",
              }}
            >
              {active.category} — {active.year}
            </p>
            <p
              style={{
                fontSize: "clamp(12px, 1.2vw, 18px)",
                letterSpacing: "0.12em",
                color: "#fff",
                fontWeight: 300,
                marginBottom: "4px",
                transition: "all 0.4s ease",
              }}
            >
              {active.name}
            </p>
            <p
              style={{
                fontSize: "9px",
                letterSpacing: "0.2em",
                color: "#666",
                fontWeight: 300,
                transition: "opacity 0.4s ease",
              }}
            >
              {active.location}
            </p>
            <p
              style={{
                fontSize: "8px",
                letterSpacing: "0.25em",
                color: "#444",
                marginTop: "10px",
                fontWeight: 300,
                fontStyle: "italic",
              }}
            >
              {active.material}
            </p>
          </div>
        </div>

        {/* Project sections */}
        {PROJECTS.map((project, i) => (
          <div
            key={project.id}
            ref={(el) => {
              sectionRefs.current[i] = el;
            }}
            style={{
              position: "relative",
              height: project.height,
              overflow: "hidden",
            }}
          >
            <img
              src={project.image}
              alt={project.name}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
            {/* Gradient overlay */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to bottom, transparent 60%, rgba(0,0,0,0.35) 100%)",
              }}
            />

            {/* Project number */}
            <div
              style={{
                position: "absolute",
                top: "48px",
                right: "64px",
              }}
            >
              <p
                style={{
                  fontSize: "clamp(60px, 8vw, 120px)",
                  fontWeight: 200,
                  letterSpacing: "0.02em",
                  color: "rgba(255,255,255,0.08)",
                  lineHeight: 1,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* ── Stats band ── */}
      <section
        style={{
          backgroundColor: "#111",
          borderTop: "1px solid #1e1e1e",
          padding: "100px 64px",
        }}
      >
        <div
          style={{
            maxWidth: "1600px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "0",
          }}
        >
          {[
            { num: "250+", label: "PROJECTS" },
            { num: "25", label: "YEARS" },
            { num: "50+", label: "MATERIALS" },
            { num: "100%", label: "SATISFACTION" },
          ].map((s, i) => (
            <div
              key={i}
              style={{
                padding: "0 40px",
                borderRight: i < 3 ? "1px solid #1e1e1e" : "none",
                textAlign: "center",
              }}
            >
              <p
                style={{
                  fontSize: "clamp(28px, 4vw, 60px)",
                  fontWeight: 200,
                  letterSpacing: "0.02em",
                  color: "#fff",
                  lineHeight: 1,
                  marginBottom: "12px",
                }}
              >
                {s.num}
              </p>
              <p
                style={{
                  fontSize: "8px",
                  letterSpacing: "0.35em",
                  color: "#444",
                  fontWeight: 300,
                }}
              >
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Sectors ── */}
      <section
        style={{
          padding: "0 64px 160px",
          backgroundColor: "#111",
        }}
      >
        <div style={{ maxWidth: "1600px", margin: "0 auto" }}>
          <p
            style={{
              fontSize: "8px",
              letterSpacing: "0.45em",
              color: "#444",
              marginBottom: "60px",
              fontWeight: 300,
            }}
          >
            SECTORS WE SERVE
          </p>
          {[
            "COMMERCIAL COMPLEXES",
            "LUXURY HOSPITALITY",
            "HIGH-END RESIDENTIAL",
            "RETAIL SPACES",
            "CORPORATE OFFICES",
            "HERITAGE RESTORATION",
          ].map((sector, i) => (
            <div
              key={i}
              style={{
                borderTop: "1px solid #1e1e1e",
                padding: "28px 0",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <p
                style={{
                  fontSize: "clamp(14px, 2vw, 28px)",
                  fontWeight: 200,
                  letterSpacing: "0.08em",
                  color: "#555",
                  transition: "color 0.3s ease",
                }}
                className="hover:!text-white cursor-default"
              >
                {sector}
              </p>
              <span
                style={{
                  fontSize: "8px",
                  letterSpacing: "0.3em",
                  color: "#333",
                  fontWeight: 300,
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
          ))}
          <div style={{ borderTop: "1px solid #1e1e1e" }} />
        </div>
      </section>
    </div>
  );
}
