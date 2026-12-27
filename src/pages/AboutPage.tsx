import { PixelKidGaming } from '../components/PixelArt'

export default function AboutPage() {
  return (
    <div className="flex flex-1 flex-col px-4 pb-12 pt-5 text-left sm:px-5">
      <article className="mx-auto w-full max-w-[min(40rem,100%)]">
        <h1 className="mb-6 mt-0 text-2xl font-medium tracking-tight text-[var(--text-h)]">
          关于本站
        </h1>
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
          <p className="pixel-text m-0 min-w-0 flex-1 text-balance text-2xl leading-snug tracking-[0.02em] text-[var(--text-h)]">
            像素很小，却装下了整个夏天
          </p>
          <PixelKidGaming className="aspect-[48/30] w-48 shrink-0 sm:w-60" />
        </div>
        <div className="flex flex-col gap-4 text-xs leading-relaxed text-[var(--text)]">
          <p className="m-0">
            记忆里的红白机总带着一点声音：塑料外壳被按下时的轻响，卡带推入插槽时那一下妥帖的阻力，还有电视屏幕亮起前短暂的沙沙声。那时候的世界很小，小到一整个下午只够守着一个关卡；又很大，大到一枚隐藏蘑菇就足以通向另一片天地。
          </p>
          <p className="m-0">
            时间往前走，游戏机被收进柜子，卡带也渐渐不知所踪。可某些旋律一响起，手指仍会条件反射地去找那几个按键；闭上眼，方块砌成的天空和草地依旧清晰。旧东西没有消失，只是换了一种方式停在原地。
          </p>
          <p className="m-0">
            于是有了这一方小小的角落：把那些熟悉的卡带重新放回手边，让它们在浏览器里再一次亮起。按下电源，等一束光慢慢铺满屏幕，像翻开一本旧书前的停顿；不必郑重准备，想回来的时候，推开这扇门就好。
          </p>
          <p className="m-0">
            如果某个名字曾陪你度过一段无所事事的时光，不妨随手挑一盘。按下开始，让熟悉的 8-bit 声音带你回到那个还愿意为一次通关高兴很久的年纪。
          </p>
          <p className="m-0 text-xs text-[var(--text-muted)]">
            本站仅供学习与交流；ROM 与商标权利归原作者及发行方所有。
          </p>
        </div>
      </article>
    </div>
  )
}
