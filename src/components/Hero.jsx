import { useEffect, useRef, useState } from "react";
import { Col } from "./Layout";
import { roles, THESIS_AWARD_URL } from "../data";
import cover from "../assets/cover_photo.png";
import suvo1 from "../assets/suvo1.jpg";
import suvo3 from "../assets/suvo2.jpg";
import suvo2 from "../assets/suvo3.png";

const PHOTOS = [suvo1, suvo2, suvo3];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [anim, setAnim] = useState(false);
  const [photo, setPhoto] = useState(0);
  const beamRef = useRef(null);

  useEffect(() => {
    const t = setInterval(() => {
      setAnim(true);
      setTimeout(() => { setRoleIdx((i) => (i + 1) % roles.length); setAnim(false); }, 320);
    }, 3000);
    return () => clearInterval(t);
  }, []);

  // Swap the photo each time the scanning beam completes one pass, so the next
  // image is revealed exactly when the beam wraps back to the top.
  useEffect(() => {
    const el = beamRef.current;
    if (!el) return;
    const onPass = () => setPhoto((p) => (p + 1) % PHOTOS.length);
    el.addEventListener("animationiteration", onPass);
    return () => el.removeEventListener("animationiteration", onPass);
  }, []);

  return (
    <>
      <Col>
        <div className="banner">
          <img className="banner-img" src={cover} alt="" />
          <div className="fade" />
        </div>
      </Col>

      <Col className="pad">
        <div className="idrow">
          <div className="idmain">
            <div className="avatar">
              {PHOTOS.map((src, i) => (
                <img key={i} className={photo === i ? "on" : ""} src={src} alt="Suvadeep Mukherjee" />
              ))}
              <div className="scan" style={{ zIndex: 2 }} /><div className="beam" ref={beamRef} style={{ zIndex: 2 }} />
            </div>
            <div>
              <h1 className="name">Suvadeep Mukherjee</h1>
              <div className="subrot">
                <span style={{ transform: anim ? "translateY(-14px)" : "translateY(0)", opacity: anim ? 0 : 1 }}>
                  {roles[roleIdx]}
                </span>
              </div>
              <div className="metaline">
                <span className="mi">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" /></svg> Esch-sur-Alzette,Luxembourg
                </span>
                <span>·</span>
                <span className="mi"><span className="ping" /> Open to new roles</span>
              </div>
            </div>
          </div>
        </div>
      </Col>

      <Col className="pad" style={{ paddingTop: ".2rem" }}>
        <a className="news-pill" href={THESIS_AWARD_URL} target="_blank" rel="noopener noreferrer">
          <span className="np-tag">
            <span className="ping sm" aria-hidden="true" />
            Recent update
          </span>
          <time className="np-date" dateTime="2026-12-04">4.12.2026</time>
          <span className="np-text">Excellent Doctoral Thesis Award 2026, University of Luxembourg</span>
          <span className="np-go">Read the feature <span aria-hidden="true">→</span></span>
        </a>
        <p className="tagline">I design, build and evaluate <em>technical solutions, end to end</em> - grounded in user needs and guided by business goals.</p>
        {/* <p className="lede">I began in enterprise software engineering and moved into applied research. Across both, the work is the same: understand what people actually need, <b>shape the process</b>, <b>build the software</b>, and <b>measure whether it worked</b>.</p> */}
        <div className="cta-row">
          <a className="btn primary" href="#cycle">Where I fit in the product lifecycle →</a>
          <a className="btn" href="#projects">Projects</a>
          <a className="btn" href="#contact">Contact</a>
        </div>
      </Col>
    </>
  );
}
