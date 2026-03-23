import { useState } from "react";

export function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={{ backgroundColor: "#fff", overflowX: "hidden" }}>
      {/* ── Hero — Brutalist ── */}
      <section
        style={{
          backgroundColor: "#111",
          padding: "180px 64px 120px",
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
            GET IN TOUCH
          </p>

          {/* Massive email */}
          <a
            href="mailto:gurukrupagranimarmo@gmail.com"
            style={{
              fontSize: "clamp(20px, 4vw, 64px)",
              fontWeight: 200,
              letterSpacing: "0.02em",
              color: "#fff",
              textDecoration: "none",
              display: "block",
              lineHeight: 1.2,
              marginBottom: "32px",
              transition: "opacity 0.3s ease",
            }}
            className="hover:opacity-40"
          >
            gurukrupagranimarmo
            <br />
            @gmail.com
          </a>

          <a
            href="tel:+917264978744"
            style={{
              fontSize: "clamp(18px, 3vw, 48px)",
              fontWeight: 200,
              letterSpacing: "0.05em",
              color: "#555",
              textDecoration: "none",
              display: "block",
              lineHeight: 1.2,
              transition: "color 0.3s ease",
            }}
            className="hover:!text-white"
          >
            T: 726-497-8744
          </a>
        </div>
      </section>

      {/* ── Address Columns ── */}
      <section
        style={{
          padding: "100px 64px",
          backgroundColor: "#111",
          borderTop: "1px solid #1e1e1e",
        }}
      >
        <div
          style={{
            maxWidth: "1600px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "0",
          }}
        >
          {[
            {
              label: "SHOWROOM",
              lines: ["Ambegaon", "Pune, Maharashtra", "India"],
              sub: "Mon–Sat: 9AM–7PM",
            },
            {
              label: "FACTORY",
              lines: ["Abu Road", "Rajasthan", "India"],
              sub: "Visits by appointment",
            },
            {
              label: "CORRESPONDENCE",
              lines: ["gurukrupagranimarmo@gmail.com", "+91 726-497-8744"],
              sub: "Response within 24 hours",
            },
          ].map((col, i) => (
            <div
              key={i}
              style={{
                padding: "0 60px",
                borderRight: i < 2 ? "1px solid #1e1e1e" : "none",
                paddingLeft: i === 0 ? "0" : "60px",
              }}
            >
              <p
                style={{
                  fontSize: "8px",
                  letterSpacing: "0.4em",
                  color: "#333",
                  marginBottom: "24px",
                  fontWeight: 300,
                }}
              >
                {col.label}
              </p>
              {col.lines.map((line, li) => (
                <p
                  key={li}
                  style={{
                    fontSize: "12px",
                    letterSpacing: "0.1em",
                    color: "#777",
                    lineHeight: 2,
                    fontWeight: 300,
                  }}
                >
                  {line}
                </p>
              ))}
              <p
                style={{
                  fontSize: "9px",
                  letterSpacing: "0.25em",
                  color: "#333",
                  marginTop: "20px",
                  fontWeight: 300,
                }}
              >
                {col.sub}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Inquiry Form ── */}
      <section style={{ padding: "160px 64px", backgroundColor: "#fff" }}>
        <div style={{ maxWidth: "1600px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "120px" }}>
            {/* Left — heading */}
            <div>
              <p
                style={{
                  fontSize: "8px",
                  letterSpacing: "0.45em",
                  color: "#bbb",
                  marginBottom: "48px",
                  fontWeight: 300,
                }}
              >
                PROJECT ENQUIRY
              </p>
              <p
                style={{
                  fontSize: "clamp(28px, 3vw, 52px)",
                  fontWeight: 200,
                  letterSpacing: "0.02em",
                  lineHeight: 1.3,
                  color: "#111",
                  marginBottom: "48px",
                }}
              >
                Tell us about
                <br />
                your vision.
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
                Whether you're an architect envisioning a landmark project, a
                builder seeking premium materials, or a homeowner designing
                your dream space — we're here to transform your vision into an
                enduring stone reality.
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {["ARCHITECTS & DESIGNERS", "BUILDERS & CONTRACTORS", "HOMEOWNERS", "HOSPITALITY PROJECTS"].map(
                  (tag, i) => (
                    <div
                      key={i}
                      style={{
                        borderTop: "1px solid #f0f0f0",
                        padding: "16px 0",
                      }}
                    >
                      <p
                        style={{
                          fontSize: "9px",
                          letterSpacing: "0.3em",
                          color: "#bbb",
                          fontWeight: 300,
                        }}
                      >
                        {tag}
                      </p>
                    </div>
                  )
                )}
                <div style={{ borderTop: "1px solid #f0f0f0" }} />
              </div>
            </div>

            {/* Right — form */}
            <div>
              {submitted ? (
                <div
                  style={{
                    paddingTop: "60px",
                    textAlign: "center",
                  }}
                >
                  <p
                    style={{
                      fontSize: "8px",
                      letterSpacing: "0.45em",
                      color: "#bbb",
                      marginBottom: "32px",
                      fontWeight: 300,
                    }}
                  >
                    MESSAGE RECEIVED
                  </p>
                  <p
                    style={{
                      fontSize: "clamp(20px, 2.5vw, 36px)",
                      fontWeight: 200,
                      letterSpacing: "0.03em",
                      color: "#111",
                      marginBottom: "24px",
                    }}
                  >
                    Thank you.
                  </p>
                  <p
                    style={{
                      fontSize: "12px",
                      letterSpacing: "0.08em",
                      lineHeight: 2.2,
                      color: "#888",
                      fontWeight: 300,
                    }}
                  >
                    We will respond within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "0" }}>
                  {[
                    { name: "name", label: "FULL NAME", type: "text", placeholder: "Your name", required: true },
                    { name: "email", label: "EMAIL ADDRESS", type: "email", placeholder: "your@email.com", required: true },
                    { name: "phone", label: "TELEPHONE", type: "tel", placeholder: "+91 000-000-0000", required: false },
                  ].map((field) => (
                    <div
                      key={field.name}
                      style={{
                        borderBottom: "1px solid #f0f0f0",
                        padding: "28px 0",
                      }}
                    >
                      <label
                        style={{
                          display: "block",
                          fontSize: "8px",
                          letterSpacing: "0.4em",
                          color: "#ccc",
                          marginBottom: "12px",
                          fontWeight: 300,
                        }}
                      >
                        {field.label} {field.required && "*"}
                      </label>
                      <input
                        type={field.type}
                        name={field.name}
                        value={formState[field.name as keyof typeof formState]}
                        onChange={handleChange}
                        placeholder={field.placeholder}
                        required={field.required}
                        style={{
                          width: "100%",
                          background: "transparent",
                          border: "none",
                          outline: "none",
                          fontSize: "13px",
                          letterSpacing: "0.08em",
                          color: "#111",
                          fontWeight: 300,
                          fontFamily: "inherit",
                          padding: 0,
                        }}
                      />
                    </div>
                  ))}

                  {/* Project type */}
                  <div
                    style={{
                      borderBottom: "1px solid #f0f0f0",
                      padding: "28px 0",
                    }}
                  >
                    <label
                      style={{
                        display: "block",
                        fontSize: "8px",
                        letterSpacing: "0.4em",
                        color: "#ccc",
                        marginBottom: "12px",
                        fontWeight: 300,
                      }}
                    >
                      PROJECT TYPE
                    </label>
                    <select
                      name="projectType"
                      value={formState.projectType}
                      onChange={handleChange}
                      style={{
                        width: "100%",
                        background: "transparent",
                        border: "none",
                        outline: "none",
                        fontSize: "13px",
                        letterSpacing: "0.08em",
                        color: formState.projectType ? "#111" : "#ccc",
                        fontWeight: 300,
                        fontFamily: "inherit",
                        padding: 0,
                        appearance: "none",
                        cursor: "pointer",
                      }}
                    >
                      <option value="">Select project type</option>
                      <option value="commercial">Commercial</option>
                      <option value="residential">Residential</option>
                      <option value="hospitality">Hospitality</option>
                      <option value="retail">Retail</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div
                    style={{
                      borderBottom: "1px solid #f0f0f0",
                      padding: "28px 0",
                    }}
                  >
                    <label
                      style={{
                        display: "block",
                        fontSize: "8px",
                        letterSpacing: "0.4em",
                        color: "#ccc",
                        marginBottom: "12px",
                        fontWeight: 300,
                      }}
                    >
                      MESSAGE *
                    </label>
                    <textarea
                      name="message"
                      value={formState.message}
                      onChange={handleChange}
                      placeholder="Describe your project requirements..."
                      required
                      rows={5}
                      style={{
                        width: "100%",
                        background: "transparent",
                        border: "none",
                        outline: "none",
                        fontSize: "13px",
                        letterSpacing: "0.08em",
                        color: "#111",
                        fontWeight: 300,
                        fontFamily: "inherit",
                        padding: 0,
                        resize: "none",
                      }}
                    />
                  </div>

                  <div style={{ paddingTop: "40px" }}>
                    <button
                      type="submit"
                      style={{
                        padding: "18px 56px",
                        backgroundColor: "#111",
                        color: "#fff",
                        border: "none",
                        fontSize: "9px",
                        letterSpacing: "0.3em",
                        fontWeight: 300,
                        fontFamily: "inherit",
                        cursor: "pointer",
                        transition: "background-color 0.3s ease",
                      }}
                      className="hover:bg-neutral-700"
                    >
                      SEND MESSAGE
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── For Architects band ── */}
      <section
        style={{
          backgroundColor: "#f8f8f8",
          padding: "100px 64px",
        }}
      >
        <div style={{ maxWidth: "1600px", margin: "0 auto" }}>
          <p
            style={{
              fontSize: "8px",
              letterSpacing: "0.45em",
              color: "#bbb",
              marginBottom: "60px",
              fontWeight: 300,
            }}
          >
            FOR ARCHITECTS & DESIGNERS
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "0",
            }}
          >
            {[
              { title: "MATERIAL SAMPLES", body: "Request samples for client presentations and design development." },
              { title: "TECHNICAL DRAWINGS", body: "CAD support and shop drawings for seamless project execution." },
              { title: "PROJECT CONSULTATION", body: "Expert guidance on material selection and installation methods." },
            ].map((item, i) => (
              <div
                key={i}
                style={{
                  padding: "40px",
                  borderRight: i < 2 ? "1px solid #eee" : "none",
                  paddingLeft: i === 0 ? "0" : "40px",
                }}
              >
                <p
                  style={{
                    fontSize: "9px",
                    letterSpacing: "0.3em",
                    color: "#111",
                    marginBottom: "16px",
                    fontWeight: 300,
                  }}
                >
                  {item.title}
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
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
