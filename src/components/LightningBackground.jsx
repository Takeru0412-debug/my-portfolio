import Lightning from "./Lightning";

export default function LightningBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10">
      {/* 中央：一番強い赤 */}
      <div className="absolute inset-0 opacity-90">
        <Lightning
          hue={0}
          xOffset={0}
          speed={0.9}
          intensity={2.0}
          size={1.15}
          alpha={1.0}
        />
      </div>

      {/* 右：少しズラした赤 */}
      <div className="absolute inset-0 opacity-70">
        <Lightning
          hue={2}
          xOffset={0.4}
          speed={1.1}
          intensity={1.6}
          size={1.45}
          alpha={0.95}
        />
      </div>

      {/* 左：拡散用の赤 */}
      <div className="absolute inset-0 opacity-55">
        <Lightning
          hue={4}
          xOffset={-0.4}
          speed={0.8}
          intensity={1.4}
          size={1.6}
          alpha={0.9}
        />
      </div>

      {/* 暗幕（赤を殺さない薄さ） */}
      <div className="absolute inset-0 bg-[#07070b]/25" />
    </div>
  );
}
