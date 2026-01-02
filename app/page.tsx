"use client";

import { useEffect, ReactNode } from "react";

export default function HomePage() {
  useEffect(() => {
    const elements = document.querySelectorAll(".fade-up");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.2 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="bg-black text-white overflow-hidden">

      {/* ================= HERO ================= */}
      <section className="min-h-[90vh] flex items-center justify-center text-center px-6">
        <div className="max-w-5xl space-y-8">
          <p className="tracking-widest text-xs text-green-400">
            ROOTEDTECHIEHUB
          </p>

          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            We Simplify Cybersecurity —
            <span className="block text-green-500 glow">
              From Fundamentals to Real-World Practice
            </span>
          </h1>

          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Learn cybersecurity as a complete discipline — concepts, tools,
            workflows, ethics, and real-world security thinking.
          </p>

          <div className="flex gap-4 justify-center">
            <a className="btn-primary" href="/course">Explore Courses</a>
            <a className="btn-outline" href="/about">Learn More</a>
          </div>
        </div>
      </section>

      {/* ================= TRUST STRIP ================= */}
      <section className="py-20 border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          <TrustCard icon={<ShieldIcon />} title="Beginner Friendly" />
          <TrustCard icon={<TerminalIcon />} title="Concept + Tool Driven" />
          <TrustCard icon={<ScaleIcon />} title="Ethical & Legal" />
          <TrustCard icon={<GlobeIcon />} title="Real-World Focused" />
        </div>
      </section>

      {/* ================= TERMINAL ================= */}
      <section className="py-24 px-6 border-t border-gray-800">
        <div className="max-w-4xl mx-auto fade-up terminal">
          
          <span className="terminal-command metallic-red">
            $ whoami
          </span>
          <p className="text-gray-300">
            A learner who understands how cybersecurity actually works.
          </p>

          <span className="terminal-command metallic-red mt-4 block">
            $ philosophy
          </span>
          <p className="text-gray-300">
            Tools are powerful only when guided by understanding.
          </p>

          <span className="cursor">▮</span>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="py-24 border-t border-gray-800 text-center px-6">
        <div className="max-w-3xl mx-auto fade-up">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Stop Guessing. Start Understanding.
          </h2>
          <p className="text-gray-400 mb-8">
            Cybersecurity isn’t about memorizing commands —
            it’s about thinking correctly.
          </p>
          <a href="/course" className="btn-primary">
            Start Learning
          </a>
        </div>
      </section>

      {/* ================= STYLES ================= */}
      <style jsx>{`
        .fade-up {
          opacity: 0;
          transform: translateY(40px);
          transition: all 0.8s ease;
        }
        .fade-up.show {
          opacity: 1;
          transform: translateY(0);
        }

        .glow {
          text-shadow: 0 0 25px rgba(34,197,94,0.6);
        }

        .btn-primary {
          padding: 14px 28px;
          background: #16a34a;
          border-radius: 12px;
          font-weight: 600;
          transition: all 0.3s;
          box-shadow: 0 0 25px rgba(34,197,94,0.4);
        }
        .btn-primary:hover {
          box-shadow: 0 0 40px rgba(34,197,94,0.8);
        }

        .btn-outline {
          padding: 14px 28px;
          border: 1px solid #374151;
          border-radius: 12px;
        }

        .terminal {
          background: rgba(0,0,0,0.65);
          backdrop-filter: blur(14px);
          border: 1px solid #1f2937;
          border-radius: 18px;
          padding: 28px;
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        }

        /* ===== METALLIC RED EFFECT ===== */
        .metallic-red {
          font-weight: 700;
          letter-spacing: 0.5px;
          background: linear-gradient(
            135deg,
            #ff9a9a 0%,
            #ff3b3b 25%,
            #a80000 50%,
            #ff3b3b 75%,
            #ff9a9a 100%
          );
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          text-shadow:
            0 0 6px rgba(255, 60, 60, 0.35),
            0 0 14px rgba(120, 0, 0, 0.6);
        }

        .terminal-command {
          display: inline-block;
          margin-bottom: 6px;
        }

        .cursor {
          display: inline-block;
          margin-top: 6px;
          animation: blink 1s infinite;
        }

        @keyframes blink {
          50% { opacity: 0; }
        }
      `}</style>
    </main>
  );
}

/* ================= COMPONENTS ================= */

function TrustCard({ icon, title }: { icon: ReactNode; title: string }) {
  return (
    <div className="fade-up bg-black/50 backdrop-blur-lg border border-gray-800 rounded-2xl p-6 text-center hover:border-green-500 hover:shadow-[0_0_40px_rgba(34,197,94,0.4)] transition">
      <div className="flex justify-center mb-4">{icon}</div>
      <h4 className="font-semibold">{title}</h4>
    </div>
  );
}

/* ================= ICONS ================= */

function ShieldIcon() {
  return <svg className="w-10 h-10 text-green-500" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 3l8 4v5c0 5-3.5 9-8 10-4.5-1-8-5-8-10V7l8-4z"/></svg>;
}
function TerminalIcon() {
  return <svg className="w-10 h-10 text-green-500" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 5h16M7 9l3 3-3 3M13 15h4"/></svg>;
}
function ScaleIcon() {
  return <svg className="w-10 h-10 text-green-500" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 3v18M5 15l-3-5h6l-3 5zm14 0l-3-5h6l-3 5z"/></svg>;
}
function GlobeIcon() {
  return <svg className="w-10 h-10 text-green-500" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 0c3 3 3 15 0 20m0-20c-3 3-3 15 0 20M2 12h20"/></svg>;
}
