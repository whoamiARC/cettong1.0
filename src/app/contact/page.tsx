import Link from "next/link";
import { QQGroup } from "@/components/qq-group";

export const metadata = { title: "使用帮助" };

export default function HelpPage() {
  return (
    <div className="animate-fade-in py-12">
      <div className="container mx-auto max-w-2xl px-4">
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-8">使用帮助</h1>
        <div className="glass-card rounded-2xl p-6 space-y-6">
          <section>
            <h2 className="font-semibold mb-2">如何找到试卷和答案？</h2>
            <p className="text-muted leading-relaxed">
              打开 <Link href="/library/cet4" className="text-primary underline">四级真题</Link> 或
              <Link href="/library/cet6" className="text-primary underline">六级真题</Link>，按考试年月和套次选择试卷。已收录的答案解析可在同一页下载。
            </p>
          </section>
          <section>
            <h2 className="font-semibold mb-2">听力播放不流畅怎么办？</h2>
            <p className="text-muted leading-relaxed">在试卷详情页找到听力音频，点击「下载 MP3」，保存后用本地播放器收听。</p>
          </section>
          <div className="rounded-xl bg-primary-soft p-4 text-center">
            <QQGroup />
            <p className="mt-1 text-sm text-muted">在 QQ 中搜索群号，和同学一起交流备考经验。</p>
          </div>
          <div className="flex flex-wrap gap-5 border-t border-border pt-5 text-sm text-primary">
            <Link href="/faq" className="hover:underline">常见问题</Link>
            <Link href="/privacy" className="hover:underline">隐私政策</Link>
            <Link href="/terms#copyright" className="hover:underline">版权说明</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
