export default function AboutPage() {
  return (
    <div className="flex flex-1 flex-col px-4 pb-12 pt-5 text-left sm:px-5">
      <article className="mx-auto w-full max-w-[min(40rem,100%)]">
        <h1 className="mb-6 mt-0 text-2xl font-medium tracking-tight text-[var(--text-h)]">
          关于本站
        </h1>
        <p className="pixel-text m-0 mb-6 text-2xl leading-snug tracking-[0.02em] text-[var(--text-h)]">
          把红白机的那一小块时光，搬进浏览器里。
        </p>
        <div className="flex flex-col gap-4 text-xs leading-relaxed text-[var(--text)]">
          <p className="m-0">
            这是一个浏览器里的 NES 游戏角：用 jsnes 在本地跑起模拟，把一些愿意反复打开的老游戏像卡带架一样摆出来。
          </p>
          <p className="m-0">
            点开一盘，读取卡带、等待画面稳定、再正式开始，尽量留下一点当年插卡带的仪式感。
          </p>
          <p className="m-0">
            游玩不需要安装客户端或注册账号。电脑默认 WASD 移动、K / J 对应 A / B，也可以换成方向键或自己喜欢的键位；手机上直接使用屏幕下方的虚拟手柄，自定义键位会保存在本地。
          </p>
          <p className="m-0">
            它首先是留给自己的一小块角落。如果这些像素和 8-bit 旋律也曾出现在你的某段日子里，欢迎随手挑一盘，听听有没有熟悉的声音。
          </p>
          <p className="m-0 text-xs text-[var(--text-muted)]">
            本站仅供学习与交流；ROM 与商标权利归原作者及发行方所有。
          </p>
        </div>
      </article>
    </div>
  )
}
