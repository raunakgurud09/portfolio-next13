import { links } from "@/data/link"

const STARS = [
  { cx: "8%",  cy: "12%", r: 1,   opacity: 0.9,  twinkle: false },
  { cx: "15%", cy: "35%", r: 1.5, opacity: 0.6,  twinkle: true  },
  { cx: "23%", cy: "8%",  r: 1,   opacity: 0.8,  twinkle: false },
  { cx: "31%", cy: "55%", r: 0.8, opacity: 0.5,  twinkle: true  },
  { cx: "38%", cy: "22%", r: 1.2, opacity: 0.7,  twinkle: false },
  { cx: "42%", cy: "72%", r: 1,   opacity: 0.6,  twinkle: true  },
  { cx: "50%", cy: "18%", r: 1.5, opacity: 0.9,  twinkle: false },
  { cx: "55%", cy: "45%", r: 0.8, opacity: 0.4,  twinkle: true  },
  { cx: "61%", cy: "30%", r: 1,   opacity: 0.7,  twinkle: false },
  { cx: "67%", cy: "65%", r: 1.2, opacity: 0.8,  twinkle: true  },
  { cx: "72%", cy: "10%", r: 0.8, opacity: 0.5,  twinkle: false },
  { cx: "78%", cy: "50%", r: 1.5, opacity: 0.6,  twinkle: true  },
  { cx: "84%", cy: "25%", r: 1,   opacity: 0.9,  twinkle: false },
  { cx: "89%", cy: "78%", r: 0.8, opacity: 0.4,  twinkle: true  },
  { cx: "93%", cy: "40%", r: 1.2, opacity: 0.7,  twinkle: false },
  { cx: "5%",  cy: "60%", r: 1,   opacity: 0.5,  twinkle: true  },
  { cx: "19%", cy: "82%", r: 1.5, opacity: 0.6,  twinkle: false },
  { cx: "45%", cy: "90%", r: 0.8, opacity: 0.4,  twinkle: true  },
  { cx: "70%", cy: "88%", r: 1,   opacity: 0.7,  twinkle: false },
  { cx: "96%", cy: "15%", r: 1.5, opacity: 0.8,  twinkle: true  },
]

function Starfield() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <svg width="100%" height="100%" aria-hidden="true">
        {STARS.map((s, i) => (
          <circle
            key={i}
            cx={s.cx}
            cy={s.cy}
            r={s.r}
            fill="white"
            opacity={s.opacity}
            style={s.twinkle ? {
              animation: `twinkle ${3 + (i % 3)}s ease-in-out infinite alternate`,
            } : undefined}
          />
        ))}
      </svg>
    </div>
  )
}

function VoyagerProbe() {
  return (
    <div
      className="absolute right-6 top-1/2 -translate-y-1/2 md:right-20 pointer-events-none"
      style={{ animation: "voyager-drift 20s ease-in-out infinite alternate" }}
    >
      <svg
        viewBox="0 0 200 200"
        width="140"
        height="140"
        fill="none"
        stroke="white"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-label="Voyager 1 probe illustration"
        className="opacity-60 md:opacity-70 md:w-[180px] md:h-[180px]"
      >
        {/* High-gain antenna dish rim */}
        <ellipse cx="100" cy="60" rx="52" ry="14" strokeWidth="1.5" />
        {/* Dish feed support strut */}
        <line x1="100" y1="60" x2="100" y2="85" strokeWidth="1" strokeOpacity="0.7" />
        {/* Feed horn */}
        <circle cx="100" cy="58" r="3" fill="white" stroke="none" />

        {/* Main bus body */}
        <rect x="86" y="85" width="28" height="20" strokeWidth="1.5" />

        {/* Magnetometer boom — long arm upper-left */}
        <line x1="86" y1="90" x2="20" y2="50" strokeWidth="1" strokeOpacity="0.8" />
        {/* Magnetometer sensor */}
        <circle cx="20" cy="50" r="2.5" fill="white" stroke="none" />

        {/* RTG power rods — lower-right, three lines fanning out */}
        <line x1="114" y1="100" x2="150" y2="92"  strokeWidth="2" />
        <line x1="114" y1="100" x2="152" y2="103" strokeWidth="2" />
        <line x1="114" y1="100" x2="150" y2="114" strokeWidth="2" />

        {/* Science instrument boom — lower-left */}
        <line x1="86" y1="100" x2="55" y2="130" strokeWidth="1" strokeOpacity="0.7" />
        {/* Sensor at end of science boom */}
        <circle cx="55" cy="130" r="1.5" fill="white" stroke="none" />

        {/* Gold record — small disc on left side of bus */}
        <circle cx="82" cy="95" r="5"  strokeWidth="1.5" />
        <circle cx="82" cy="95" r="2"  strokeWidth="1"   strokeOpacity="0.6" />
      </svg>
    </div>
  )
}

export default function Main() {
  return (
    <section className="relative w-full min-h-[85vh] flex items-center px-4 md:px-0 overflow-hidden">
      <Starfield />
      <VoyagerProbe />

      <div className="relative z-10 flex flex-col space-y-5 max-w-lg">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white">
          Raunak Gurud
        </h1>
        <p className="text-base md:text-lg text-white/50 font-light">
          Software engineer. Building products end-to-end.
        </p>
        <div className="flex items-center space-x-3 text-sm text-white/40">
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors duration-200"
          >
            GitHub
          </a>
          <span>·</span>
          <a
            href={links.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors duration-200"
          >
            Twitter
          </a>
          <span>·</span>
          <a
            href={links.linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors duration-200"
          >
            LinkedIn
          </a>
        </div>
      </div>

      <p className="absolute bottom-6 right-6 md:right-20 text-[10px] text-white/25 font-mono tracking-wider">
        Voyager 1 · 23.5B km from Earth
      </p>
    </section>
  )
}
