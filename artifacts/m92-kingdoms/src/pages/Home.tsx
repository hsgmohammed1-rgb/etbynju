import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { useGetSummaryStats, useGetRecentActivity } from "@workspace/api-client-react";
import { Users, Crown, Shield, Gamepad2, ArrowLeft, Activity } from "lucide-react";
import landscapePoster from "@assets/image_1776377697904.png";
import portraitPoster from "@assets/image_1776377703141.png";

export default function Home() {
  const { data: stats } = useGetSummaryStats();
  const { data: activity } = useGetRecentActivity();

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden" dir="rtl">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-background/60 z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background z-10 opacity-80" />
          <img 
            src={landscapePoster} 
            alt="M92 Kingdoms" 
            className="w-full h-full object-cover object-center hidden md:block"
          />
          <img 
            src={portraitPoster} 
            alt="M92 Kingdoms" 
            className="w-full h-full object-cover object-center block md:hidden"
          />
        </div>

        {/* Particles / Lightning effect overlay */}
        <div className="absolute inset-0 z-10 opacity-30 mix-blend-screen pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/40 blur-[100px] rounded-full animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/30 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
        </div>

        <div className="container relative z-20 px-4 py-20 mx-auto flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
              <span className="text-sm font-bold text-primary tracking-wider uppercase font-heading">Season 1 Active</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-9xl font-black font-heading tracking-tighter text-white mb-4 drop-shadow-[0_0_30px_rgba(0,245,196,0.3)]">
              M92 <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary text-glow">KINGDOMS</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 font-arabic max-w-2xl mx-auto leading-relaxed mb-10 drop-shadow-lg">
              مرحباً بك في M92 Kingdoms – مجتمع خارج النطاق، حيث لا حدود للإبداع والمغامرة
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Link 
                href="/applications"
                className="group relative px-8 py-4 bg-primary text-primary-foreground font-bold font-arabic text-lg rounded-sm overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(0,245,196,0.5)]"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform" />
                <span className="relative z-10 flex items-center gap-2">
                  انضم الآن <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                </span>
              </Link>
              
              <Link 
                href="/kingdoms"
                className="group relative px-8 py-4 bg-transparent border-2 border-primary text-primary font-bold font-arabic text-lg rounded-sm overflow-hidden transition-all hover:bg-primary/10 hover:shadow-[0_0_20px_rgba(0,245,196,0.2)_inset]"
              >
                <span className="relative z-10 flex items-center gap-2">
                  استكشف الممالك
                </span>
              </Link>
            </div>
          </motion.div>
        </div>
        
        {/* Scroll indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-white/50"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <span className="text-xs uppercase tracking-widest font-heading">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-primary/50 to-transparent" />
        </motion.div>
      </section>

      {/* Live Stats Bar */}
      <section className="border-y border-primary/20 bg-card/50 backdrop-blur-md relative z-20 -mt-px" dir="rtl">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatCard 
              icon={<Users className="w-6 h-6 text-secondary" />} 
              label="إجمالي الأعضاء" 
              value={stats?.totalMembers || 0} 
              delay={0.1}
            />
            <StatCard 
              icon={<Crown className="w-6 h-6 text-primary" />} 
              label="الممالك" 
              value={stats?.totalKingdoms || 0} 
              delay={0.2}
            />
            <StatCard 
              icon={<Shield className="w-6 h-6 text-purple-400" />} 
              label="الإداريين" 
              value={stats?.totalAdmins || 0} 
              delay={0.3}
            />
            <StatCard 
              icon={<Gamepad2 className="w-6 h-6 text-pink-400" />} 
              label="الألعاب النشطة" 
              value={stats?.activeMinigames || 0} 
              delay={0.4}
            />
          </div>
        </div>
      </section>

      {/* Recent Activity */}
      <section className="py-24 relative" dir="rtl">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-12">
            <Activity className="w-8 h-8 text-primary" />
            <h2 className="text-3xl font-heading font-bold text-white text-glow uppercase">نشاط المملكة</h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-4 relative before:absolute before:inset-y-0 before:right-6 before:w-[2px] before:bg-primary/20">
              {activity?.map((item, index) => (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative pr-16 pl-4 py-4 bg-card/40 border border-white/5 rounded-lg hover:border-primary/30 hover:bg-card/60 transition-all"
                >
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-background border-2 border-primary shadow-[0_0_10px_rgba(0,245,196,0.5)] z-10" />
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-bold text-white">{item.username}</span>
                    <span className="text-xs text-muted-foreground font-mono">{new Date(item.timestamp).toLocaleDateString('ar-SA')}</span>
                  </div>
                  <p className="text-sm text-gray-300 font-arabic">{item.message}</p>
                </motion.div>
              ))}
              
              {!activity?.length && (
                <div className="pr-16 text-muted-foreground font-arabic">لا يوجد نشاط حديث...</div>
              )}
            </div>
            
            <div className="hidden lg:flex items-center justify-center">
              <div className="relative w-full max-w-md aspect-square">
                <div className="absolute inset-0 rounded-full border border-primary/20 animate-[spin_10s_linear_infinite]" />
                <div className="absolute inset-4 rounded-full border border-secondary/20 animate-[spin_15s_linear_infinite_reverse]" />
                <div className="absolute inset-8 rounded-full border border-primary/10 border-dashed animate-[spin_20s_linear_infinite]" />
                
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <Crown className="w-16 h-16 text-primary mx-auto mb-4 opacity-80" />
                    <div className="text-xl font-heading text-white">Top Kingdom</div>
                    <div className="text-3xl font-bold text-primary text-glow mt-2">{stats?.topKingdomName || "---"}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

function StatCard({ icon, label, value, delay }: { icon: React.ReactNode, label: string, value: number, delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="flex flex-col items-center justify-center p-6 rounded-xl bg-card border border-white/5 hover:border-primary/30 transition-colors group relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="mb-4 p-4 rounded-full bg-background border border-white/10 group-hover:border-primary/50 group-hover:shadow-[0_0_15px_rgba(0,245,196,0.3)] transition-all">
        {icon}
      </div>
      <div className="text-4xl font-heading font-black text-white mb-2">{value}</div>
      <div className="text-sm font-arabic text-muted-foreground uppercase tracking-wider">{label}</div>
    </motion.div>
  );
}
