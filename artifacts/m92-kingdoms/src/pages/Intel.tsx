import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { ExternalLink, BookOpen, MessageSquare, Video, HelpCircle } from "lucide-react";

export default function Intel() {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-12" dir="rtl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-heading font-black text-white mb-4 uppercase tracking-widest text-glow">
            لوحة الموارد
          </h1>
          <p className="text-muted-foreground font-arabic max-w-2xl text-lg">
            مركز المعلومات الاستخباراتية. كل ما تحتاجه للنجاة والازدهار في عالم M92 Kingdoms.
          </p>
        </motion.div>

        {/* Tactical Board Style Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative">
          {/* Cyber grid lines connecting cards behind them */}
          <div className="absolute inset-0 z-0 hidden lg:block opacity-20 pointer-events-none">
            <svg width="100%" height="100%">
              <line x1="16%" y1="20%" x2="50%" y2="20%" stroke="#00f5c4" strokeWidth="2" strokeDasharray="5,5" />
              <line x1="50%" y1="20%" x2="83%" y2="20%" stroke="#00f5c4" strokeWidth="2" strokeDasharray="5,5" />
              <line x1="16%" y1="20%" x2="16%" y2="70%" stroke="#00f5c4" strokeWidth="2" strokeDasharray="5,5" />
              <line x1="50%" y1="20%" x2="50%" y2="70%" stroke="#00f5c4" strokeWidth="2" strokeDasharray="5,5" />
              <line x1="83%" y1="20%" x2="83%" y2="70%" stroke="#00f5c4" strokeWidth="2" strokeDasharray="5,5" />
            </svg>
          </div>

          <IntelCard 
            delay={0.1}
            title="ديسكورد المجتمع"
            description="المركز الرئيسي للتواصل، الفعاليات، والنقاشات اليومية. انضم لتتعرف على باقي المحاربين."
            icon={<MessageSquare className="w-8 h-8" />}
            color="border-indigo-500"
            glow="shadow-[0_0_30px_rgba(99,102,241,0.2)] hover:shadow-[0_0_40px_rgba(99,102,241,0.4)]"
            link="#"
            linkText="انضم للخادم"
          />
          
          <IntelCard 
            delay={0.2}
            title="بث مباشر (Twitch)"
            description="شاهد البثوث المباشرة، التغطيات الحصرية للبطولات، ولعب قادة الممالك."
            icon={<Video className="w-8 h-8" />}
            color="border-purple-500"
            glow="shadow-[0_0_30px_rgba(168,85,247,0.2)] hover:shadow-[0_0_40px_rgba(168,85,247,0.4)]"
            link="#"
            linkText="شاهد البث"
          />
          
          <IntelCard 
            delay={0.3}
            title="قوانين الممالك"
            description="الدستور الذي يحكم جميع الممالك. القراءة إلزامية لجميع الأعضاء لتجنب العقوبات."
            icon={<BookOpen className="w-8 h-8" />}
            color="border-primary"
            glow="shadow-[0_0_30px_rgba(0,245,196,0.2)] hover:shadow-[0_0_40px_rgba(0,245,196,0.4)]"
            link="#"
            linkText="اقرأ القوانين"
          />
          
          <IntelCard 
            delay={0.4}
            title="دليل المبتدئين"
            description="كيف تبدأ؟ كيف تجمع النقاط؟ كيف تنضم لمملكة؟ كل الإجابات هنا."
            icon={<HelpCircle className="w-8 h-8" />}
            color="border-secondary"
            glow="shadow-[0_0_30px_rgba(0,188,212,0.2)] hover:shadow-[0_0_40px_rgba(0,188,212,0.4)]"
            link="#"
            linkText="اقرأ الدليل"
          />
        </div>
      </div>
    </Layout>
  );
}

function IntelCard({ 
  title, description, icon, color, glow, link, linkText, delay 
}: { 
  title: string, description: string, icon: React.ReactNode, color: string, glow: string, link: string, linkText: string, delay: number 
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay, type: "spring" }}
      className={`relative bg-card/80 backdrop-blur-xl border border-white/10 rounded-lg p-6 flex flex-col z-10 transition-all duration-300 ${glow} hover:-translate-y-2`}
    >
      <div className={`absolute top-0 left-0 w-full h-1 ${color.replace('border-', 'bg-')} opacity-50`} />
      
      <div className={`w-16 h-16 rounded bg-background border ${color} flex items-center justify-center mb-6 text-white`}>
        {icon}
      </div>
      
      <h3 className="text-xl font-heading font-bold text-white mb-3">{title}</h3>
      <p className="text-muted-foreground font-arabic flex-1 mb-6">{description}</p>
      
      <a 
        href={link}
        className={`inline-flex items-center justify-center gap-2 py-2 px-4 rounded bg-background border ${color} font-arabic font-bold text-white hover:bg-white/5 transition-colors group`}
      >
        {linkText} <ExternalLink className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
      </a>
      
      {/* Decorative corners */}
      <div className={`absolute top-0 right-0 w-2 h-2 border-t border-r ${color}`} />
      <div className={`absolute bottom-0 left-0 w-2 h-2 border-b border-l ${color}`} />
    </motion.div>
  );
}
