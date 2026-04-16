import { Layout } from "@/components/layout/Layout";
import { useListTopAdmins } from "@workspace/api-client-react";
import { motion } from "framer-motion";
import { ShieldAlert, Zap, Award } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function TopAdmins() {
  const { data: admins, isLoading } = useListTopAdmins();

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12" dir="rtl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16 text-center"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 border border-primary/30 mb-6 shadow-[0_0_30px_rgba(0,245,196,0.2)]">
            <ShieldAlert className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-4xl md:text-6xl font-heading font-black text-white mb-4 uppercase tracking-widest text-glow">
            قادة الإدارة
          </h1>
          <p className="text-muted-foreground font-arabic max-w-2xl mx-auto text-lg">
            النخبة الحاكمة لمجتمع M92. حراس الممالك وحماة النظام.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {isLoading ? (
            Array(8).fill(0).map((_, i) => (
              <Skeleton key={i} className="h-80 rounded-xl bg-card border border-white/5" />
            ))
          ) : (
            admins?.map((admin, index) => (
              <motion.div
                key={admin.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, type: "spring" }}
                className="group relative bg-card border border-white/10 rounded-xl overflow-hidden hover:border-primary/50 transition-all duration-500 hover:shadow-[0_0_40px_rgba(0,245,196,0.15)]"
              >
                {/* Background glow based on rank */}
                <div className={`absolute -top-24 -right-24 w-48 h-48 blur-[80px] rounded-full pointer-events-none opacity-30 group-hover:opacity-60 transition-opacity ${
                  index === 0 ? 'bg-yellow-500' : index === 1 ? 'bg-gray-300' : index === 2 ? 'bg-orange-600' : 'bg-primary'
                }`} />

                <div className="p-8 flex flex-col items-center relative z-10">
                  <div className="relative mb-6">
                    <div className="w-24 h-24 rounded-full bg-background border-2 border-primary/50 p-1 group-hover:border-primary group-hover:shadow-[0_0_20px_rgba(0,245,196,0.4)] transition-all duration-300 overflow-hidden">
                      {admin.avatarUrl ? (
                        <img src={admin.avatarUrl} alt={admin.username} className="w-full h-full rounded-full object-cover" />
                      ) : (
                        <div className="w-full h-full rounded-full bg-muted flex items-center justify-center text-3xl font-heading text-muted-foreground uppercase">
                          {admin.username.substring(0, 2)}
                        </div>
                      )}
                    </div>
                    {/* Rank Badge */}
                    <div className={`absolute -bottom-3 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full flex items-center justify-center font-heading font-bold text-sm border-2 border-background shadow-lg ${
                      index === 0 ? 'bg-yellow-500 text-black' : 
                      index === 1 ? 'bg-gray-300 text-black' : 
                      index === 2 ? 'bg-orange-500 text-black' : 
                      'bg-primary text-black'
                    }`}>
                      #{index + 1}
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold font-heading text-white mb-1 group-hover:text-primary transition-colors">{admin.displayName || admin.username}</h3>
                  <div className="text-sm font-arabic text-muted-foreground mb-6">@{admin.discordId}</div>

                  <div className="w-full space-y-3">
                    <div className="flex justify-between items-center bg-background/50 border border-white/5 rounded px-4 py-2">
                      <span className="text-xs font-arabic text-muted-foreground">الرتبة</span>
                      <span className="text-xs font-bold font-heading uppercase text-red-400 bg-red-400/10 px-2 py-1 rounded">{admin.role}</span>
                    </div>
                    <div className="flex justify-between items-center bg-background/50 border border-white/5 rounded px-4 py-2">
                      <span className="text-xs font-arabic text-muted-foreground">نقاط الإدارة</span>
                      <span className="text-sm font-bold font-heading text-white flex items-center gap-1">
                        {admin.points.toLocaleString()} <Zap className="w-3 h-3 text-primary" />
                      </span>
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
