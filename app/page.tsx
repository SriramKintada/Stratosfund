"use client";
import { useEffect, useRef, FormEvent } from "react";
import BioCanvas from "@/components/BioCanvas";
import PipelineCard from "@/components/PipelineCard";

export default function Home() {
  const navRef = useRef<HTMLElement>(null);

  // Nav scroll & scroll reveal
  useEffect(() => {
    const nav = navRef.current;
    const handleScroll = () => {
      nav?.classList.toggle("scrolled", window.scrollY > 60);
    };
    window.addEventListener("scroll", handleScroll);

    const obs = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) e.target.classList.add("vis"); }),
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    document.querySelectorAll(".sr").forEach((el) => obs.observe(el));

    // Counters
    const cObs = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          const target = +(el.dataset.count || 0);
          const suf = el.dataset.suf || "";
          const dur = 1800;
          const start = performance.now();
          function tick(now: number) {
            const p = Math.min((now - start) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 4);
            el.innerHTML = Math.round(target * eased).toLocaleString() + suf;
            if (p < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
          cObs.unobserve(el);
        }),
      { threshold: 0.5 }
    );
    document.querySelectorAll("[data-count]").forEach((el) => cObs.observe(el));

    return () => {
      window.removeEventListener("scroll", handleScroll);
      obs.disconnect();
      cObs.disconnect();
    };
  }, []);

  const handleCta = (e: FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const btn = form.querySelector("button") as HTMLButtonElement;
    const input = form.querySelector("input") as HTMLInputElement;
    btn.textContent = "You're in";
    btn.style.background = "var(--glow-teal)";
    input.value = "";
    setTimeout(() => { btn.textContent = "Join"; btn.style.background = ""; }, 3000);
  };

  const toggleMob = () => {
    document.getElementById("navLinks")?.classList.toggle("open");
  };

  return (
    <>
      {/* ======= NAV ======= */}
      <nav ref={navRef}>
        <a href="#" className="logo">
          <div className="logo-mark" />
          <div className="logo-text" style={{ fontFamily: "var(--font-display)" }}>stratovai</div>
        </a>
        <ul className="nav-links" id="navLinks">
          <li><a href="#pipeline" onClick={() => document.getElementById("navLinks")?.classList.remove("open")}>Pipeline</a></li>
          <li><a href="#numbers" onClick={() => document.getElementById("navLinks")?.classList.remove("open")}>Performance</a></li>
          <li><a href="#science" onClick={() => document.getElementById("navLinks")?.classList.remove("open")}>Research</a></li>
          <li><a href="#founders" onClick={() => document.getElementById("navLinks")?.classList.remove("open")}>Team</a></li>
        </ul>
        <a href="#cta" className="nav-cta">Get Early Access</a>
        <button className="mob-toggle" onClick={toggleMob} aria-label="Menu">
          <span /><span /><span />
        </button>
      </nav>

      {/* ======= HERO ======= */}
      <section className="hero">
        <div className="hero-glow hero-glow-1" />
        <div className="hero-glow hero-glow-2" />
        <div className="hero-glow hero-glow-3" />
        <BioCanvas />

        <div className="hero-content">
          <div className="hero-tag">
            <div className="hero-tag-dot" />
            <span className="hero-tag-text">AI-Native Quantitative Trading</span>
          </div>

          <h1 style={{ fontFamily: "var(--font-display)" }}>
            The complete quant.<br />
            Rebuilt in{" "}
            <span className="serif-word glow-text" style={{ fontFamily: "var(--font-serif)" }}>agents.</span>
          </h1>

          <p className="hero-sub">
            AI agents that replicate the full lifecycle of quantitative trading &mdash; from strategy
            discovery to live optimization. The entire workflow, running recursively.
          </p>

          <a href="#pipeline" className="hero-enter">
            See the pipeline
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        <div className="hero-card">
          <PipelineCard />
        </div>

        <div className="hero-bottom">
          <div className="hw">
            <div className="hw-item">
              <div className="hw-val" style={{ fontFamily: "var(--font-display)" }}>24/7</div>
              <div className="hw-label">Recursive Cycles</div>
            </div>
            <div className="hw-sep" />
            <div className="hw-item">
              <div className="hw-val" style={{ fontFamily: "var(--font-display)" }}>Full Stack</div>
              <div className="hw-label">Quant Lifecycle</div>
            </div>
            <div className="hw-sep" />
            <div className="hw-item">
              <div className="hw-val" style={{ fontFamily: "var(--font-display)" }}>RL-Controlled</div>
              <div className="hw-label">Agent Layer</div>
            </div>
          </div>
          <div className="hero-tagline" style={{ fontFamily: "var(--font-serif)" }}>
            Above the noise, below the radar.
          </div>
        </div>
      </section>

      {/* ======= DIVIDER ======= */}
      <div className="divider">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" style={{ fill: "var(--ocean-deep)" }}>
          <path d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z" />
        </svg>
      </div>

      {/* ======= VISION ======= */}
      <section className="vision">
        <p className="vision-statement sr" style={{ fontFamily: "var(--font-display)" }}>
          <span className="dim">We don&apos;t replace quants.</span><br />
          <span className="glow">We replicate how they work.</span>
        </p>
        <p className="vision-body sr sr-d1">
          A layer of AI agents with access to LLMs and algorithmic resources &mdash; mirroring an
          authentic quant setup. Controlled by reinforcement learning. Running the complete lifecycle
          on repeat, compounding intelligence with every cycle.
        </p>
        <p className="vision-tag sr sr-d2" style={{ fontFamily: "var(--font-serif)" }}>
          Strategy at scale.
        </p>
      </section>

      {/* ======= PIPELINE ======= */}
      <section className="layers" id="pipeline">
        <div className="layers-header">
          <h2 className="sr" style={{ fontFamily: "var(--font-display)" }}>The recursive pipeline</h2>
          <p className="sr sr-d1">
            Every stage of the quant lifecycle &mdash; automated by specialized agents, orchestrated
            by RL, running continuously.
          </p>
        </div>

        <div className="layer sr" data-c="cyan">
          <div className="layer-edge"><div className="layer-pip" /></div>
          <div className="layer-content">
            <div className="layer-top">
              <div className="layer-name" style={{ fontFamily: "var(--font-display)" }}>Strategy Discovery</div>
              <div className="layer-metric">
                <div className="layer-metric-val" style={{ fontFamily: "var(--font-display)" }}>24/7</div>
                <div className="layer-metric-label">Continuous Ideation</div>
              </div>
            </div>
            <p className="layer-desc">
              LLM-powered agents research markets, analyze patterns, and generate new trading
              hypotheses &mdash; the way a senior quant researcher would, but continuously and at scale.
            </p>
            <p className="layer-how">
              <strong>LLMs + market data APIs</strong> &mdash; agents ideate, filter, and rank
              strategy candidates autonomously. What takes a quant team weeks happens in hours.
            </p>
          </div>
        </div>

        <div className="layer sr sr-d1" data-c="violet">
          <div className="layer-edge"><div className="layer-pip" /></div>
          <div className="layer-content">
            <div className="layer-top">
              <div className="layer-name" style={{ fontFamily: "var(--font-display)" }}>Backtest &amp; Validate</div>
              <div className="layer-metric">
                <div className="layer-metric-val" style={{ fontFamily: "var(--font-display)" }}>1000s</div>
                <div className="layer-metric-label">Strategies Per Cycle</div>
              </div>
            </div>
            <p className="layer-desc">
              Algorithmic resources test every strategy against historical data. Agents validate
              across multiple market regimes &mdash; bull, bear, crisis, sideways &mdash; before
              anything reaches the next stage.
            </p>
            <p className="layer-how">
              <strong>Authentic quant infrastructure</strong> &mdash; the same backtesting rigor a
              human quant applies, but parallelized across thousands of candidates simultaneously.
            </p>
          </div>
        </div>

        <div className="layer sr sr-d2" data-c="teal">
          <div className="layer-edge"><div className="layer-pip" /></div>
          <div className="layer-content">
            <div className="layer-top">
              <div className="layer-name" style={{ fontFamily: "var(--font-display)" }}>RL Optimization</div>
              <div className="layer-metric">
                <div className="layer-metric-val" style={{ fontFamily: "var(--font-display)" }}>Adaptive</div>
                <div className="layer-metric-label">Parameter Tuning</div>
              </div>
            </div>
            <p className="layer-desc">
              RL agents optimize parameters, manage risk profiles, and refine strategies until each
              one meets deployment criteria. Not random search &mdash; learned optimization.
            </p>
            <p className="layer-how">
              <strong>RL-controlled optimization</strong> &mdash; agents learn which adjustments
              improve Sharpe ratios, drawdowns, and risk-adjusted returns. The optimization itself
              gets smarter over time.
            </p>
          </div>
        </div>

        <div className="layer sr sr-d3" data-c="pink">
          <div className="layer-edge"><div className="layer-pip" /></div>
          <div className="layer-content">
            <div className="layer-top">
              <div className="layer-name" style={{ fontFamily: "var(--font-display)" }}>Deploy &amp; Learn</div>
              <div className="layer-metric">
                <div className="layer-metric-val" style={{ fontFamily: "var(--font-display)" }}>Recursive</div>
                <div className="layer-metric-label">Feedback Loop</div>
              </div>
            </div>
            <p className="layer-desc">
              Strategies go live. Performance data feeds back into discovery. The loop closes. Every
              cycle, the system gets smarter &mdash; new strategies born from what the last ones
              learned.
            </p>
            <p className="layer-how">
              <strong>Recursive feedback loop</strong> &mdash; live performance data becomes the
              training signal. The system compounds its own intelligence, not just returns.
            </p>
          </div>
        </div>
      </section>

      {/* ======= NUMBERS ======= */}
      <section className="numbers" id="numbers">
        <div className="numbers-label sr">The Compounding Advantage</div>
        <div className="numbers-grid">
          <div className="num-item sr">
            <div className="num-val c-cyan" style={{ fontFamily: "var(--font-display)" }} data-count={6}>0</div>
            <div className="num-title">Lifecycle stages</div>
            <div className="num-desc">Fully automated end-to-end</div>
          </div>
          <div className="num-item sr sr-d1">
            <div className="num-val c-violet" style={{ fontFamily: "var(--font-display)" }} data-count={100} data-suf="+">0</div>
            <div className="num-title">AI agents</div>
            <div className="num-desc">Specialized across the pipeline</div>
          </div>
          <div className="num-item sr sr-d2">
            <div className="num-val c-teal" style={{ fontFamily: "var(--font-display)" }} data-count={1000} data-suf="s">0</div>
            <div className="num-title">Strategies per cycle</div>
            <div className="num-desc">Tested and validated</div>
          </div>
          <div className="num-item sr sr-d3">
            <div className="num-val c-blue" style={{ fontFamily: "var(--font-display)" }}>2.1</div>
            <div className="num-title">Sharpe Ratio</div>
            <div className="num-desc">In 2023-24 Backtest</div>
          </div>
          <div className="num-item sr sr-d4">
            <div className="num-val c-pink" style={{ fontFamily: "var(--font-display)" }} data-count={24}>0</div>
            <div className="num-title">Hours a day</div>
            <div className="num-desc">Recursive optimization never stops</div>
          </div>
          <div className="num-item sr sr-d5">
            <div className="num-val c-cyan" style={{ fontFamily: "var(--font-display)" }}>13%</div>
            <div className="num-title">Returns</div>
            <div className="num-desc">2024-25 (vs 9% Benchmark)</div>
          </div>
        </div>
      </section>

      {/* ======= EDGE ======= */}
      <section className="edge" id="edge">
        <div className="edge-header">
          <h2 className="sr" style={{ fontFamily: "var(--font-display)" }}>
            The moat is{" "}
            <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 300 }}>
              the full lifecycle.
            </span>
          </h2>
        </div>
        <div className="edge-list sr sr-d1">
          <div className="edge-item">
            <p className="edge-them">Others use AI for a single step in the quant workflow.</p>
            <p className="edge-us" style={{ fontFamily: "var(--font-display)" }}>
              We automate <span className="glow">the entire lifecycle.</span>
            </p>
          </div>
          <div className="edge-item">
            <p className="edge-them">Traditional quant teams iterate weekly at best.</p>
            <p className="edge-us" style={{ fontFamily: "var(--font-display)" }}>
              Our pipeline runs <span className="glow">recursively, 24/7.</span>
            </p>
          </div>
          <div className="edge-item">
            <p className="edge-them">AI tools without quant infrastructure are just toys.</p>
            <p className="edge-us" style={{ fontFamily: "var(--font-display)" }}>
              Our agents have <span className="glow">authentic algorithmic resources.</span>
            </p>
          </div>
          <div className="edge-item">
            <p className="edge-them">One-shot optimization can&apos;t adapt to market shifts.</p>
            <p className="edge-us" style={{ fontFamily: "var(--font-display)" }}>
              RL-controlled agents <span className="glow">learn and adapt continuously.</span>
            </p>
          </div>
        </div>
      </section>

      {/* ======= SCIENCE ======= */}
      <section className="science" id="science">
        <div className="science-header">
          <h2 className="sr" style={{ fontFamily: "var(--font-display)" }}>Every claim, peer-reviewed.</h2>
          <p className="sr sr-d1">
            Our architecture is built on research with thousands of citations and validated results.
          </p>
        </div>

        <div className="citations sr sr-d2">
          <div className="cite">
            <div className="cite-stat c-cyan" style={{ fontFamily: "var(--font-display)" }}>IISc</div>
            <div className="cite-name">SOTA Research</div>
            <div className="cite-body">Implemented algorithms from recent IISc reinforcement learning workshop.</div>
            <div className="cite-tag">Reinforcement Learning</div>
          </div>
          <div className="cite">
            <div className="cite-stat c-violet" style={{ fontFamily: "var(--font-display)" }}>IISER</div>
            <div className="cite-name">Academic Partnership</div>
            <div className="cite-body">Research project with 2 IISER Professors (Quant Finance & ML).</div>
            <div className="cite-tag">Multi-Agent Systems</div>
          </div>
          <div className="cite">
            <div className="cite-stat c-pink" style={{ fontFamily: "var(--font-display)" }}>HPC</div>
            <div className="cite-name">Infrastructure</div>
            <div className="cite-body">Powered by IISER compute cluster for testing agentic layers.</div>
            <div className="cite-tag">GPU Acceleration</div>
          </div>
          <div className="cite">
            <div className="cite-stat c-teal" style={{ fontFamily: "var(--font-display)" }}>Genetic</div>
            <div className="cite-name">Optimization</div>
            <div className="cite-body">Coordination and optimization primarily driven by genetic algorithms.</div>
            <div className="cite-tag">Agentic Optimization</div>
          </div>
        </div>
      </section>

      {/* ======= FOUNDERS ======= */}
      <section className="founders" id="founders">
        <div className="founders-header">
          <h2 className="sr" style={{ fontFamily: "var(--font-display)" }}>The team.</h2>
        </div>
        <div className="founders-list">
          <div className="founder sr">
            <div className="founder-avatar" style={{ fontFamily: "var(--font-serif)" }}>S</div>
            <div className="founder-info">
              <div className="founder-name" style={{ fontFamily: "var(--font-display)" }}>Sriram</div>
              <div className="founder-role">Co-Founder &middot; Agentic AI</div>
            </div>
            <div className="founder-cred">
              3rd year IISER. Built a portfolio ML system that outperformed Indian mutual funds in one month.
            </div>
          </div>
          <div className="founder sr sr-d1">
            <div className="founder-avatar" style={{ fontFamily: "var(--font-serif)" }}>V</div>
            <div className="founder-info">
              <div className="founder-name" style={{ fontFamily: "var(--font-display)" }}>Vivek</div>
              <div className="founder-role">Co-Founder &middot; ML Research</div>
            </div>
            <div className="founder-cred">
              4th year IISER. Stochastic control + ML research. Regime detection and RL optimization.
            </div>
          </div>
          <div className="founder sr sr-d2">
            <div className="founder-avatar" style={{ fontFamily: "var(--font-serif)" }}>R</div>
            <div className="founder-info">
              <div className="founder-name" style={{ fontFamily: "var(--font-display)" }}>Ranjit</div>
              <div className="founder-role">Co-Founder &middot; Production Systems</div>
            </div>
            <div className="founder-cred">
              Ex-YC-backed company + HSBC portfolio management. Production infrastructure specialist.
            </div>
          </div>
        </div>
      </section>

      {/* ======= CTA ======= */}
      <section className="cta-section" id="cta">
        <h2 className="sr" style={{ fontFamily: "var(--font-serif)" }}>
          Stratospheric returns<br />via AI.
        </h2>
        <p className="cta-sub sr sr-d1">
          Join the waitlist. Be early to the future of quantitative finance.
        </p>
        <form className="cta-form sr sr-d2" onSubmit={handleCta}>
          <input type="email" className="cta-input" placeholder="you@email.com" required />
          <button type="submit" className="cta-btn">Join</button>
        </form>
        <p className="cta-proof sr sr-d3">Validated by academic and industry experts.</p>
      </section>

      {/* ======= FOOTER ======= */}
      <footer>
        <span>&copy; 2026 Stratovai. Strategy at scale.</span>
        <div className="footer-links">
          <a href="#">Twitter</a>
          <a href="#">LinkedIn</a>
          <a href="#">GitHub</a>
          <a href="#">Privacy</a>
        </div>
      </footer>
    </>
  );
}
