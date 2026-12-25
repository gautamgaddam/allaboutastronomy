// Compact chapter illustrations. All symbols share the same optical centre.
export default function Emblem({ index }) {
  const tint = [
    "#88ceff",
    "#efb579",
    "#acbaff",
    "#d9ae88",
    "#ff9e35",
    "#6fd1ee",
  ][index];
  const id = "an-symbol-" + index;
  return (
    <svg
      viewBox="-32 -32 64 64"
      width="56"
      height="56"
      aria-hidden="true"
      style={{ color: tint }}
    >
      <defs>
        <radialGradient
          id={id}
          cx={index < 3 ? ".5" : ".32"}
          cy={index < 3 ? ".5" : ".28"}
          r=".7"
        >
          <stop stopColor="#fff4d8" />
          <stop offset=".38" stopColor={tint} />
          <stop offset="1" stopColor={index === 4 ? "#e04a0b" : "#10233f"} />
        </radialGradient>
      </defs>
      <g fill="none" stroke="currentColor" strokeWidth=".9">
        {index === 0 && (
          <>
            <path d="M-27 6 -12 -14 5 -5 21 -18 26 6 13 18 -4 12 -19 20 -27 6 5 -5 13 18 M-12 -14 -4 12 26 6 5 -5 -3 -24 -12 -14" />
            {[
              [-27, 6],
              [-12, -14],
              [5, -5],
              [21, -18],
              [26, 6],
              [13, 18],
              [-4, 12],
              [-19, 20],
              [-3, -24],
            ].map(([x, y], i) => (
              <circle
                key={x}
                cx={x}
                cy={y}
                r={i === 2 ? 3 : 1.8}
                fill="currentColor"
              />
            ))}
          </>
        )}
        {(index === 1 || index === 2) && (
          <g
            transform={
              index === 1
                ? "rotate(-32) scale(1 .55)"
                : "rotate(-16) scale(.93 .92)"
            }
          >
            <circle r="6" fill={"url(#" + id + ")"} />
            {Array.from({ length: 4 }, (_, i) => (
              <g key={i} transform={"rotate(" + 90 * i + ")"}>
                <path d="M0 5 C-8 7 -17 -6 -6 -14 Q9 -25 23 -6" />
                <path
                  opacity=".65"
                  strokeDasharray="1 2"
                  d="M0 7 C-8 10 -21 -5 -8 -16 Q12 -31 26 -6"
                />
              </g>
            ))}
            {index === 2 && <circle cx="14" cy="-10" r="2.4" fill="#ffd175" />}
          </g>
        )}
        {index === 3 && (
          <g transform="rotate(-28)">
            <circle r="6" fill={"url(#" + id + ")"} />
            {[13, 21, 30].map((r) => (
              <ellipse rx={r} ry={r * 0.5} key={r} />
            ))}
            <circle cx="20" cy="3" r="3" fill="currentColor" />
            <circle cx="-28" cy="-5" r="2" fill="currentColor" />
          </g>
        )}
        {index === 4 && (
          <>
            <circle r="25" strokeDasharray="1 3" strokeWidth="5" />
            <circle r="20" fill={"url(#" + id + ")"} />
          </>
        )}
        {index === 5 && (
          <>
            <circle r="21" fill={"url(#" + id + ")"} />
            <path
              d="M-8 -19 Q4 -14 0 -8 T-12 -1 L-15 5 -20 -2 M-4 19 -4 10 -10 3 0 1 5 7Z"
              fill="#244b59"
              stroke="none"
            />
            <path d="M0 0 16 -14 A21 21 0 0 1 7 20Z" fill="#ec723d" />
            <circle r="5" fill="#ffd08a" />
          </>
        )}
      </g>
    </svg>
  );
}
