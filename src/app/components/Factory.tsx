import { Link } from "react-router";

const FACTORY_IMAGE =
  "https://images.unsplash.com/photo-1684259499227-e9844ab79747?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFuaXRlJTIwc3RvbmUlMjBpbmR1c3RyaWFsJTIwcHJvY2Vzc2luZyUyMHdvcmtzaG9wfGVufDF8fHx8MTc3Mzg5MDUwOHww&ixlib=rb-4.1.0&q=80&w=1920";

const SHOWROOM_IMAGE =
  "https://images.unsplash.com/photo-1758448721205-8465cebc26af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVtaXVtJTIwc3RvbmUlMjBzaG93cm9vbSUyMGRpc3BsYXklMjBpbnRlcmlvciUyMGRlc2lnbnxlbnwxfHx8fDE3NzM4OTA1MDl8MA&ixlib=rb-4.1.0&q=80&w=1920";

export function Factory() {
  return (
    <div style={{ backgroundColor: "#fff", overflowX: "hidden" }}>
      {/* ── Hero ── */}
      <section
        style={{
          height: "100vh",
          position: "relative",
          overflow: "hidden",
          backgroundColor: "#111",
        }}
      >
        <img
          src={FACTORY_IMAGE}
          alt="Abu Road Factory"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            display: "block",
            opacity: 0.5,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.6) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "80px",
            left: "64px",
            right: "64px",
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
                  color: "rgba(255,255,255,0.4)",
                  marginBottom: "32px",
                  fontWeight: 300,
                }}
              >
                INFRASTRUCTURE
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
                OUR
                <br />
                FACILITIES
              </h1>
            </div>
            <div style={{ textAlign: "right" }}>
              <p
                style={{
                  fontSize: "9px",
                  letterSpacing: "0.25em",
                  color: "rgba(255,255,255,0.4)",
                  fontWeight: 300,
                  lineHeight: 1.8,
                }}
              >
                ABU ROAD, RAJASTHAN
                <br />
                AMBEGAON, PUNE
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Factory Detail ── */}
      <section style={{ padding: "160px 64px", backgroundColor: "#fff" }}>
        <div style={{ maxWidth: "1600px", margin: "0 auto" }}>
          {/* Section label */}
          <p
            style={{
              fontSize: "8px",
              letterSpacing: "0.45em",
              color: "#bbb",
              marginBottom: "80px",
              fontWeight: 300,
            }}
          >
            01 — THE FACTORY
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.2fr 1fr",
              gap: "80px",
              alignItems: "start",
            }}
          >
            {/* Large image */}
            <div>
              <img
                src={FACTORY_IMAGE}
                alt="Abu Road Facility"
                style={{
                  width: "100%",
                  height: "600px",
                  objectFit: "cover",
                  display: "block",
                }}
              />
              <p
                style={{
                  fontSize: "8px",
                  letterSpacing: "0.35em",
                  color: "#ccc",
                  marginTop: "16px",
                  fontWeight: 300,
                }}
              >
                ABU ROAD FACILITY | RAJASTHAN, INDIA
              </p>
            </div>

            {/* Info */}
            <div style={{ paddingTop: "40px" }}>
              <p
                style={{
                  fontSize: "clamp(24px, 2.5vw, 40px)",
                  fontWeight: 200,
                  letterSpacing: "0.03em",
                  lineHeight: 1.3,
                  color: "#111",
                  marginBottom: "48px",
                }}
              >
                Heart of India's
                <br />
                stone industry.
              </p>
              <p
                style={{
                  fontSize: "12px",
                  letterSpacing: "0.08em",
                  lineHeight: 2.4,
                  color: "#888",
                  fontWeight: 300,
                  marginBottom: "48px",
                }}
              >
                Positioned in Abu Road — the stone capital of India — our
                state-of-the-art facility uses cutting-edge CNC and Waterjet
                technology to process premium granite and marble blocks into
                exquisite architectural elements.
              </p>
              <p
                style={{
                  fontSize: "12px",
                  letterSpacing: "0.08em",
                  lineHeight: 2.4,
                  color: "#888",
                  fontWeight: 300,
                  marginBottom: "60px",
                }}
              >
                Nestled in the Aravalli ranges of Rajasthan, this location
                provides unparalleled access to some of the finest granite and
                marble quarries in the world.
              </p>

              {/* Feature list */}
              {[
                {
                  label: "ADVANCED MACHINERY",
                  body: "State-of-the-art CNC machines and waterjet cutters capable of executing the most intricate designs with micron-level precision.",
                },
                {
                  label: "QUALITY CONTROL",
                  body: "Every slab undergoes rigorous inspection for color consistency, structural integrity, and finish quality.",
                },
                {
                  label: "PRODUCTION CAPACITY",
                  body: "Large-scale processing capabilities allowing us to handle projects of any magnitude without compromising timelines.",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  style={{
                    borderTop: "1px solid #f0f0f0",
                    padding: "24px 0",
                  }}
                >
                  <p
                    style={{
                      fontSize: "9px",
                      letterSpacing: "0.3em",
                      color: "#111",
                      marginBottom: "10px",
                      fontWeight: 300,
                    }}
                  >
                    {item.label}
                  </p>
                  <p
                    style={{
                      fontSize: "11px",
                      letterSpacing: "0.08em",
                      lineHeight: 2,
                      color: "#aaa",
                      fontWeight: 300,
                    }}
                  >
                    {item.body}
                  </p>
                </div>
              ))}
              <div style={{ borderTop: "1px solid #f0f0f0" }} />
            </div>
          </div>
        </div>
      </section>

      {/* ── Technology Strip ── */}
      <section
        style={{
          backgroundColor: "#111",
          padding: "100px 64px",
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
            TECHNOLOGY & EQUIPMENT
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "0",
            }}
          >
            {[
              { name: "CNC MACHINES", desc: "Computer-controlled precision cutting and engraving for complex patterns." },
              { name: "WATERJET CUTTING", desc: "Ultra-high-pressure water for intricate cuts without thermal stress." },
              { name: "GANG SAWS", desc: "Industrial-scale block cutting for efficient slab production." },
              { name: "POLISHING LINES", desc: "Automated systems delivering mirror-finish quality across large surfaces." },
              { name: "EDGE PROFILING", desc: "Custom edge treatments: ogee, beveled, and bullnose profiles." },
              { name: "BRIDGE SAWS", desc: "Precision slab cutting for dimension control and material optimization." },
            ].map((tech, i) => (
              <div
                key={i}
                style={{
                  padding: "40px",
                  borderTop: "1px solid #1a1a1a",
                  borderRight: i % 3 !== 2 ? "1px solid #1a1a1a" : "none",
                }}
              >
                <p
                  style={{
                    fontSize: "9px",
                    letterSpacing: "0.3em",
                    color: "#888",
                    marginBottom: "16px",
                    fontWeight: 300,
                  }}
                >
                  {tech.name}
                </p>
                <p
                  style={{
                    fontSize: "11px",
                    letterSpacing: "0.06em",
                    lineHeight: 2,
                    color: "#444",
                    fontWeight: 300,
                  }}
                >
                  {tech.desc}
                </p>
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid #1a1a1a" }} />
        </div>
      </section>

      {/* ── Showroom Detail ── */}
      <section style={{ padding: "160px 64px", backgroundColor: "#fff" }}>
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
            02 — THE SHOWROOM
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1.2fr",
              gap: "80px",
              alignItems: "start",
            }}
          >
            {/* Info */}
            <div style={{ paddingTop: "40px" }}>
              <p
                style={{
                  fontSize: "clamp(24px, 2.5vw, 40px)",
                  fontWeight: 200,
                  letterSpacing: "0.03em",
                  lineHeight: 1.3,
                  color: "#111",
                  marginBottom: "48px",
                }}
              >
                A gallery of
                <br />
                geological richness.
              </p>
              <p
                style={{
                  fontSize: "12px",
                  letterSpacing: "0.08em",
                  lineHeight: 2.4,
                  color: "#888",
                  fontWeight: 300,
                  marginBottom: "48px",
                }}
              >
                A curated gallery of geological richness. Experience a
                captivating array of classic marbles, durable granites, and
                semi-precious stones that combine artistry with functionality.
              </p>
              <p
                style={{
                  fontSize: "12px",
                  letterSpacing: "0.08em",
                  lineHeight: 2.4,
                  color: "#888",
                  fontWeight: 300,
                  marginBottom: "60px",
                }}
              >
                Our Pune showroom serves as a visual encyclopedia of natural
                stone. Architects, designers, and homeowners can explore full
                slabs, view intricate finishes, and consult with our experienced
                team to bring their visions to life.
              </p>

              {[
                {
                  label: "EXTENSIVE COLLECTION",
                  body: "Over 50 varieties of premium marble, granite, onyx, and quartzite sourced from India and around the world.",
                },
                {
                  label: "DESIGN CONSULTATION",
                  body: "Expert guidance on material selection, finish options, and application best practices.",
                },
                {
                  label: "SAMPLE SERVICE",
                  body: "Request samples to evaluate materials in your actual project environment before making final selections.",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  style={{ borderTop: "1px solid #f0f0f0", padding: "24px 0" }}
                >
                  <p
                    style={{
                      fontSize: "9px",
                      letterSpacing: "0.3em",
                      color: "#111",
                      marginBottom: "10px",
                      fontWeight: 300,
                    }}
                  >
                    {item.label}
                  </p>
                  <p
                    style={{
                      fontSize: "11px",
                      letterSpacing: "0.08em",
                      lineHeight: 2,
                      color: "#aaa",
                      fontWeight: 300,
                    }}
                  >
                    {item.body}
                  </p>
                </div>
              ))}
              <div style={{ borderTop: "1px solid #f0f0f0" }} />

              <div style={{ marginTop: "48px" }}>
                <p
                  style={{
                    fontSize: "8px",
                    letterSpacing: "0.35em",
                    color: "#bbb",
                    marginBottom: "8px",
                    fontWeight: 300,
                  }}
                >
                  SHOWROOM HOURS
                </p>
                <p
                  style={{
                    fontSize: "11px",
                    letterSpacing: "0.1em",
                    color: "#888",
                    lineHeight: 2,
                    fontWeight: 300,
                  }}
                >
                  Monday – Saturday: 9:00 AM – 7:00 PM<br />
                  Sunday: By Appointment Only
                </p>
              </div>
            </div>

            {/* Image */}
            <div>
              <img
                src={SHOWROOM_IMAGE}
                alt="Ambegaon Showroom"
                style={{
                  width: "100%",
                  height: "700px",
                  objectFit: "cover",
                  display: "block",
                }}
              />
              <p
                style={{
                  fontSize: "8px",
                  letterSpacing: "0.35em",
                  color: "#ccc",
                  marginTop: "16px",
                  fontWeight: 300,
                }}
              >
                AMBEGAON SHOWROOM | PUNE, INDIA
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section
        style={{
          padding: "120px 64px",
          backgroundColor: "#f8f8f8",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontSize: "clamp(20px, 2.5vw, 36px)",
            fontWeight: 200,
            letterSpacing: "0.03em",
            color: "#111",
            marginBottom: "40px",
          }}
        >
          Schedule a visit. Experience stone firsthand.
        </p>
        <Link
          to="/contact"
          style={{
            display: "inline-block",
            padding: "16px 48px",
            border: "1px solid #111",
            fontSize: "9px",
            letterSpacing: "0.3em",
            color: "#111",
            textDecoration: "none",
            fontWeight: 300,
            transition: "all 0.3s ease",
          }}
          className="hover:bg-black hover:!text-white"
        >
          BOOK AN APPOINTMENT
        </Link>
      </section>
    </div>
  );
}
