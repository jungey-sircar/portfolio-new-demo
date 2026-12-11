import React from 'react';
import type { ResearchArtKind } from '@/data/projects';

const ART_CLASS_MAP: Record<ResearchArtKind, string> = {
  federated: 'research-art--federated',
  forecasting: 'research-art--forecasting',
  provenance: 'research-art--provenance',
  arm: 'research-art--arm',
  swarm: 'research-art--swarm',
  flight: 'research-art--flight',
};

export function ResearchArt({ kind }: { kind: ResearchArtKind }) {
  return (
    <div
      className={`project-card__image project-card__placeholder project-card__image--research research-art ${ART_CLASS_MAP[kind]}`}
      aria-hidden="true"
    >
      <span className="research-thumb__grid" />
      {kind === 'federated' && (
        <svg className="research-art__svg" viewBox="0 0 200 120" focusable="false">
          <path
            className="rt-faint"
            d="M40 82 L100 41 M80 82 L100 41 M120 82 L100 41 M160 82 L100 41"
          />
          <path className="rt-fl__update" pathLength={1} d="M40 82 L100 41" />
          <path className="rt-fl__update rt-fl__update--2" pathLength={1} d="M120 82 L100 41" />
          <path className="rt-fl__update rt-fl__update--3" pathLength={1} d="M80 82 L100 41" />
          <path className="rt-fl__update rt-fl__update--4" pathLength={1} d="M160 82 L100 41" />
          <circle className="rt-fl__aggregate" cx={100} cy={30} r={11} />
          <circle className="rt-line rt-fill-dark" cx={100} cy={30} r={11} />
          <path className="rt-faint" d="M95 34 L100 25.5 L105 34 Z" />
          <circle className="rt-dot" cx={100} cy={25.5} r={1.7} />
          <circle className="rt-dot" cx={95} cy={34} r={1.7} />
          <circle className="rt-dot" cx={105} cy={34} r={1.7} />
          <circle className="rt-fl__noise" cx={40} cy={91.5} r={14} />
          <rect className="rt-line rt-fill-dark" x={34} y={82} width={12} height={19} rx={2.5} />
          <line className="rt-faint" x1={38} y1={97.5} x2={42} y2={97.5} />
          <circle className="rt-fl__noise" cx={80} cy={91.5} r={14} />
          <rect className="rt-line rt-fill-dark" x={74} y={82} width={12} height={19} rx={2.5} />
          <line className="rt-faint" x1={78} y1={97.5} x2={82} y2={97.5} />
          <circle className="rt-fl__noise" cx={120} cy={91.5} r={14} />
          <rect className="rt-line rt-fill-dark" x={114} y={82} width={12} height={19} rx={2.5} />
          <line className="rt-faint" x1={118} y1={97.5} x2={122} y2={97.5} />
          <circle className="rt-fl__noise" cx={160} cy={91.5} r={14} />
          <rect className="rt-line rt-fill-dark" x={154} y={82} width={12} height={19} rx={2.5} />
          <line className="rt-faint" x1={158} y1={97.5} x2={162} y2={97.5} />
        </svg>
      )}

      {kind === 'forecasting' && (
        <svg className="research-art__svg" viewBox="0 0 200 120" focusable="false">
          <line className="rt-faint" x1={24} y1={100} x2={176} y2={100} />
          <line className="rt-forecast__now" x1={100} y1={16} x2={100} y2={100} />
          <path className="rt-forecast__band" d="M100 56 L176 30 L176 80 Z" />
          <path className="rt-forecast__mean" d="M100 56 L176 55" />
          <path
            className="rt-line"
            d="M24 72 L34 64 L44 70 L54 58 L64 64 L74 54 L84 60 L94 52 L100 56"
          />
          <path
            className="rt-forecast__actual"
            pathLength={1}
            d="M100 56 L112 52 L124 55 L132 48 L138 24 L144 50 L156 53 L168 49 L176 52"
          />
          <g className="rt-forecast__anomaly">
            <circle className="rt-forecast__ring" cx={138} cy={24} r={7} />
            <circle className="rt-dot" cx={138} cy={24} r={2.4} />
          </g>
        </svg>
      )}

      {kind === 'provenance' && (
        <svg className="research-art__svg" viewBox="0 0 200 120" focusable="false">
          <path className="rt-line" d="M34 37 H40 M54 37 H60" />
          <rect className="rt-line rt-fill-dark" x={20} y={30} width={14} height={14} rx={2} />
          <rect className="rt-line rt-fill-dark" x={40} y={30} width={14} height={14} rx={2} />
          <rect className="rt-line rt-fill-dark" x={60} y={30} width={14} height={14} rx={2} />
          <circle className="rt-dot rt-chain__model" cx={67} cy={37} r={2.4} />
          <path className="rt-chain__relay" d="M74 37 C104 37 96 85 126 85" />
          <path
            className="rt-chain__token"
            pathLength={1}
            d="M74 37 C104 37 96 85 126 85"
          />
          <g className="rt-chain__zk">
            <rect
              className="rt-line rt-fill-dark"
              x={94}
              y={55}
              width={12}
              height={12}
              rx={2}
              transform="rotate(45 100 61)"
            />
            <circle className="rt-dot" cx={100} cy={61} r={1.6} />
          </g>
          <path className="rt-line" d="M140 85 H146 M160 85 H166" />
          <rect className="rt-line rt-fill-dark" x={126} y={78} width={14} height={14} rx={2} />
          <rect className="rt-line rt-fill-dark" x={146} y={78} width={14} height={14} rx={2} />
          <rect className="rt-line rt-fill-dark" x={166} y={78} width={14} height={14} rx={2} />
          <path className="rt-chain__check" d="M129.5 85 L132 87.5 L136.5 82" />
        </svg>
      )}

      {kind === 'arm' && (
        <svg className="research-art__svg" viewBox="0 0 200 120" focusable="false">
          <line className="rt-faint" x1={18} y1={100.5} x2={182} y2={100.5} />
          <g className="rt-arm__target">
            <circle className="rt-cube" cx={114} cy={95.5} r={5} />
            <path
              className="rt-arm__bbox"
              d="M106 91 V87 H110 M118 87 H122 V91 M122 100 V104 H118 M110 104 H106 V100"
            />
          </g>
          <line className="rt-line" x1={38} y1={28} x2={38} y2={36} />
          <rect className="rt-line rt-fill-dark" x={22} y={36} width={32} height={64.5} rx={10} />
          <path className="rt-faint" d="M30 54 H46 M30 60 H46" />
          <rect className="rt-line rt-fill-dark" x={27} y={10} width={22} height={18} rx={7} />
          <line className="rt-arm__eye" x1={35} y1={19} x2={45} y2={19} />
          <g className="rt-arm__upper">
            <line className="rt-limb" x1={58} y1={44} x2={58} y2={80} />
            <line className="rt-limb-core" x1={58} y1={44} x2={58} y2={80} />
            <g className="rt-arm__fore">
              <line className="rt-limb" x1={58} y1={80} x2={92} y2={80} />
              <line className="rt-limb-core" x1={58} y1={80} x2={92} y2={80} />
              <g className="rt-arm__hand">
                <circle className="rt-cube rt-arm__held" cx={106} cy={80} r={5} />
                <line className="rt-line rt-arm__thumb" x1={96} y1={84.5} x2={101} y2={89} />
                <rect className="rt-line rt-fill-dark" x={91} y={75.5} width={10} height={9} rx={3} />
                <g className="rt-arm__fingers">
                  <line className="rt-line" x1={101} y1={77} x2={108} y2={77} />
                  <line className="rt-line" x1={101} y1={80} x2={109} y2={80} />
                  <line className="rt-line" x1={101} y1={83} x2={108} y2={83} />
                </g>
              </g>
              <circle className="rt-line rt-fill-dark" cx={92} cy={80} r={2.6} />
            </g>
            <circle className="rt-line rt-fill-dark" cx={58} cy={80} r={3.4} />
          </g>
          <circle className="rt-line rt-fill-dark" cx={58} cy={44} r={6} />
          <g className="rt-arm__voice rt-detail">
            <line className="rt-line" x1={58} y1={16} x2={58} y2={22} />
            <line className="rt-line" x1={62} y1={13} x2={62} y2={25} />
            <line className="rt-line" x1={66} y1={15} x2={66} y2={23} />
          </g>
        </svg>
      )}

      {kind === 'swarm' && (
        <svg className="research-art__svg" viewBox="0 0 200 120" focusable="false">
          <line className="rt-swarm__sweep rt-detail" x1={30} y1={14} x2={30} y2={110} />
          <g className="rt-swarm__links rt-swarm__links--a">
            <line className="rt-link" x1={100} y1={50} x2={54} y2={32} />
            <line className="rt-link" x1={100} y1={50} x2={146} y2={32} />
            <line className="rt-link" x1={100} y1={50} x2={64} y2={86} />
            <line className="rt-link" x1={100} y1={50} x2={136} y2={86} />
          </g>
          <g className="rt-swarm__links rt-swarm__links--b">
            <line className="rt-link" x1={54} y1={32} x2={146} y2={32} />
            <line className="rt-link" x1={54} y1={32} x2={64} y2={86} />
            <line className="rt-link" x1={54} y1={32} x2={136} y2={86} />
          </g>
          <g className="rt-swarm__ring">
            <circle className="rt-swarm__ring-pulse" cx={0} cy={0} r={13} />
          </g>
          <g transform="translate(100 50)">
            <g className="rt-bob rt-swarm__mother">
              <path className="rt-line" d="M-7 -7 L7 7 M-7 7 L7 -7" />
              <circle className="rt-line rt-fill-dark" cx={-7} cy={-7} r={3.8} />
              <circle className="rt-line rt-fill-dark" cx={7} cy={-7} r={3.8} />
              <circle className="rt-line rt-fill-dark" cx={-7} cy={7} r={3.8} />
              <circle className="rt-line rt-fill-dark" cx={7} cy={7} r={3.8} />
              <rect className="rt-line rt-fill-dark" x={-2.6} y={-2.6} width={5.2} height={5.2} rx={1} />
            </g>
          </g>
          <g transform="translate(54 32)">
            <g className="rt-bob rt-bob--2">
              <path className="rt-line" d="M-7 -7 L7 7 M-7 7 L7 -7" />
              <circle className="rt-line rt-fill-dark" cx={-7} cy={-7} r={3.8} />
              <circle className="rt-line rt-fill-dark" cx={7} cy={-7} r={3.8} />
              <circle className="rt-line rt-fill-dark" cx={-7} cy={7} r={3.8} />
              <circle className="rt-line rt-fill-dark" cx={7} cy={7} r={3.8} />
              <rect className="rt-line rt-fill-dark" x={-2.6} y={-2.6} width={5.2} height={5.2} rx={1} />
            </g>
          </g>
          <g transform="translate(146 32)">
            <g className="rt-bob rt-bob--3">
              <path className="rt-line" d="M-7 -7 L7 7 M-7 7 L7 -7" />
              <circle className="rt-line rt-fill-dark" cx={-7} cy={-7} r={3.8} />
              <circle className="rt-line rt-fill-dark" cx={7} cy={-7} r={3.8} />
              <circle className="rt-line rt-fill-dark" cx={-7} cy={7} r={3.8} />
              <circle className="rt-line rt-fill-dark" cx={7} cy={7} r={3.8} />
              <rect className="rt-line rt-fill-dark" x={-2.6} y={-2.6} width={5.2} height={5.2} rx={1} />
            </g>
          </g>
          <g transform="translate(64 86)">
            <g className="rt-bob rt-bob--4">
              <path className="rt-line" d="M-7 -7 L7 7 M-7 7 L7 -7" />
              <circle className="rt-line rt-fill-dark" cx={-7} cy={-7} r={3.8} />
              <circle className="rt-line rt-fill-dark" cx={7} cy={-7} r={3.8} />
              <circle className="rt-line rt-fill-dark" cx={-7} cy={7} r={3.8} />
              <circle className="rt-line rt-fill-dark" cx={7} cy={7} r={3.8} />
              <rect className="rt-line rt-fill-dark" x={-2.6} y={-2.6} width={5.2} height={5.2} rx={1} />
            </g>
          </g>
          <g transform="translate(136 86)">
            <g className="rt-bob rt-bob--5">
              <path className="rt-line" d="M-7 -7 L7 7 M-7 7 L7 -7" />
              <circle className="rt-line rt-fill-dark" cx={-7} cy={-7} r={3.8} />
              <circle className="rt-line rt-fill-dark" cx={7} cy={-7} r={3.8} />
              <circle className="rt-line rt-fill-dark" cx={-7} cy={7} r={3.8} />
              <circle className="rt-line rt-fill-dark" cx={7} cy={7} r={3.8} />
              <rect className="rt-line rt-fill-dark" x={-2.6} y={-2.6} width={5.2} height={5.2} rx={1} />
            </g>
          </g>
          <g className="rt-detail" transform="translate(170 104)">
            <path className="rt-line" d="M-2.5 0 H2.5 M0 -2.5 V2.5" />
            <circle className="rt-swarm__ping" cx={0} cy={0} r={6} />
          </g>
        </svg>
      )}

      {kind === 'flight' && (
        <svg className="research-art__svg" viewBox="0 0 200 120" focusable="false">
          <g className="rt-detail" transform="translate(30 24)">
            <g transform="rotate(-30)">
              <path className="rt-line" d="M-6 0 H-3.5 M3.5 0 H6" />
              <rect className="rt-line rt-fill-dark" x={-14} y={-2.6} width={8} height={5.2} rx={0.6} />
              <rect className="rt-line rt-fill-dark" x={6} y={-2.6} width={8} height={5.2} rx={0.6} />
              <rect className="rt-line rt-fill-dark" x={-3.5} y={-3.5} width={7} height={7} rx={1.2} />
              <path className="rt-faint" d="M-10 -2.6 V2.6 M10 -2.6 V2.6" />
            </g>
            <path className="rt-flight__wave" d="M10.97 0.77 A11 11 0 0 1 7.36 8.17" />
            <path className="rt-flight__wave rt-flight__wave--2" d="M16.96 1.19 A17 17 0 0 1 11.38 12.63" />
            <path className="rt-flight__wave rt-flight__wave--3" d="M22.94 1.6 A23 23 0 0 1 15.39 17.09" />
          </g>
          <g className="rt-flight__tether">
            <line className="rt-link" x1={96} y1={56} x2={122} y2={50} />
          </g>
          <g className="rt-flight__ghost">
            <g transform="translate(96 56)">
              <path className="rt-ghost" d="M-18 -12 L18 12 M-18 12 L18 -12" />
              <circle className="rt-ghost" cx={-18} cy={-12} r={8} />
              <circle className="rt-ghost" cx={18} cy={-12} r={8} />
              <circle className="rt-ghost" cx={-18} cy={12} r={8} />
              <circle className="rt-ghost" cx={18} cy={12} r={8} />
            </g>
          </g>
          <g transform="translate(96 56)">
            <g className="rt-bob">
              <circle className="rt-flight__alert" cx={0} cy={0} r={30} />
              <path className="rt-line" d="M-18 -12 L18 12 M-18 12 L18 -12" />
              <circle className="rt-line rt-fill-dark" cx={-18} cy={-12} r={8} />
              <circle className="rt-line rt-fill-dark" cx={18} cy={-12} r={8} />
              <circle className="rt-line rt-fill-dark" cx={-18} cy={12} r={8} />
              <circle className="rt-line rt-fill-dark" cx={18} cy={12} r={8} />
              <line className="rt-flight__blade" x1={-24} y1={-12} x2={-12} y2={-12} />
              <line className="rt-flight__blade" x1={12} y1={-12} x2={24} y2={-12} />
              <line className="rt-flight__blade" x1={-24} y1={12} x2={-12} y2={12} />
              <line className="rt-flight__blade" x1={12} y1={12} x2={24} y2={12} />
              <rect className="rt-line rt-fill-dark" x={-6} y={-6} width={12} height={12} rx={1.5} />
              <path
                className="rt-faint"
                d="M-9 -3 H-6 M-9 0 H-6 M-9 3 H-6 M6 -3 H9 M6 0 H9 M6 3 H9"
              />
            </g>
          </g>
          <g className="rt-detail">
            <path className="rt-faint" d="M142 84 V104 H188" />
            <line className="rt-flight__threshold" x1={142} y1={92} x2={188} y2={92} />
            <path
              className="rt-flight__score"
              pathLength={1}
              d="M142 103 C158 102.5 170 100 186 86"
            />
            <path className="rt-flight__flag" d="M184 72 L189 80 H179 Z M184 75.5 V77.5" />
          </g>
        </svg>
      )}
    </div>
  );
}
