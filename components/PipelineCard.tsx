"use client";
import { useEffect, useState, useRef } from "react";

const stages = [
  { name: "Strategy Discovery", color: "var(--glow-cyan)" },
  { name: "Backtest & Validate", color: "var(--glow-violet)" },
  { name: "RL Optimization", color: "var(--glow-teal)" },
  { name: "Deploy & Learn", color: "var(--glow-pink)" },
];

export default function PipelineCard() {
  const [activeStage, setActiveStage] = useState(0);
  const [fills, setFills] = useState([0, 0, 0, 0]);
  const [cycleCount, setCycleCount] = useState(847);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    let stage = 0;
    let progress = 0;

    const tick = () => {
      progress += 2 + Math.random() * 3;
      if (progress >= 100) {
        progress = 100;
        setTimeout(() => {
          stage = (stage + 1) % 4;
          progress = 0;
          setActiveStage(stage);
          if (stage === 0) {
            setCycleCount((c) => c + 1);
          }
          setFills((prev) => {
            const next = [...prev];
            next[stage] = 0;
            return next;
          });
        }, 600);
      }
      setFills((prev) => {
        const next = [...prev];
        next[stage] = progress;
        return next;
      });
    };

    intervalRef.current = setInterval(tick, 200);
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return (
    <div className="pipeline-card">
      <div className="pc-header">
        <span className="pc-title">Recursive Pipeline</span>
        <span className="pc-live">
          <span className="pc-live-dot" />
          Cycle #{cycleCount}
        </span>
      </div>

      <div className="pc-stages">
        {stages.map((s, i) => (
          <div key={s.name} className={`pc-stage ${i === activeStage ? "active" : ""}`}>
            <div className="pc-stage-num">{i + 1}</div>
            <div className="pc-stage-info">
              <div className="pc-stage-name">{s.name}</div>
              <div className="pc-stage-bar">
                <div
                  className="pc-stage-fill"
                  style={{ width: `${i === activeStage ? fills[i] : i < activeStage ? 100 : 0}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="pc-metrics">
        <div className="pc-m">
          <div className="pc-m-val cyan">{cycleCount}</div>
          <div className="pc-m-label">Cycles Run</div>
        </div>
        <div className="pc-m">
          <div className="pc-m-val teal">24/7</div>
          <div className="pc-m-label">Uptime</div>
        </div>
        <div className="pc-m">
          <div className="pc-m-val violet">Recursive</div>
          <div className="pc-m-label">Loop Mode</div>
        </div>
      </div>
    </div>
  );
}
