import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="border-t border-primary/10 bg-background/80 backdrop-blur-sm py-12 relative overflow-hidden" dir="rtl">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-primary/5 blur-[120px] rounded-full" />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <span className="text-3xl font-heading font-black text-white tracking-wider">
                MAJAH<span className="text-primary text-glow">92</span>
              </span>
            </Link>
            <p className="text-muted-foreground font-arabic leading-relaxed max-w-sm">
              مجتمع خارج النطاق، حيث لا حدود للإبداع والمغامرة. انضم إلى عالمنا واستكشف الممالك، تنافس في الألعاب، وكن جزءاً من الأسطورة.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-heading font-bold text-white mb-4 text-glow">روابط سريعة</h3>
            <ul className="space-y-2 font-arabic">
              <li><Link href="/kingdoms" className="text-muted-foreground hover:text-primary transition-colors">الممالك</Link></li>
              <li><Link href="/leaderboard" className="text-muted-foreground hover:text-primary transition-colors">المتصدرين</Link></li>
              <li><Link href="/games" className="text-muted-foreground hover:text-primary transition-colors">الألعاب المصغرة</Link></li>
              <li><Link href="/applications" className="text-muted-foreground hover:text-primary transition-colors">التقديم</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-heading font-bold text-white mb-4 text-glow">المجتمع</h3>
            <ul className="space-y-2 font-arabic">
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">ديسكورد</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">تويتش</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">يوتيوب</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">تويتر / X</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground font-arabic">
            © {new Date().getFullYear()} MAJAH92 Kingdoms. جميع الحقوق محفوظة.
          </p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground font-arabic">
            <a href="#" className="hover:text-white transition-colors">الشروط والأحكام</a>
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <a href="#" className="hover:text-white transition-colors">سياسة الخصوصية</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
