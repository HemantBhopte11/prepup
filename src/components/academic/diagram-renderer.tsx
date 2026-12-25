import type { DiagramKind } from "@/types/academic";

interface DiagramRendererProps {
  kind: DiagramKind;
  title: string;
  caption: string;
}

export function DiagramRenderer({ kind, title, caption }: DiagramRendererProps) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]">
      <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-white px-4 py-2.5">
        <span className="font-display text-xs font-bold uppercase tracking-wider text-[#111B35]">
          Diagram · {title}
        </span>
        <span className="font-mono text-[11px] text-[#64748B]">Exam Figure</span>
      </div>

      <div className="flex justify-center overflow-x-auto bg-white p-4 sm:p-6">
        {renderDiagramSvg(kind)}
      </div>

      <figcaption className="border-t border-[#E2E8F0] px-4 py-2.5 text-xs text-[#475569]">
        {caption}
      </figcaption>
    </figure>
  );
}

function renderDiagramSvg(kind: DiagramKind) {
  switch (kind) {
    case "avl-rotations":
      return (
        <svg viewBox="0 0 640 190" className="h-auto w-full max-w-2xl" role="img" aria-label="AVL Tree LL and RR Rotation Diagram">
          {/* Left-Heavy Unbalanced */}
          <text x="85" y="20" textAnchor="middle" fill="#64748B" fontSize="11" fontWeight="600">
            LL Imbalance (BF = +2)
          </text>
          <line x1="110" y1="48" x2="75" y2="90" stroke="#94A3B8" strokeWidth="2" />
          <line x1="75" y1="90" x2="40" y2="134" stroke="#94A3B8" strokeWidth="2" />
          <circle cx="110" cy="48" r="17" fill="#FFF1F2" stroke="#E11D48" strokeWidth="2" />
          <text x="110" y="52" textAnchor="middle" fill="#9F1239" fontSize="12" fontWeight="700">30</text>
          <circle cx="75" cy="90" r="17" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2" />
          <text x="75" y="94" textAnchor="middle" fill="#111B35" fontSize="12" fontWeight="700">20</text>
          <circle cx="40" cy="134" r="17" fill="#F8FAFC" stroke="#111B35" strokeWidth="2" />
          <text x="40" y="138" textAnchor="middle" fill="#111B35" fontSize="12" fontWeight="700">10</text>

          {/* Arrow */}
          <path d="M165 90 H245" stroke="#4F46E5" strokeWidth="2.5" strokeDasharray="4 3" />
          <polygon points="245,84 257,90 245,96" fill="#4F46E5" />
          <text x="210" y="78" textAnchor="middle" fill="#4F46E5" fontSize="11" fontWeight="700">
            Right Rotate
          </text>

          {/* Balanced Result */}
          <text x="340" y="20" textAnchor="middle" fill="#047857" fontSize="11" fontWeight="600">
            Balanced AVL (BF = 0)
          </text>
          <line x1="340" y1="54" x2="295" y2="108" stroke="#94A3B8" strokeWidth="2" />
          <line x1="340" y1="54" x2="385" y2="108" stroke="#94A3B8" strokeWidth="2" />
          <circle cx="340" cy="54" r="18" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
          <text x="340" y="58" textAnchor="middle" fill="#065F46" fontSize="12" fontWeight="700">20</text>
          <circle cx="295" cy="108" r="17" fill="#F8FAFC" stroke="#111B35" strokeWidth="2" />
          <text x="295" y="112" textAnchor="middle" fill="#111B35" fontSize="12" fontWeight="700">10</text>
          <circle cx="385" cy="108" r="17" fill="#F8FAFC" stroke="#111B35" strokeWidth="2" />
          <text x="385" y="112" textAnchor="middle" fill="#111B35" fontSize="12" fontWeight="700">30</text>

          {/* LR Double Rotation summary */}
          <rect x="445" y="34" width="180" height="122" rx="12" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.5" />
          <text x="535" y="58" textAnchor="middle" fill="#111B35" fontSize="12" fontWeight="700">
            Double Rotations
          </text>
          <text x="462" y="84" fill="#4F46E5" fontSize="11" fontWeight="700">LR:</text>
          <text x="488" y="84" fill="#475569" fontSize="11">Left(child) + Right(Z)</text>
          <text x="462" y="110" fill="#4F46E5" fontSize="11" fontWeight="700">RL:</text>
          <text x="488" y="110" fill="#475569" fontSize="11">Right(child) + Left(Z)</text>
          <text x="462" y="138" fill="#64748B" fontSize="10">Height stays O(log n)</text>
        </svg>
      );

    case "stack-queue":
      return (
        <svg viewBox="0 0 600 170" className="h-auto w-full max-w-xl" role="img" aria-label="Infix to Postfix Stack Flow">
          <rect x="20" y="55" width="150" height="58" rx="10" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <text x="95" y="78" textAnchor="middle" fill="#64748B" fontSize="10" fontWeight="600">INFIX INPUT</text>
          <text x="95" y="98" textAnchor="middle" fill="#111B35" fontSize="13" fontWeight="700">A + B * C</text>

          <path d="M175 84 H235" stroke="#4F46E5" strokeWidth="2" />
          <polygon points="235,79 245,84 235,89" fill="#4F46E5" />

          <rect x="250" y="26" width="110" height="118" rx="10" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2" />
          <text x="305" y="48" textAnchor="middle" fill="#4338CA" fontSize="11" fontWeight="700">OPERATOR STACK</text>
          <rect x="270" y="62" width="70" height="24" rx="6" fill="#FFFFFF" stroke="#C7D2FE" />
          <text x="305" y="78" textAnchor="middle" fill="#111B35" fontSize="12" fontWeight="700">*</text>
          <rect x="270" y="94" width="70" height="24" rx="6" fill="#FFFFFF" stroke="#C7D2FE" />
          <text x="305" y="110" textAnchor="middle" fill="#111B35" fontSize="12" fontWeight="700">+</text>

          <path d="M365 84 H425" stroke="#4F46E5" strokeWidth="2" />
          <polygon points="425,79 435,84 425,89" fill="#4F46E5" />

          <rect x="440" y="55" width="145" height="58" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="512" y="78" textAnchor="middle" fill="#047857" fontSize="10" fontWeight="600">POSTFIX OUTPUT</text>
          <text x="512" y="98" textAnchor="middle" fill="#065F46" fontSize="13" fontWeight="700">A B C * +</text>
        </svg>
      );

    case "dijkstra-graph":
      return (
        <svg viewBox="0 0 600 185" className="h-auto w-full max-w-xl" role="img" aria-label="Dijkstra Weighted Graph Diagram">
          <line x1="90" y1="92" x2="230" y2="42" stroke="#4F46E5" strokeWidth="2.5" />
          <line x1="90" y1="92" x2="230" y2="142" stroke="#94A3B8" strokeWidth="2" />
          <line x1="230" y1="42" x2="390" y2="42" stroke="#4F46E5" strokeWidth="2.5" />
          <line x1="230" y1="142" x2="390" y2="42" stroke="#94A3B8" strokeWidth="2" />
          <line x1="390" y1="42" x2="510" y2="92" stroke="#4F46E5" strokeWidth="2.5" />
          <line x1="230" y1="142" x2="510" y2="92" stroke="#94A3B8" strokeWidth="2" />

          <text x="150" y="56" fill="#4338CA" fontSize="11" fontWeight="700">2</text>
          <text x="150" y="134" fill="#64748B" fontSize="11" fontWeight="700">6</text>
          <text x="310" y="34" fill="#4338CA" fontSize="11" fontWeight="700">3</text>
          <text x="305" y="102" fill="#64748B" fontSize="11" fontWeight="700">1</text>
          <text x="458" y="56" fill="#4338CA" fontSize="11" fontWeight="700">4</text>
          <text x="380" y="134" fill="#64748B" fontSize="11" fontWeight="700">5</text>

          <circle cx="90" cy="92" r="20" fill="#111B35" />
          <text x="90" y="96" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">A (0)</text>
          <circle cx="230" cy="42" r="20" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2" />
          <text x="230" y="46" textAnchor="middle" fill="#111B35" fontSize="12" fontWeight="700">B (2)</text>
          <circle cx="230" cy="142" r="20" fill="#F8FAFC" stroke="#64748B" strokeWidth="2" />
          <text x="230" y="146" textAnchor="middle" fill="#111B35" fontSize="12" fontWeight="700">C (6)</text>
          <circle cx="390" cy="42" r="20" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2" />
          <text x="390" y="46" textAnchor="middle" fill="#111B35" fontSize="12" fontWeight="700">D (5)</text>
          <circle cx="510" cy="92" r="20" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
          <text x="510" y="96" textAnchor="middle" fill="#065F46" fontSize="12" fontWeight="700">E (9)</text>
        </svg>
      );

    case "linked-list":
      return (
        <svg viewBox="0 0 600 150" className="h-auto w-full max-w-xl" role="img" aria-label="Doubly Linked List Nodes">
          <rect x="40" y="48" width="130" height="52" rx="8" fill="#FFFFFF" stroke="#111B35" strokeWidth="2" />
          <line x1="78" y1="48" x2="78" y2="100" stroke="#CBD5E1" />
          <line x1="132" y1="48" x2="132" y2="100" stroke="#CBD5E1" />
          <text x="105" y="79" textAnchor="middle" fill="#111B35" fontSize="13" fontWeight="700">10</text>

          <rect x="235" y="48" width="130" height="52" rx="8" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2" />
          <line x1="273" y1="48" x2="273" y2="100" stroke="#C7D2FE" />
          <line x1="327" y1="48" x2="327" y2="100" stroke="#C7D2FE" />
          <text x="300" y="79" textAnchor="middle" fill="#4338CA" fontSize="13" fontWeight="700">NEW (20)</text>

          <rect x="430" y="48" width="130" height="52" rx="8" fill="#FFFFFF" stroke="#111B35" strokeWidth="2" />
          <line x1="468" y1="48" x2="468" y2="100" stroke="#CBD5E1" />
          <line x1="522" y1="48" x2="522" y2="100" stroke="#CBD5E1" />
          <text x="495" y="79" textAnchor="middle" fill="#111B35" fontSize="13" fontWeight="700">30</text>

          <path d="M170 64 H230" stroke="#4F46E5" strokeWidth="2" />
          <polygon points="230,60 236,64 230,68" fill="#4F46E5" />
          <path d="M235 86 H175" stroke="#64748B" strokeWidth="2" />
          <polygon points="175,82 169,86 175,90" fill="#64748B" />

          <path d="M365 64 H425" stroke="#4F46E5" strokeWidth="2" />
          <polygon points="425,60 431,64 425,68" fill="#4F46E5" />
          <path d="M430 86 H370" stroke="#64748B" strokeWidth="2" />
          <polygon points="370,82 364,86 370,90" fill="#64748B" />
        </svg>
      );

    case "bst-traversal":
      return (
        <svg viewBox="0 0 560 180" className="h-auto w-full max-w-lg" role="img" aria-label="Binary Tree Reconstruction">
          <line x1="280" y1="40" x2="170" y2="92" stroke="#94A3B8" strokeWidth="2" />
          <line x1="280" y1="40" x2="390" y2="92" stroke="#94A3B8" strokeWidth="2" />
          <line x1="170" y1="92" x2="110" y2="144" stroke="#94A3B8" strokeWidth="2" />
          <line x1="170" y1="92" x2="225" y2="144" stroke="#94A3B8" strokeWidth="2" />
          <line x1="390" y1="92" x2="335" y2="144" stroke="#94A3B8" strokeWidth="2" />
          <line x1="390" y1="92" x2="450" y2="144" stroke="#94A3B8" strokeWidth="2" />

          {[
            { x: 280, y: 40, label: "A", root: true },
            { x: 170, y: 92, label: "B" },
            { x: 390, y: 92, label: "C" },
            { x: 110, y: 144, label: "D" },
            { x: 225, y: 144, label: "E" },
            { x: 335, y: 144, label: "F" },
            { x: 450, y: 144, label: "G" },
          ].map((node) => (
            <g key={node.label}>
              <circle
                cx={node.x}
                cy={node.y}
                r="17"
                fill={node.root ? "#4F46E5" : "#FFFFFF"}
                stroke={node.root ? "#4F46E5" : "#111B35"}
                strokeWidth="2"
              />
              <text
                x={node.x}
                y={node.y + 4}
                textAnchor="middle"
                fill={node.root ? "#FFFFFF" : "#111B35"}
                fontSize="12"
                fontWeight="700"
              >
                {node.label}
              </text>
            </g>
          ))}
        </svg>
      );

    case "divide-conquer":
      return (
        <svg viewBox="0 0 600 165" className="h-auto w-full max-w-xl" role="img" aria-label="Quick Sort Partition Flow">
          <rect x="180" y="20" width="240" height="36" rx="8" fill="#111B35" />
          <text x="300" y="42" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">
            Array [45, 23, 78, 12, 56, 9, 34]
          </text>
          <line x1="250" y1="56" x2="145" y2="92" stroke="#94A3B8" strokeWidth="2" />
          <line x1="350" y1="56" x2="455" y2="92" stroke="#94A3B8" strokeWidth="2" />
          <rect x="45" y="92" width="190" height="44" rx="8" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="1.5" />
          <text x="140" y="118" textAnchor="middle" fill="#4338CA" fontSize="12" fontWeight="700">
            Left &lt; Pivot [23, 12, 9]
          </text>
          <rect x="270" y="92" width="60" height="44" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
          <text x="300" y="118" textAnchor="middle" fill="#065F46" fontSize="12" fontWeight="700">
            34
          </text>
          <rect x="365" y="92" width="190" height="44" rx="8" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="1.5" />
          <text x="460" y="118" textAnchor="middle" fill="#4338CA" fontSize="12" fontWeight="700">
            Right &gt; Pivot [45, 78, 56]
          </text>
        </svg>
      );

    case "kmap-logic":
    case "dbms-normalization":
    default:
      return (
        <svg viewBox="0 0 600 130" className="h-auto w-full max-w-xl" role="img" aria-label="Structured Progression Diagram">
          {["1NF Atomic", "2NF No Partial FD", "3NF No Transitive FD", "BCNF Superkey Determinant"].map(
            (step, idx) => {
              const x = 20 + idx * 145;
              return (
                <g key={step}>
                  <rect
                    x={x}
                    y="38"
                    width="125"
                    height="52"
                    rx="10"
                    fill={idx === 3 ? "#EEF2FF" : "#FFFFFF"}
                    stroke={idx === 3 ? "#4F46E5" : "#111B35"}
                    strokeWidth="2"
                  />
                  <text
                    x={x + 62}
                    y="68"
                    textAnchor="middle"
                    fill="#111B35"
                    fontSize="10.5"
                    fontWeight="700"
                  >
                    {step}
                  </text>
                  {idx < 3 && (
                    <path d={`M${x + 126} 64 H${x + 143}`} stroke="#4F46E5" strokeWidth="2" />
                  )}
                </g>
              );
            }
          )}
        </svg>
      );
  }
}
