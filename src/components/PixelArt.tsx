type IconProps = {
  className?: string
}

const RED = '#c8322b'
const CREAM = '#fff3df'
const DARK = '#2a1a12'

/** 像素风红白机手柄图标 */
export function PixelPadIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 10"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden
    >
      <rect x="2" y="0" width="12" height="1" fill={CREAM} />
      <rect x="1" y="1" width="14" height="8" fill={CREAM} />
      <rect x="2" y="9" width="12" height="1" fill={CREAM} />
      <rect x="2" y="1" width="12" height="7" fill={RED} />
      <rect x="1" y="2" width="14" height="5" fill={RED} />
      {/* 十字方向键 */}
      <rect x="4" y="4" width="1" height="3" fill={CREAM} />
      <rect x="3" y="5" width="3" height="1" fill={CREAM} />
      {/* Select / Start */}
      <rect x="7" y="6" width="2" height="1" fill={CREAM} opacity="0.7" />
      <rect x="10" y="6" width="2" height="1" fill={CREAM} opacity="0.7" />
      {/* A / B */}
      <rect x="11" y="3" width="2" height="2" fill={CREAM} />
      <rect x="13" y="4" width="1" height="1" fill="#e3ad4b" />
    </svg>
  )
}

/** 像素风蘑菇（红白机经典元素） */
export function PixelMushroom({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 12 12"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden
    >
      <rect x="4" y="0" width="4" height="1" fill={RED} />
      <rect x="2" y="1" width="8" height="1" fill={RED} />
      <rect x="1" y="2" width="10" height="3" fill={RED} />
      <rect x="2" y="2" width="2" height="1" fill={CREAM} />
      <rect x="8" y="2" width="2" height="1" fill={CREAM} />
      <rect x="5" y="3" width="2" height="2" fill={CREAM} />
      <rect x="0" y="5" width="12" height="1" fill={DARK} />
      <rect x="2" y="6" width="8" height="1" fill={CREAM} />
      <rect x="2" y="7" width="8" height="3" fill={CREAM} />
      <rect x="4" y="7" width="1" height="2" fill={DARK} />
      <rect x="7" y="7" width="1" height="2" fill={DARK} />
      <rect x="1" y="10" width="10" height="1" fill={DARK} />
    </svg>
  )
}

/** 加载占位：像素卡带插入红白机 */
export function PixelCartridgeLoader({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden
    >
      {/* 机身 */}
      <rect x="4" y="16" width="24" height="1" fill={CREAM} />
      <rect x="3" y="17" width="26" height="1" fill={CREAM} />
      <rect x="2" y="18" width="28" height="9" fill={CREAM} />
      <rect x="4" y="27" width="24" height="1" fill={DARK} />
      <rect x="6" y="28" width="4" height="1" fill={DARK} />
      <rect x="22" y="28" width="4" height="1" fill={DARK} />
      {/* 红色顶板与插槽 */}
      <rect x="5" y="14" width="22" height="4" fill={RED} />
      <rect x="4" y="15" width="24" height="2" fill={RED} />
      <rect x="10" y="14" width="12" height="1" fill={DARK} />
      {/* 卡带：实际红白机卡带约 63×76mm，宽约为机身 42% */}
      <g className="cartridge-insert">
        <rect x="11" y="3" width="10" height="1" fill={DARK} />
        <rect x="10" y="4" width="12" height="14" fill={RED} />
        <rect x="11" y="6" width="10" height="7" fill={CREAM} />
        <rect x="12" y="7" width="8" height="1" fill={RED} />
        <rect x="13" y="10" width="6" height="1" fill="#d19a2e" />
        <rect x="11" y="14" width="10" height="2" fill="#d19a2e" />
      </g>
      {/* 插槽前唇 */}
      <rect x="9" y="15" width="14" height="2" fill={RED} />
      <rect x="10" y="15" width="12" height="1" fill={DARK} />
      {/* 电源灯 */}
      <rect x="5" y="20" width="2" height="2" fill="#d19a2e" />
    </svg>
  )
}

/** 像素星星点缀 */
export function PixelStar({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 7 7"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden
    >
      <rect x="3" y="0" width="1" height="7" fill="currentColor" />
      <rect x="0" y="3" width="7" height="1" fill="currentColor" />
      <rect x="2" y="2" width="3" height="3" fill="currentColor" />
    </svg>
  )
}
