export default function ElectricBorder({ children, className = "" }) {
  return (
    <div
      className={[
        "relative rounded-3xl p-[1px]",
        className,
      ].join(" ")}
    >
      {/* 電撃ライン（グラデが走る） */}
      <div
        className="absolute inset-0 rounded-3xl opacity-80"
        style={{
          background:
            "linear-gradient(90deg, rgba(255,40,40,0.0), rgba(255,40,40,0.9), rgba(255,40,40,0.0))",
          backgroundSize: "200% 100%",
          animation: "electricDash 1.2s linear infinite",
          filter: "drop-shadow(0 0 10px rgba(255,40,40,0.35))",
          maskImage:
            "linear-gradient(#000, #000) content-box, linear-gradient(#000, #000)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
          padding: 1,
        }}
      />
      {/* 本体 */}
      <div className="relative rounded-3xl">
        {children}
      </div>
    </div>
  );
}
