export function LiquidBackground() {
  return (
    <div aria-hidden className="liquid-bg">
      {/* 顶部 + 底部柔光（纯 CSS，无 blur） */}
      <div className="liquid-overlay-top" />
      <div className="liquid-overlay-bottom" />
    </div>
  );
}
