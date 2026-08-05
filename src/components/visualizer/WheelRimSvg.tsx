import type { WheelOption } from "@/lib/wheel-visualizer-data";

interface WheelRimSvgProps {
  wheel: WheelOption;
  size?: number;
  className?: string;
}

/** Single wheel/rim SVG — scales to any pixel size. */
export default function WheelRimSvg({ wheel, size = 120, className = "" }: WheelRimSvgProps) {
  const { colors, spokeStyle } = wheel;
  const cx = 60;
  const cy = 60;

  const spokes =
    spokeStyle === "5-spoke"
      ? Array.from({ length: 5 }, (_, i) => {
          const angle = -90 + i * 72;
          const rad = (angle * Math.PI) / 180;
          return (
            <line
              key={i}
              x1={cx}
              y1={cy}
              x2={cx + 38 * Math.cos(rad)}
              y2={cy + 38 * Math.sin(rad)}
              stroke={colors.rimAccent}
              strokeWidth={10}
              strokeLinecap="round"
            />
          );
        })
      : spokeStyle === "multi-spoke"
        ? Array.from({ length: 10 }, (_, i) => {
            const angle = -90 + i * 36;
            const rad = (angle * Math.PI) / 180;
            return (
              <line
                key={i}
                x1={cx + 12 * Math.cos(rad)}
                y1={cy + 12 * Math.sin(rad)}
                x2={cx + 40 * Math.cos(rad)}
                y2={cy + 40 * Math.sin(rad)}
                stroke={colors.rimAccent}
                strokeWidth={4}
                strokeLinecap="round"
              />
            );
          })
        : spokeStyle === "mesh"
          ? (
              <>
                {[0, 45, 90, 135].map((angle) => (
                    <ellipse
                      key={angle}
                      cx={cx}
                      cy={cy}
                      rx={38}
                      ry={14}
                      fill="none"
                      stroke={colors.rimAccent}
                      strokeWidth={3}
                      transform={`rotate(${angle} ${cx} ${cy})`}
                    />
                  ))}
              </>
            )
          : (
              <>
                <circle cx={cx} cy={cy} r={44} fill="none" stroke={colors.rimAccent} strokeWidth={6} />
                {Array.from({ length: 5 }, (_, i) => {
                  const angle = -90 + i * 72;
                  const rad = (angle * Math.PI) / 180;
                  return (
                    <line
                      key={i}
                      x1={cx + 18 * Math.cos(rad)}
                      y1={cy + 18 * Math.sin(rad)}
                      x2={cx + 32 * Math.cos(rad)}
                      y2={cy + 32 * Math.sin(rad)}
                      stroke={colors.rimAccent}
                      strokeWidth={6}
                      strokeLinecap="round"
                    />
                  );
                })}
              </>
            );

  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
    >
      {/* Tire */}
      <circle cx={cx} cy={cy} r={56} fill={colors.tire} stroke="#334155" strokeWidth={3} />
      <circle cx={cx} cy={cy} r={56} fill="none" stroke="#475569" strokeWidth={8} strokeDasharray="4 6" opacity={0.5} />
      {/* Rim barrel */}
      <circle cx={cx} cy={cy} r={48} fill={colors.rim} stroke={colors.rimAccent} strokeWidth={2} />
      {/* Spokes */}
      {spokes}
      {/* Lug holes */}
      {Array.from({ length: 5 }, (_, i) => {
        const angle = -90 + i * 72;
        const rad = (angle * Math.PI) / 180;
        return (
          <circle
            key={i}
            cx={cx + 22 * Math.cos(rad)}
            cy={cy + 22 * Math.sin(rad)}
            r={3}
            fill="#0f172a"
            stroke={colors.rimAccent}
            strokeWidth={1}
          />
        );
      })}
      <circle cx={cx} cy={cy} r={10} fill="#0f172a" stroke={colors.rimAccent} strokeWidth={2} />
      <circle cx={cx} cy={cy} r={4} fill={colors.rimAccent} />
    </svg>
  );
}
