import { Layout } from "@/components/layout/Layout";
import { useListMinigames } from "@workspace/api-client-react";
import { motion } from "framer-motion";
import { Gamepad2, Gift, Users, PlayCircle, Lock } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

export default function Games() {
  const { data: games, isLoading } = useListMinigames();

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12" dir="rtl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 flex flex-col items-center"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-purple-500/10 border border-purple-500/30 mb-6 shadow-[0_0_30px_rgba(168,85,247,0.2)]">
            <Gamepad2 className="w-10 h-10 text-purple-400" />
          </div>
          <h1 className="text-4xl md:text-5xl font-heading font-black text-white mb-4 uppercase tracking-widest text-purple-400 drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]">
            الألعاب المصغرة
          </h1>
          <p className="text-muted-foreground font-arabic text-lg text-center max-w-xl">
            شارك في الفعاليات والألعاب لكسب النقاط، الجوائز، ورفع مستوى مملكتك.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {isLoading ? (
            Array(6).fill(0).map((_, i) => (
              <Skeleton key={i} className="h-72 rounded-xl bg-card border border-white/5" />
            ))
          ) : (
            games?.map((game, index) => (
              <motion.div
                key={game.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative bg-card border border-white/10 rounded-xl overflow-hidden hover:border-purple-500/50 transition-all duration-300"
              >
                {/* Status Indicator */}
                <div className="absolute top-4 left-4 z-20">
                  {game.isActive ? (
                    <span className="flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
                    </span>
                  ) : (
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                  )}
                </div>

                {/* Banner / Cover */}
                <div className="h-32 bg-muted relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-900/40 to-background z-10" />
                  {game.iconUrl ? (
                    <img src={game.iconUrl} alt={game.title} className="w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-700" />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center opacity-20">
                      <Gamepad2 className="w-20 h-20" />
                    </div>
                  )}
                  {/* Overlay play button */}
                  {game.isActive && (
                    <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-sm">
                      <button className="flex items-center gap-2 bg-primary text-black font-bold font-arabic px-4 py-2 rounded-full transform translate-y-4 group-hover:translate-y-0 transition-all">
                        <PlayCircle className="w-5 h-5" /> العب الآن
                      </button>
                    </div>
                  )}
                  {!game.isActive && (
                    <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 backdrop-blur-sm">
                      <div className="flex items-center gap-2 text-red-400 font-bold font-arabic">
                        <Lock className="w-5 h-5" /> اللعبة مغلقة حالياً
                      </div>
                    </div>
                  )}
                </div>

                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold font-heading text-white group-hover:text-purple-400 transition-colors">{game.title}</h3>
                    <Badge variant="outline" className="bg-white/5 border-white/10 text-xs font-arabic">{game.type}</Badge>
                  </div>
                  
                  <p className="text-sm font-arabic text-muted-foreground mb-6 line-clamp-2">
                    {game.description}
                  </p>

                  <div className="flex flex-col gap-3">
                    <div className="flex justify-between items-center bg-background/50 border border-white/5 rounded px-3 py-2">
                      <span className="text-xs font-arabic text-muted-foreground flex items-center gap-1"><Gift className="w-3 h-3 text-primary" /> الجائزة</span>
                      <span className="text-sm font-bold text-white">{game.reward}</span>
                    </div>
                    <div className="flex justify-between items-center bg-background/50 border border-white/5 rounded px-3 py-2">
                      <span className="text-xs font-arabic text-muted-foreground flex items-center gap-1"><Users className="w-3 h-3 text-blue-400" /> المشاركين</span>
                      <span className="text-sm font-bold text-white">{game.participants}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </Layout>
  );
}
