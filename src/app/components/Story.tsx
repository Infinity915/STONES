export function Story() {
  return (
    <div style={{ backgroundColor: "#fff", overflowX: "hidden" }}>
      {/* ── Cinematic Opening ── */}
      <section
        style={{
          height: "100vh",
          display: "flex",
          alignItems: "flex-end",
          padding: "0 64px 80px",
          backgroundColor: "#111",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background image */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "url(https://images.unsplash.com/photo-1764140161730-f69f2db93b1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtYXJibGUlMjBzdGFpcmNhc2UlMjBpbnRlcmlvciUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NzM4OTA1MDF8MA&ixlib=rb-4.1.0&q=80&w=1920)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.35,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, rgba(17,17,17,0.3) 0%, rgba(17,17,17,0.7) 100%)",
          }}
        />

        <div style={{ position: "relative", maxWidth: "1600px", width: "100%", margin: "0 auto" }}>
          {/* Page label */}
          <p
            style={{
              fontSize: "8px",
              letterSpacing: "0.45em",
              color: "rgba(255,255,255,0.4)",
              marginBottom: "40px",
              fontWeight: 300,
            }}
          >
            OUR STORY
          </p>
          <h1
            style={{
              fontSize: "clamp(48px, 10vw, 140px)",
              fontWeight: 200,
              letterSpacing: "0.03em",
              color: "#fff",
              lineHeight: 0.95,
              margin: 0,
            }}
          >
            THE
            <br />
            LEGACY
          </h1>
        </div>
      </section>

      {/* ── Founder Statement — Left 40%, rest negative space ── */}
      <section
        style={{
          padding: "160px 64px",
          backgroundColor: "#fff",
        }}
      >
        <div style={{ maxWidth: "1600px", margin: "0 auto" }}>
          {/* Label */}
          <p
            style={{
              fontSize: "8px",
              letterSpacing: "0.45em",
              color: "#bbb",
              marginBottom: "80px",
              fontWeight: 300,
            }}
          >
            FOUNDED BY MR. D.P. AGRAWAL
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "5fr 7fr", gap: "0" }}>
            {/* Left — 40% of screen */}
            <div>
              <p
                style={{
                  fontSize: "clamp(22px, 2.5vw, 36px)",
                  fontWeight: 200,
                  letterSpacing: "0.02em",
                  lineHeight: 1.6,
                  color: "#111",
                  marginBottom: "60px",
                }}
              >
                A 25-year legacy forged in raw grit and unyielding perseverance.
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
                What began as a modest enterprise in 1999 has grown into a comprehensive
                stone solutions provider, serving premium residential, commercial, and
                hospitality projects across India.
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
                Our commitment to excellence is reflected in every slab we process, every
                installation we complete, and every relationship we build. We do not simply
                supply stone — we craft architectural legacies.
              </p>
              <p
                style={{
                  fontSize: "12px",
                  letterSpacing: "0.08em",
                  lineHeight: 2.4,
                  color: "#888",
                  fontWeight: 300,
                }}
              >
                With facilities in both Abu Road — the stone capital of India — and Pune,
                we combine unparalleled access to the finest raw materials with advanced
                fabrication capabilities that deliver projects standing the test of time.
              </p>
            </div>
            {/* Right — pure white space */}
            <div />
          </div>
        </div>
      </section>

      {/* ── Full-bleed quote ── */}
      <section
        style={{
          backgroundColor: "#111",
          padding: "140px 64px",
        }}
      >
        <div
          style={{
            maxWidth: "1600px",
            margin: "0 auto",
          }}
        >
          <p
            style={{
              fontSize: "clamp(24px, 4vw, 60px)",
              fontWeight: 200,
              letterSpacing: "0.03em",
              lineHeight: 1.3,
              color: "#fff",
              marginBottom: "48px",
              maxWidth: "900px",
            }}
          >
            "We don't just supply stone.
            <br />
            We craft architectural legacies."
          </p>
          <p
            style={{
              fontSize: "9px",
              letterSpacing: "0.35em",
              color: "#444",
              fontWeight: 300,
            }}
          >
            MR. D.P. AGRAWAL — FOUNDER
          </p>
        </div>
      </section>

      {/* ── Principles — stripped-back list ── */}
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
            OUR PRINCIPLES
          </p>

          {[
            {
              num: "I",
              title: "QUALITY",
              body: "Every stone is hand-selected, every cut precisely measured, every installation meticulously executed to standards that defy compromise.",
            },
            {
              num: "II",
              title: "INNOVATION",
              body: "Advanced CNC and waterjet technology meets traditional craftsmanship to push the creative boundaries of what stone can achieve.",
            },
            {
              num: "III",
              title: "INTEGRITY",
              body: "Built on transparency, trust, and long-term partnerships with architects, builders, and designers who share our uncompromising vision.",
            },
          ].map((p, i) => (
            <div
              key={i}
              style={{
                borderTop: "1px solid #f0f0f0",
                padding: "48px 0",
                display: "grid",
                gridTemplateColumns: "80px 320px 1fr",
                gap: "40px",
                alignItems: "start",
              }}
            >
              <span
                style={{
                  fontSize: "11px",
                  letterSpacing: "0.3em",
                  color: "#ccc",
                  fontWeight: 300,
                }}
              >
                {p.num}
              </span>
              <p
                style={{
                  fontSize: "clamp(14px, 1.5vw, 22px)",
                  fontWeight: 300,
                  letterSpacing: "0.15em",
                  color: "#111",
                }}
              >
                {p.title}
              </p>
              <p
                style={{
                  fontSize: "12px",
                  letterSpacing: "0.08em",
                  lineHeight: 2.2,
                  color: "#888",
                  fontWeight: 300,
                  maxWidth: "540px",
                }}
              >
                {p.body}
              </p>
            </div>
          ))}
          <div style={{ borderTop: "1px solid #f0f0f0" }} />
        </div>
      </section>

      {/* ── Two-image grid ── */}
      <section style={{ padding: "0 64px 160px", backgroundColor: "#fff" }}>
        <div
          style={{
            maxWidth: "1600px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 1.3fr",
            gap: "2px",
          }}
        >
          <div>
            <img
              src="https://images.unsplash.com/photo-1651395268151-76ef9b6d5571?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJibGUlMjB0ZXh0dXJlJTIwY2xvc2UlMjB1cCUyMHZlaW5pbmclMjBhYnN0cmFjdHxlbnwxfHx8fDE3NzM4OTA1MDZ8MA&ixlib=rb-4.1.0&q=80&w=1920"
              alt="Marble Texture"
              style={{ width: "100%", height: "520px", objectFit: "cover", display: "block" }}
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
              PRECISION CRAFTSMANSHIP
            </p>
          </div>
          <div>
            <img
              src="https://images.unsplash.com/photo-1684259499227-e9844ab79747?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFuaXRlJTIwc3RvbmUlMjBpbmR1c3RyaWFsJTIwcHJvY2Vzc2luZyUyMHdvcmtzaG9wfGVufDF8fHx8MTc3Mzg5MDUwOHww&ixlib=rb-4.1.0&q=80&w=1920"
              alt="Stone Processing"
              style={{ width: "100%", height: "520px", objectFit: "cover", display: "block" }}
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
              PREMIUM MATERIALS
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
