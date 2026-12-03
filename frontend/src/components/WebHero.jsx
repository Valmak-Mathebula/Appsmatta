import { FaWhatsapp, FaCheckCircle, FaGift } from "react-icons/fa";
import { whatsappLink, packages } from "../config/business";
import heroBackground from "../images/website-hero-building.webp";

function WebHero() {
  return (
    <section
      style={{
        paddingTop: 90,
        paddingBottom: 90,
        color: "#fff",
        // dark-blue fade on the left keeps the white text readable over the photo
        background: `linear-gradient(90deg, rgba(4,18,58,0.78) 0%, rgba(4,18,58,0.55) 50%, rgba(4,18,58,0.1) 100%), url(${heroBackground}) center / cover no-repeat`,
      }}
    >
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-7">
            <span className="badge bg-success px-4 py-2 mb-4">
              <FaGift className="me-2" />
              FREE 1-WEEK LIVE SAMPLE
            </span>

            <h1 className="fw-bold mb-4" style={{ fontSize: "clamp(36px, 6vw, 60px)", lineHeight: 1.1 }}>
              Affordable Websites
              <br />
              For South African Businesses
              <br />
              <span style={{ color: "#ffc107" }}>From R150</span>
            </h1>

            <p className="lead mb-4" style={{ color: "rgba(255,255,255,0.88)" }}>
              Get a professional, mobile-friendly website for your business. See it live for a full
              week, free of charge, before you pay a cent.
            </p>

            <div className="mb-4">
              {[
                "Websites from R150, no hidden costs",
                "Hosting from R60 per month",
                "WhatsApp support in the evenings and all weekend",
              ].map((t) => (
                <p key={t} className="mb-2">
                  <FaCheckCircle className="me-2" style={{ color: "#4ade80" }} />
                  {t}
                </p>
              ))}
            </div>

            <div className="d-flex flex-wrap gap-3">
              <a
                href={whatsappLink("Hi AppsMatta, I'd like my free 1-week website sample.")}
                target="_blank"
                rel="noreferrer"
                className="btn btn-success btn-lg px-4 py-3"
              >
                <FaWhatsapp className="me-2" />
                Start Free 1 Week Sample
              </a>
              <a href="#pricing" className="btn btn-outline-light btn-lg px-4 py-3">
                See Pricing
              </a>
            </div>
          </div>

          <div className="col-lg-5 mt-5 mt-lg-0">
            <div className="shadow-lg rounded-4 p-4 bg-white text-dark mx-auto" style={{ maxWidth: 440 }}>
              <h4 className="fw-bold mb-4">Pricing</h4>
              {packages.map((p) => (
                <div key={p.name} className="d-flex justify-content-between align-items-center border-bottom py-3">
                  <div>
                    <strong>{p.pages}</strong>
                    <div className="text-muted small">{p.name} website</div>
                  </div>
                  <div className="text-end">
                    <span className="fs-4 fw-bold text-primary">{p.priceLabel}</span>
                    <div className="text-muted small">once-off</div>
                  </div>
                </div>
              ))}
              <div className="d-flex justify-content-between align-items-center pt-3">
                <div>
                  <strong>Hosting</strong>
                  <div className="text-muted small">per website</div>
                </div>
                <div className="text-end">
                  <span className="fs-4 fw-bold text-primary">R60</span>
                  <div className="text-muted small">per month</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WebHero;
