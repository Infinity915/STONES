import { useState, useEffect } from "react";
import { Outlet, Link, useLocation } from "react-router";

export function Root() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const navItems = [
    { path: "/story", label: "Story", sub: "Our Legacy" },
    { path: "/expertise", label: "Expertise", sub: "What We Do" },
    { path: "/projects", label: "Projects", sub: "Selected Works" },
    { path: "/factory", label: "Factory", sub: "Infrastructure" },
    { path: "/contact", label: "Contact", sub: "Get In Touch" },
  ];

  const isHome = location.pathname === "/";

  return (
    <div className="min-h-screen bg-white">
      {/* ── Header ── */}
      <header
        className="fixed top-0 left-0 right-0 z-50 mix-blend-normal"
        style={{
          backgroundColor: menuOpen
            ? "transparent"
            : scrolled || !isHome
            ? "rgba(255,255,255,0.97)"
            : "transparent",
          transition: "background-color 0.5s ease",
          backdropFilter: scrolled && !menuOpen && !isHome ? "blur(8px)" : "none",
        }}
      >
        <div className="flex items-center justify-between px-8 md:px-16 py-7">
          {/* Logo */}
          <Link
            to="/"
            className="relative z-50"
            style={{
              color: menuOpen || (isHome && !scrolled) ? "#fff" : "#111",
              transition: "color 0.4s ease",
            }}
          >
            <span
              style={{
                fontSize: "9px",
                letterSpacing: "0.35em",
                fontWeight: 300,
              }}
            >
              GURU KRUPA
            </span>
            <br />
            <span
              style={{
                fontSize: "9px",
                letterSpacing: "0.35em",
                fontWeight: 300,
              }}
            >
              GRANIMARMO
            </span>
          </Link>

          {/* Desktop nav — only shown when not home or scrolled */}
          {!isHome && (
            <nav className="hidden md:flex items-center gap-12">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  style={{
                    fontSize: "9px",
                    letterSpacing: "0.28em",
                    fontWeight: 300,
                    color: location.pathname === item.path ? "#111" : "#999",
                    transition: "color 0.3s ease",
                  }}
                  className="hover:!text-black"
                >
                  {item.label.toUpperCase()}
                </Link>
              ))}
            </nav>
          )}

          {/* Menu toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="relative z-50 flex flex-col gap-[5px] group"
            aria-label="Toggle menu"
          >
            <span
              style={{
                display: "block",
                width: "28px",
                height: "1px",
                backgroundColor: menuOpen || (isHome && !scrolled) ? "#fff" : "#111",
                transition: "all 0.4s ease",
                transform: menuOpen ? "translateY(6px) rotate(45deg)" : "none",
              }}
            />
            <span
              style={{
                display: "block",
                width: "20px",
                height: "1px",
                backgroundColor: menuOpen || (isHome && !scrolled) ? "#fff" : "#111",
                transition: "all 0.4s ease",
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <span
              style={{
                display: "block",
                width: "28px",
                height: "1px",
                backgroundColor: menuOpen || (isHome && !scrolled) ? "#fff" : "#111",
                transition: "all 0.4s ease",
                transform: menuOpen ? "translateY(-6px) rotate(-45deg)" : "none",
              }}
            />
          </button>
        </div>
      </header>

      {/* ── Full-screen Overlay Navigation ── */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 40,
          backgroundColor: "#111111",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "auto" : "none",
          transition: "opacity 0.5s ease",
        }}
      >
        {/* Current location label */}
        <p
          style={{
            fontSize: "9px",
            letterSpacing: "0.35em",
            color: "#555",
            marginBottom: "60px",
            fontWeight: 300,
          }}
        >
          EST. 1999 — GRANITE & MARBLE
        </p>

        <nav className="space-y-2">
          {navItems.map((item, i) => (
            <Link
              key={item.path}
              to={item.path}
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: "24px",
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? "translateY(0)" : "translateY(20px)",
                transition: `opacity 0.5s ease ${i * 0.07}s, transform 0.5s ease ${i * 0.07}s`,
                textDecoration: "none",
              }}
              className="group"
            >
              <span
                style={{
                  fontSize: "9px",
                  letterSpacing: "0.3em",
                  color: "#555",
                  fontWeight: 300,
                  minWidth: "24px",
                }}
              >
                0{i + 1}
              </span>
              <span
                style={{
                  fontSize: "clamp(32px, 6vw, 80px)",
                  letterSpacing: "0.04em",
                  fontWeight: 200,
                  color: location.pathname === item.path ? "#fff" : "#444",
                  transition: "color 0.3s ease",
                  lineHeight: 1.1,
                }}
                className="group-hover:!text-white"
              >
                {item.label.toUpperCase()}
              </span>
              <span
                style={{
                  fontSize: "10px",
                  letterSpacing: "0.2em",
                  color: "#555",
                  fontWeight: 300,
                  alignSelf: "center",
                }}
                className="group-hover:text-neutral-400 transition-colors"
              >
                {item.sub.toUpperCase()}
              </span>
            </Link>
          ))}
        </nav>

        {/* Footer info */}
        <div
          style={{
            marginTop: "auto",
            paddingTop: "60px",
            display: "flex",
            gap: "60px",
            flexWrap: "wrap",
          }}
        >
          <div>
            <p style={{ fontSize: "8px", letterSpacing: "0.35em", color: "#444", marginBottom: "6px", fontWeight: 300 }}>
              TELEPHONE
            </p>
            <p style={{ fontSize: "11px", letterSpacing: "0.15em", color: "#777", fontWeight: 300 }}>
              726-497-8744
            </p>
          </div>
          <div>
            <p style={{ fontSize: "8px", letterSpacing: "0.35em", color: "#444", marginBottom: "6px", fontWeight: 300 }}>
              EMAIL
            </p>
            <p style={{ fontSize: "11px", letterSpacing: "0.1em", color: "#777", fontWeight: 300 }}>
              gurukrupagranimarmo@gmail.com
            </p>
          </div>
        </div>
      </div>

      {/* ── Page Content ── */}
      <main>
        <Outlet />
      </main>

      {/* ── Brutalist Footer ── */}
      <footer
        style={{
          backgroundColor: "#111111",
          padding: "80px 64px 60px",
        }}
      >
        {/* Giant email */}
        <div style={{ borderBottom: "1px solid #222", paddingBottom: "60px", marginBottom: "60px" }}>
          <p
            style={{
              fontSize: "8px",
              letterSpacing: "0.35em",
              color: "#444",
              marginBottom: "24px",
              fontWeight: 300,
            }}
          >
            REACH US
          </p>
          <a
            href="mailto:gurukrupagranimarmo@gmail.com"
            style={{
              fontSize: "clamp(18px, 3vw, 44px)",
              letterSpacing: "0.05em",
              fontWeight: 200,
              color: "#fff",
              textDecoration: "none",
              display: "block",
              lineHeight: 1.2,
              transition: "opacity 0.3s ease",
            }}
            className="hover:opacity-50"
          >
            gurukrupagranimarmo@gmail.com
          </a>
          <a
            href="tel:+917264978744"
            style={{
              fontSize: "clamp(14px, 2vw, 28px)",
              letterSpacing: "0.1em",
              fontWeight: 200,
              color: "#555",
              textDecoration: "none",
              display: "block",
              marginTop: "16px",
              transition: "color 0.3s ease",
            }}
            className="hover:!text-white"
          >
            T: 726-497-8744
          </a>
        </div>

        {/* Address grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "48px",
            marginBottom: "60px",
          }}
        >
          <div>
            <p
              style={{
                fontSize: "8px",
                letterSpacing: "0.35em",
                color: "#333",
                marginBottom: "14px",
                fontWeight: 300,
              }}
            >
              SHOWROOM
            </p>
            <p
              style={{
                fontSize: "11px",
                letterSpacing: "0.12em",
                color: "#777",
                lineHeight: "2",
                fontWeight: 300,
              }}
            >
              Ambegaon<br />
              Pune, Maharashtra<br />
              India
            </p>
          </div>
          <div>
            <p
              style={{
                fontSize: "8px",
                letterSpacing: "0.35em",
                color: "#333",
                marginBottom: "14px",
                fontWeight: 300,
              }}
            >
              FACTORY
            </p>
            <p
              style={{
                fontSize: "11px",
                letterSpacing: "0.12em",
                color: "#777",
                lineHeight: "2",
                fontWeight: 300,
              }}
            >
              Abu Road<br />
              Rajasthan<br />
              India
            </p>
          </div>
          <div>
            <p
              style={{
                fontSize: "8px",
                letterSpacing: "0.35em",
                color: "#333",
                marginBottom: "14px",
                fontWeight: 300,
              }}
            >
              NAVIGATION
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  style={{
                    fontSize: "10px",
                    letterSpacing: "0.2em",
                    color: "#555",
                    textDecoration: "none",
                    fontWeight: 300,
                    transition: "color 0.3s ease",
                  }}
                  className="hover:!text-white"
                >
                  {item.label.toUpperCase()}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div
          style={{
            borderTop: "1px solid #222",
            paddingTop: "28px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <p
            style={{
              fontSize: "8px",
              letterSpacing: "0.3em",
              color: "#333",
              fontWeight: 300,
            }}
          >
            © {new Date().getFullYear()} GURU KRUPA GRANIMARMO
          </p>
          <p
            style={{
              fontSize: "8px",
              letterSpacing: "0.3em",
              color: "#333",
              fontWeight: 300,
            }}
          >
            EST. 1999 — ALL RIGHTS RESERVED
          </p>
        </div>
      </footer>
    </div>
  );
}
