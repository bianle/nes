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
export function PixelCartridgeLoader({
  className,
  animate = true,
}: IconProps & { animate?: boolean }) {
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
      <g className={animate ? 'cartridge-insert' : undefined}>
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

/** 关于页插图：小朋友坐在电视前打红白机 */
export function PixelKidGaming({ className }: IconProps) {
  const SKIN = '#f2c9a5'
  const BLUE = '#4f5d86'
  const BLUE_DARK = '#3d496d'
  const FLOOR = '#ead7b4'
  const FLOOR_DARK = '#d2b78b'
  const SCREEN = '#7c76d8'
  return (
    <svg
      viewBox="0 0 48 30"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden
    >
      {/* 地板 */}
      <rect x="2" y="26" width="44" height="2" fill={FLOOR} />
      <rect x="4" y="28" width="40" height="1" fill={FLOOR_DARK} />
      {/* 天线（向外张开） */}
      <rect x="33" y="6" width="1" height="1" fill={DARK} />
      <rect x="34" y="7" width="1" height="1" fill={DARK} />
      <rect x="35" y="8" width="1" height="1" fill={DARK} />
      <rect x="36" y="9" width="1" height="1" fill={DARK} />
      <rect x="37" y="10" width="1" height="1" fill={DARK} />
      <rect x="42" y="6" width="1" height="1" fill={DARK} />
      <rect x="41" y="7" width="1" height="1" fill={DARK} />
      <rect x="40" y="8" width="1" height="1" fill={DARK} />
      <rect x="39" y="9" width="1" height="1" fill={DARK} />
      <rect x="38" y="10" width="1" height="1" fill={DARK} />
      {/* 电视：左侧画面，右侧上下两个旋钮 */}
      <rect x="29" y="11" width="18" height="1" fill={DARK} />
      <rect x="29" y="12" width="1" height="11" fill={DARK} />
      <rect x="46" y="12" width="1" height="11" fill={DARK} />
      <rect x="29" y="23" width="18" height="1" fill={DARK} />
      <rect x="31" y="24" width="14" height="1" fill={DARK} />
      <rect x="30" y="12" width="16" height="11" fill={CREAM} />
      {/* 电视屏幕（无黑框） */}
      <rect x="31" y="13" width="10" height="9" fill={SCREEN} />
      <rect x="31" y="20" width="10" height="1" fill={RED} />
      <rect x="35" y="18" width="2" height="2" fill={CREAM} />
      <rect x="35" y="18" width="1" height="1" fill={RED} />
      <rect x="38" y="16" width="1" height="2" fill="#d19a2e" />
      <rect x="32" y="15" width="1" height="1" fill={CREAM} />
      {/* 上下两个旋钮 */}
      <rect x="42" y="14" width="2" height="2" fill={DARK} />
      <rect x="43" y="15" width="1" height="1" fill="#d19a2e" />
      <rect x="42" y="18" width="2" height="2" fill={DARK} />
      <rect x="43" y="19" width="1" height="1" fill="#d19a2e" />
      {/* 电视脚 */}
      <rect x="31" y="25" width="2" height="1" fill={DARK} />
      <rect x="43" y="25" width="2" height="1" fill={DARK} />
      {/* 红白机 */}
      <rect x="22" y="21" width="7" height="1" fill={RED} />
      <rect x="22" y="22" width="7" height="3" fill={CREAM} />
      <rect x="22" y="24" width="7" height="1" fill={DARK} />
      <rect x="24" y="22" width="3" height="1" fill={DARK} />
      <rect x="23" y="23" width="1" height="1" fill="#d19a2e" />
      {/* 手柄线 */}
      <rect x="20" y="20" width="1" height="1" fill={DARK} />
      <rect x="21" y="21" width="1" height="1" fill={DARK} />
      <rect x="21" y="22" width="1" height="1" fill={DARK} />
      {/* 小朋友：裤子 */}
      <rect x="9" y="20" width="6" height="2" fill={BLUE} />
      <rect x="7" y="22" width="9" height="2" fill={BLUE} />
      <rect x="5" y="23" width="6" height="2" fill={BLUE} />
      <rect x="8" y="25" width="7" height="1" fill={BLUE_DARK} />
      <rect x="15" y="23" width="3" height="2" fill={BLUE} />
      <rect x="17" y="24" width="2" height="1" fill={CREAM} />
      {/* 身体 */}
      <rect x="9" y="16" width="5" height="1" fill={RED} />
      <rect x="7" y="17" width="9" height="4" fill={RED} />
      <rect x="8" y="21" width="7" height="1" fill={RED} />
      {/* 手臂 */}
      <rect x="14" y="17" width="3" height="3" fill={RED} />
      <rect x="17" y="18" width="3" height="2" fill={SKIN} />
      {/* 手柄 */}
      <rect x="18" y="18" width="5" height="2" fill={DARK} />
      <rect x="19" y="18" width="1" height="1" fill="#d19a2e" />
      <rect x="21" y="19" width="1" height="1" fill={CREAM} />
      {/* 头部（小平头） */}
      <rect x="8" y="8" width="6" height="1" fill={DARK} />
      <rect x="8" y="9" width="5" height="1" fill={DARK} />
      <rect x="8" y="10" width="2" height="1" fill={DARK} />
      <rect x="8" y="11" width="2" height="1" fill={DARK} />
      <rect x="8" y="12" width="1" height="1" fill={DARK} />
      <rect x="13" y="9" width="1" height="1" fill={SKIN} />
      <rect x="10" y="10" width="4" height="3" fill={SKIN} />
      <rect x="9" y="12" width="1" height="1" fill={SKIN} />
      <rect x="14" y="11" width="1" height="2" fill={SKIN} />
      <rect x="10" y="13" width="4" height="1" fill={SKIN} />
      <rect x="11" y="14" width="3" height="1" fill={SKIN} />
      <rect x="11" y="15" width="3" height="1" fill={SKIN} />
      <rect x="12" y="11" width="1" height="1" fill={DARK} />
      <rect x="13" y="13" width="1" height="1" fill={RED} />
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

/** 像素放大镜（搜索） */
export function PixelSearch({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 12 12"
      className={className}
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden
    >
      <rect x="3" y="1" width="4" height="1" />
      <rect x="2" y="2" width="1" height="1" />
      <rect x="7" y="2" width="1" height="1" />
      <rect x="1" y="3" width="1" height="3" />
      <rect x="8" y="3" width="1" height="3" />
      <rect x="2" y="6" width="1" height="1" />
      <rect x="7" y="6" width="1" height="1" />
      <rect x="3" y="7" width="4" height="1" />
      <rect x="7" y="8" width="2" height="1" />
      <rect x="8" y="9" width="2" height="1" />
      <rect x="9" y="10" width="2" height="1" />
      <rect x="10" y="11" width="2" height="1" />
    </svg>
  )
}

/** 像素扬声器（开启） */
export function PixelVolumeOn({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 12 12"
      className={className}
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden
    >
      {/* 喇叭箱体 + 锥面 */}
      <rect x="1" y="4" width="2" height="4" />
      <rect x="3" y="4" width="3" height="4" />
      <rect x="4" y="3" width="2" height="1" />
      <rect x="5" y="2" width="1" height="1" />
      <rect x="4" y="8" width="2" height="1" />
      <rect x="5" y="9" width="1" height="1" />
      {/* 内圈声波 */}
      <rect x="7" y="4" width="1" height="1" />
      <rect x="8" y="5" width="1" height="2" />
      <rect x="7" y="7" width="1" height="1" />
      {/* 外圈声波 */}
      <rect x="9" y="3" width="1" height="1" />
      <rect x="10" y="4" width="1" height="4" />
      <rect x="9" y="8" width="1" height="1" />
    </svg>
  )
}

/** 像素扬声器（静音） */
export function PixelVolumeOff({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 12 12"
      className={className}
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden
    >
      {/* 喇叭箱体 + 锥面 */}
      <rect x="1" y="4" width="2" height="4" />
      <rect x="3" y="4" width="3" height="4" />
      <rect x="4" y="3" width="2" height="1" />
      <rect x="5" y="2" width="1" height="1" />
      <rect x="4" y="8" width="2" height="1" />
      <rect x="5" y="9" width="1" height="1" />
      {/* 叉号 */}
      <rect x="7" y="4" width="1" height="1" />
      <rect x="8" y="5" width="1" height="1" />
      <rect x="9" y="6" width="1" height="1" />
      <rect x="10" y="7" width="1" height="1" />
      <rect x="10" y="4" width="1" height="1" />
      <rect x="9" y="5" width="1" height="1" />
      <rect x="8" y="6" width="1" height="1" />
      <rect x="7" y="7" width="1" height="1" />
    </svg>
  )
}

/** 像素外链箭头 */
export function PixelExternalLink({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 12 12"
      className={className}
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden
    >
      {/* 外框（右上角留缺口） */}
      <rect x="1" y="3" width="4" height="1" />
      <rect x="1" y="4" width="1" height="6" />
      <rect x="1" y="10" width="8" height="1" />
      <rect x="8" y="8" width="1" height="2" />
      {/* 箭头 */}
      <rect x="4" y="7" width="1" height="1" />
      <rect x="5" y="6" width="1" height="1" />
      <rect x="6" y="5" width="1" height="1" />
      <rect x="7" y="4" width="1" height="1" />
      <rect x="8" y="3" width="1" height="1" />
      <rect x="9" y="2" width="1" height="1" />
      <rect x="8" y="1" width="3" height="1" />
      <rect x="10" y="1" width="1" height="3" />
    </svg>
  )
}
