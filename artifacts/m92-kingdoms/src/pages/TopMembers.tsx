import { Layout } from "@/components/layout/Layout";
import { useListTopMembers } from "@workspace/api-client-react";
import { motion } from "framer-motion";
import { Users, Star, Swords } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function TopMembers() {
  const { data: members, isLoading } = useListTopMembers();

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12" dir="rtl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16 text-center"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-secondary/10 border border-secondary/30 mb-6 shadow-[0_0_30px_rgba(0,188,212,0.2)]">
            <Users className="w-10 h-10 text-secondary" />
          </div>
          <h1 className="text-4xl md:text-6xl font-heading font-black text-white mb-4 uppercase tracking-widest text-secondary drop-shadow-[0_0_15px_rgba(0,188,212,0.5)]">
            أبرز الأعضاء
          </h1>
          <p className="text-muted-foreground font-arabic max-w-2xl mx-auto text-lg">
            أبطال الممالك، المحاربون الأكثر نشاطاً في مجتمعنا.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {isLoading ? (
            Array(10).fill(0).map((_, i) => (
              <Skeleton key={i} className="h-64 rounded-xl bg-card border border-white/5" />
            ))
          ) : (
            members?.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, type: "spring" }}
                className="group relative bg-card border border-white/10 rounded-xl p-6 hover:border-secondary/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,188,212,0.1)]"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-secondary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="flex items-start justify-between mb-6">
                  <div className="text-2xl font-black font-heading text-white/20 group-hover:text-secondary/40 transition-colors">
                    #{index + 1}
                  </div>
                  <div className="w-16 h-16 rounded-lg bg-background border border-white/10 overflow-hidden group-hover:border-secondary/50 transition-colors">
                    {member.avatarUrl ? (
                      <img src={member.avatarUrl} alt={member.username} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-muted flex items-center justify-center text-xl font-heading text-muted-foreground uppercase">
                        {member.username.substring(0, 2)}
                      </div>
                    )}
                  </div>
                </div>

                <h3 className="text-xl font-bold font-heading text-white mb-1 truncate">{member.displayName || member.username}</h3>
                
                <div className="flex items-center gap-2 mb-6">
                  <span className="text-xs font-arabic text-secondary bg-secondary/10 px-2 py-0.5 rounded border border-secondary/20">
                    مستوى {member.rank}
                  </span>
                  {member.kingdomId && (
                    <span className="text-xs font-arabic text-primary bg-primary/10 px-2 py-0.5 rounded border border-primary/20">
                      محارب
                    </span>
                  )}
                </div>

                <div className="pt-4 border-t border-white/5 flex justify-between items-center">
                  <div className="flex flex-col">
                    <span className="text-xs text-muted-foreground font-arabic">النقاط</span>
                    <span className="font-bold text-white font-heading">{member.points.toLocaleString()}</span>
                  </div>
                  <Star className="w-5 h-5 text-secondary opacity-50 group-hover:opacity-100 transition-opacity group-hover:scale-110" />
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </Layout>
  );
}
