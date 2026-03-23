import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1597420769013-25ceea27a4a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmFtYXRpYyUyMHdoaXRlJTIwbWFyYmxlJTIwc2xhYiUyMHN3ZWVwaW5nJTIwYXJjaGl0ZWN0dXJhbHxlbnwxfHx8fDE3NzM4OTA1MDB8MA&ixlib=rb-4.1.0&q=80&w=1920";

const STAIRCASE_IMAGE =
  "https://images.unsplash.com/photo-1764140161730-f69f2db93b1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtYXJibGUlMjBzdGFpcmNhc2UlMjBpbnRlcmlvciUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NzM4OTA1MDF8MA&ixlib=rb-4.1.0&q=80&w=1920";

const MARBLE_TEXTURE =
  "https://images.unsplash.com/photo-1651395268151-76ef9b6d5571?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJibGUlMjB0ZXh0dXJlJTIwY2xvc2UlMjB1cCUyMHZlaW5pbmclMjBhYnN0cmFjdHxlbnwxfHx8fDE3NzM4OTA1MDZ8MA&ixlib=rb-4.1.0&q=80&w=1920";

export function Home() {
  const [scrollY, setScrollY] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const heroParallax = scrollY * 0.4;

  return (
    <div style={{ backgroundColor: "#fff", overflowX: "hidden" }}>
      {/* ── Hero ── */}
      <section
        ref={heroRef}
        style={{
          position: "relative",
          height: "100vh",
          overflow: "hidden",
          backgroundColor: "#111",
        }}
      >
        {/* Parallax image */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `translateY(${heroParallax}px)`,
            willChange: "transform",
          }}
        >
          <img
            src={HERO_IMAGE}
            alt="Premium Marble"
            style={{
              width: "100%",
              height: "110%",
              objectFit: "cover",
              objectPosition: "center",
              display: "block",
            }}
          />
        </div>

        {/* Dark overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.05) 40%, rgba(0,0,0,0.45) 100%)",
          }}
        />

        {/* Top-right — established */}
        <div
          style={{
            position: "absolute",
            top: "36px",
            right: "64px",
            textAlign: "right",
          }}
        >
          <p
            style={{
              fontSize: "8px",
              letterSpacing: "0.4em",
              color: "rgba(255,255,255,0.5)",
              fontWeight: 300,
            }}
          >
            ESTABLISHED 1999
          </p>
        </div>

        {/* Bottom-left — hero text */}
        <div
          style={{
            position: "absolute",
            bottom: "64px",
            left: "64px",
            right: "64px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
          }}
        >
          <div>
            <h1
              style={{
                fontSize: "clamp(40px, 8vw, 120px)",
                fontWeight: 200,
                letterSpacing: "0.04em",
                color: "#fff",
                lineHeight: 1,
                margin: 0,
              }}
            >
              STONE
              <br />
              AS ART
            </h1>
            <p
              style={{
                fontSize: "11px",
                letterSpacing: "0.25em",
                color: "rgba(255,255,255,0.55)",
                fontWeight: 300,
                marginTop: "24px",
              }}
            >
              INDIA'S PREMIER GRANITE & MARBLE
            </p>
          </div>

          {/* Bottom right: scroll indicator */}
          <div style={{ textAlign: "right" }}>
            <p
              style={{
                fontSize: "8px",
                letterSpacing: "0.4em",
                color: "rgba(255,255,255,0.4)",
                fontWeight: 300,
                writingMode: "vertical-rl",
                transform: "rotate(180deg)",
              }}
            >
              SCROLL TO EXPLORE
            </p>
          </div>
        </div>
      </section>

      {/* ── The Legacy — Typography Focus ── */}
      <section
        style={{
          padding: "160px 64px",
          backgroundColor: "#fff",
        }}
      >
        <div style={{ maxWidth: "1600px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0" }}>
            {/* Left — text at 40% width */}
            <div>
              <p
                style={{
                  fontSize: "8px",
                  letterSpacing: "0.45em",
                  color: "#aaa",
                  marginBottom: "48px",
                  fontWeight: 300,
                }}
              >
                THE LEGACY
              </p>
              <p
                style={{
                  fontSize: "clamp(28px, 3.5vw, 52px)",
                  fontWeight: 200,
                  letterSpacing: "0.02em",
                  lineHeight: 1.25,
                  color: "#111",
                  marginBottom: "48px",
                }}
              >
                25 years of stone.
                <br />
                One unbroken
                <br />
                commitment.
              </p>
              <p
                style={{
                  fontSize: "12px",
                  letterSpacing: "0.08em",
                  lineHeight: 2.2,
                  color: "#777",
                  fontWeight: 300,
                  maxWidth: "420px",
                  marginBottom: "48px",
                }}
              >
                Founded by Mr. D.P. Agrawal, Guru Krupa Granimarmo has grown
                from a modest enterprise into an unbreakable pillar of India's
                granite and marble industry — a trusted partner to visionary
                architects, builders, and designers.
              </p>
              <Link
                to="/story"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "16px",
                  fontSize: "9px",
                  letterSpacing: "0.3em",
                  color: "#111",
                  textDecoration: "none",
                  fontWeight: 300,
                  borderBottom: "1px solid #111",
                  paddingBottom: "4px",
                  transition: "opacity 0.3s ease",
                }}
                className="hover:opacity-40"
              >
                READ THE STORY
              </Link>
            </div>
            {/* Right — pure negative space */}
            <div />
          </div>
        </div>
      </section>

      {/* ── Full-width divider image ── */}
      <section style={{ overflow: "hidden" }}>
        <img
          src={STAIRCASE_IMAGE}
          alt="Luxury Marble Staircase"
          style={{
            width: "100%",
            height: "70vh",
            objectFit: "cover",
            objectPosition: "center 30%",
            display: "block",
          }}
        />
      </section>

      {/* ── Services — Interactive Typography List ── */}
      <ServicesList />

      {/* ── Selected Works Preview ── */}
      <section style={{ padding: "120px 64px", backgroundColor: "#fff" }}>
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
                color: "#aaa",
                fontWeight: 300,
              }}
            >
              SELECTED WORKS
            </p>
            <Link
              to="/projects"
              style={{
                fontSize: "9px",
                letterSpacing: "0.25em",
                color: "#111",
                textDecoration: "none",
                fontWeight: 300,
                borderBottom: "1px solid #111",
                paddingBottom: "3px",
                transition: "opacity 0.3s ease",
              }}
              className="hover:opacity-40"
            >
              VIEW ALL PROJECTS
            </Link>
          </div>

          {/* Asymmetric two-column layout */}
          <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: "2px" }}>
            <div>
              <img
                src="https://images.unsplash.com/photo-1759177715489-74112089de1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMHJlc29ydCUyMGxvYmJ5JTIwbWFyYmxlJTIwZmxvb3IlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NzM4OTA1MDF8MA&ixlib=rb-4.1.0&q=80&w=1920"
                alt="Della Resort"
                style={{
                  width: "100%",
                  height: "600px",
                  objectFit: "cover",
                  display: "block",
                }}
              />
              <div style={{ marginTop: "20px" }}>
                <p
                  style={{
                    fontSize: "8px",
                    letterSpacing: "0.35em",
                    color: "#bbb",
                    fontWeight: 300,
                  }}
                >
                  DELLA RESORT | LONAVALA | HOSPITALITY
                </p>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
              <img
                src="https://images.unsplash.com/photo-1667384447354-0143807926d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjb21tZXJjaWFsJTIwYnVpbGRpbmclMjBsb2JieSUyMGdyYW5pdGUlMjBzdG9uZXxlbnwxfHx8fDE3NzM4OTA1MDJ8MA&ixlib=rb-4.1.0&q=80&w=1920"
                alt="Symphony IT Park"
                style={{
                  width: "100%",
                  height: "296px",
                  objectFit: "cover",
                  display: "block",
                }}
              />
              <img
                src="https://images.unsplash.com/photo-1721472803210-4db975c0ecf6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB2aWxsYSUyMHByaXZhdGUlMjBtYW5zaW9uJTIwbWFyYmxlJTIwaW50ZXJpb3IlMjBncmFuZHxlbnwxfHx8fDE3NzM4OTA1MDZ8MA&ixlib=rb-4.1.0&q=80&w=1920"
                alt="Private Palace"
                style={{
                  width: "100%",
                  height: "296px",
                  objectFit: "cover",
                  display: "block",
                }}
              />
              <div style={{ marginTop: "20px" }}>
                <p
                  style={{
                    fontSize: "8px",
                    letterSpacing: "0.35em",
                    color: "#bbb",
                    fontWeight: 300,
                  }}
                >
                  SYMPHONY IT PARK | NANDED CITY | COMMERCIAL
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats Row ── */}
      <section
        style={{
          borderTop: "1px solid #f0f0f0",
          borderBottom: "1px solid #f0f0f0",
          padding: "80px 64px",
          backgroundColor: "#fff",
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
            { num: "250+", label: "PROJECTS COMPLETED" },
            { num: "25", label: "YEARS ESTABLISHED" },
            { num: "50+", label: "STONE VARIETIES" },
            { num: "2", label: "FACILITIES" },
          ].map((stat, i) => (
            <div
              key={i}
              style={{
                padding: "0 40px",
                borderRight: i < 3 ? "1px solid #f0f0f0" : "none",
                textAlign: "center",
              }}
            >
              <p
                style={{
                  fontSize: "clamp(32px, 4vw, 60px)",
                  fontWeight: 200,
                  letterSpacing: "0.02em",
                  color: "#111",
                  lineHeight: 1,
                  marginBottom: "12px",
                }}
              >
                {stat.num}
              </p>
              <p
                style={{
                  fontSize: "8px",
                  letterSpacing: "0.35em",
                  color: "#aaa",
                  fontWeight: 300,
                }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Full-width texture closer ── */}
      <section style={{ position: "relative", overflow: "hidden" }}>
        <img
          src={MARBLE_TEXTURE}
          alt="Marble Texture"
          style={{
            width: "100%",
            height: "50vh",
            objectFit: "cover",
            display: "block",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "48px",
            right: "64px",
            textAlign: "right",
          }}
        >
          <Link
            to="/contact"
            style={{
              display: "inline-block",
              padding: "16px 40px",
              border: "1px solid rgba(255,255,255,0.4)",
              fontSize: "9px",
              letterSpacing: "0.3em",
              color: "#fff",
              textDecoration: "none",
              fontWeight: 300,
              backdropFilter: "blur(4px)",
              backgroundColor: "rgba(0,0,0,0.2)",
              transition: "all 0.3s ease",
            }}
            className="hover:bg-white hover:!text-black"
          >
            INQUIRE NOW
          </Link>
        </div>
      </section>
    </div>
  );
}

/* ── Services Interactive List ── */
const SERVICES = [
  {
    number: "01",
    label: "MARBLE & GRANITE FLOORING",
    sub: "Book-matched · Polished · Honed · Large Format",
    image:
      "https://images.unsplash.com/photo-1651395268151-76ef9b6d5571?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJibGUlMjB0ZXh0dXJlJTIwY2xvc2UlMjB1cCUyMHZlaW5pbmclMjBhYnN0cmFjdHxlbnwxfHx8fDE3NzM4OTA1MDZ8MA&ixlib=rb-4.1.0&q=80&w=1920",
  },
  {
    number: "02",
    label: "PREMIUM CLADDING",
    sub: "Interior & Exterior · Ventilated Facades · 3D Finish",
    image:
      "https://images.unsplash.com/photo-1582035100994-9ddfc34b1dae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwYmxhY2slMjBncmFuaXRlJTIwdGV4dHVyZSUyMGFic3RyYWN0JTIwc3VyZmFjZXxlbnwxfHx8fDE3NzM4OTA1MDl8MA&ixlib=rb-4.1.0&q=80&w=1920",
  },
  {
    number: "03",
    label: "CNC & WATERJET FABRICATION",
    sub: "Precision Cutting · Custom Inlay · 3D Sculpting",
    image:
      "https://images.unsplash.com/photo-1684259499227-e9844ab79747?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFuaXRlJTIwc3RvbmUlMjBpbmR1c3RyaWFsJTIwcHJvY2Vzc2luZyUyMHdvcmtzaG9wfGVufDF8fHx8MTc3Mzg5MDUwOHww&ixlib=rb-4.1.0&q=80&w=1920",
  },
  {
    number: "04",
    label: "ARCHITECTURAL DETAILS",
    sub: "Columns · Countertops · Fireplaces · Bespoke Moldings",
    image:
      "https://images.unsplash.com/photo-1597420769013-25ceea27a4a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmFtYXRpYyUyMHdoaXRlJTIwbWFyYmxlJTIwc2xhYiUyMHN3ZWVwaW5nJTIwYXJjaGl0ZWN0dXJhbHxlbnwxfHx8fDE3NzM4OTA1MDB8MA&ixlib=rb-4.1.0&q=80&w=1920",
  },
];

function ServicesList() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section
      style={{
        position: "relative",
        padding: "120px 0",
        overflow: "hidden",
        backgroundColor: "#111",
        minHeight: "600px",
      }}
    >
      {/* Background image reveal */}
      {SERVICES.map((svc, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${svc.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: hovered === i ? 0.18 : 0,
            transition: "opacity 0.6s ease",
          }}
        />
      ))}

      <div
        style={{
          position: "relative",
          maxWidth: "1600px",
          margin: "0 auto",
          padding: "0 64px",
        }}
      >
        {/* Section label */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "72px",
          }}
        >
          <p
            style={{
              fontSize: "8px",
              letterSpacing: "0.45em",
              color: "#444",
              fontWeight: 300,
            }}
          >
            OUR EXPERTISE
          </p>
          <Link
            to="/expertise"
            style={{
              fontSize: "9px",
              letterSpacing: "0.25em",
              color: "#555",
              textDecoration: "none",
              fontWeight: 300,
              borderBottom: "1px solid #444",
              paddingBottom: "3px",
              transition: "color 0.3s ease",
            }}
            className="hover:!text-white"
          >
            ALL CAPABILITIES
          </Link>
        </div>

        {/* Interactive list */}
        {SERVICES.map((svc, i) => (
          <div
            key={i}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            style={{
              borderTop: "1px solid #222",
              padding: "36px 0",
              display: "flex",
              alignItems: "baseline",
              gap: "40px",
              cursor: "default",
              transition: "all 0.3s ease",
            }}
            className={`group ${i === SERVICES.length - 1 ? "border-b border-[#222]" : ""}`}
          >
            <span
              style={{
                fontSize: "9px",
                letterSpacing: "0.3em",
                color: hovered === i ? "#666" : "#333",
                fontWeight: 300,
                minWidth: "28px",
                transition: "color 0.3s ease",
              }}
            >
              {svc.number}
            </span>
            <div style={{ flex: 1 }}>
              <p
                style={{
                  fontSize: "clamp(20px, 3vw, 42px)",
                  fontWeight: 200,
                  letterSpacing: "0.05em",
                  color: hovered === i ? "#fff" : "#666",
                  transition: "color 0.4s ease",
                  lineHeight: 1.1,
                }}
              >
                {svc.label}
              </p>
            </div>
            <p
              style={{
                fontSize: "9px",
                letterSpacing: "0.2em",
                color: hovered === i ? "#888" : "#333",
                fontWeight: 300,
                transition: "color 0.3s ease",
                textAlign: "right",
                maxWidth: "300px",
                lineHeight: 1.8,
              }}
            >
              {svc.sub}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
