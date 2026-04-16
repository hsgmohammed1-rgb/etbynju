import { Layout } from "@/components/layout/Layout";
import { useGetLeaderboard } from "@workspace/api-client-react";
import { motion } from "framer-motion";
import { Trophy, Swords, Shield, Crown } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

export default function Leaderboard() {
  const { data: leaderboard, isLoading } = useGetLeaderboard();

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12" dir="rtl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 flex flex-col items-center"
        >
          <Trophy className="w-16 h-16 text-yellow-500 mb-4 drop-shadow-[0_0_20px_rgba(234,179,8,0.5)]" />
          <h1 className="text-4xl md:text-5xl font-heading font-black text-white mb-4 uppercase tracking-widest text-glow text-center">
            لوحة المتصدرين
          </h1>
          <p className="text-muted-foreground font-arabic text-lg text-center max-w-xl">
            أعظم المحاربين في M92 Kingdoms مرتبون حسب نقاط الخبرة والانتصارات في الألعاب.
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          {/* Top 3 Podium */}
          {!isLoading && leaderboard && leaderboard.length >= 3 && (
            <div className="flex justify-center items-end gap-2 sm:gap-6 mb-16 h-64">
              {/* 2nd Place */}
              <Podium position={2} user={leaderboard[1]} />
              {/* 1st Place */}
              <Podium position={1} user={leaderboard[0]} />
              {/* 3rd Place */}
              <Podium position={3} user={leaderboard[2]} />
            </div>
          )}

          {/* Leaderboard Table */}
          <div className="bg-card border border-white/10 rounded-xl overflow-hidden shadow-2xl relative">
            <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
            
            <div className="overflow-x-auto relative z-10">
              <Table>
                <TableHeader className="bg-background/50">
                  <TableRow className="border-b border-white/10 hover:bg-transparent">
                    <TableHead className="text-right text-muted-foreground font-arabic w-20">المركز</TableHead>
                    <TableHead className="text-right text-muted-foreground font-arabic">المحارب</TableHead>
                    <TableHead className="text-right text-muted-foreground font-arabic hidden md:table-cell">المملكة</TableHead>
                    <TableHead className="text-right text-muted-foreground font-arabic hidden sm:table-cell">الرتبة</TableHead>
                    <TableHead className="text-right text-muted-foreground font-arabic text-primary">النقاط</TableHead>
                    <TableHead className="text-right text-muted-foreground font-arabic">الانتصارات</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isLoading ? (
                    Array(10).fill(0).map((_, i) => (
                      <TableRow key={i} className="border-b border-white/5">
                        <TableCell colSpan={6}><Skeleton className="h-12 w-full bg-white/5" /></TableCell>
                      </TableRow>
                    ))
                  ) : (
                    leaderboard?.map((entry, index) => (
                      <TableRow 
                        key={entry.memberId}
                        className="border-b border-white/5 hover:bg-white/5 transition-colors group"
                      >
                        <TableCell className="font-heading font-bold text-lg text-white/50">
                          #{entry.rank}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded bg-background border border-white/10 overflow-hidden">
                              {entry.avatarUrl ? (
                                <img src={entry.avatarUrl} alt={entry.username} className="w-full h-full object-cover" />
                              ) : (
                                <div className="w-full h-full bg-muted flex items-center justify-center font-heading text-muted-foreground">
                                  {entry.username.substring(0, 2)}
                                </div>
                              )}
                            </div>
                            <span className="font-bold text-white group-hover:text-primary transition-colors">{entry.displayName || entry.username}</span>
                          </div>
                        </TableCell>
                        <TableCell className="hidden md:table-cell text-muted-foreground font-arabic">
                          {entry.kingdomName ? (
                            <span className="flex items-center gap-1"><Shield className="w-3 h-3" /> {entry.kingdomName}</span>
                          ) : (
                            <span className="opacity-50">-</span>
                          )}
                        </TableCell>
                        <TableCell className="hidden sm:table-cell">
                          <span className="text-xs uppercase bg-white/5 px-2 py-1 rounded text-gray-300 font-heading">
                            {entry.role}
                          </span>
                        </TableCell>
                        <TableCell className="font-heading font-bold text-primary text-lg">
                          {entry.points.toLocaleString()}
                        </TableCell>
                        <TableCell className="font-heading font-bold text-white flex items-center gap-1">
                          {entry.wins} <Swords className="w-4 h-4 text-muted-foreground" />
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

function Podium({ position, user }: { position: 1 | 2 | 3, user: any }) {
  const height = position === 1 ? 'h-48' : position === 2 ? 'h-36' : 'h-28';
  const color = position === 1 ? 'bg-yellow-500' : position === 2 ? 'bg-gray-300' : 'bg-orange-600';
  const textColor = position === 1 ? 'text-yellow-500' : position === 2 ? 'text-gray-300' : 'text-orange-600';
  const shadow = position === 1 ? 'shadow-[0_0_30px_rgba(234,179,8,0.3)]' : 'shadow-[0_0_20px_rgba(255,255,255,0.1)]';

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: position * 0.2 }}
      className="flex flex-col items-center w-24 sm:w-32"
    >
      <div className="relative mb-4">
        {position === 1 && <Crown className="absolute -top-8 left-1/2 -translate-x-1/2 w-8 h-8 text-yellow-500 drop-shadow-[0_0_10px_rgba(234,179,8,0.8)]" />}
        <div className={cn("w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 p-1 z-10 relative bg-background", `border-${color.split('-')[1]}-500`, shadow)}>
          {user.avatarUrl ? (
            <img src={user.avatarUrl} alt={user.username} className="w-full h-full rounded-full object-cover" />
          ) : (
            <div className="w-full h-full rounded-full bg-muted flex items-center justify-center text-xl font-heading text-muted-foreground uppercase">
              {user.username.substring(0, 2)}
            </div>
          )}
        </div>
        <div className={cn("absolute -bottom-3 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full flex items-center justify-center font-heading font-bold text-black border-2 border-background z-20", color)}>
          {position}
        </div>
      </div>
      
      <div className="text-center mb-2 z-10 w-full px-2">
        <div className="font-bold text-white text-sm sm:text-base truncate w-full">{user.displayName || user.username}</div>
        <div className={cn("font-heading font-black text-sm", textColor)}>{user.points.toLocaleString()} pts</div>
      </div>

      <div className={cn("w-full rounded-t-lg bg-card border-x border-t border-white/10 relative overflow-hidden", height)}>
        <div className={cn("absolute inset-0 opacity-20", color)} />
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white to-transparent opacity-50" />
      </div>
    </motion.div>
  );
}
