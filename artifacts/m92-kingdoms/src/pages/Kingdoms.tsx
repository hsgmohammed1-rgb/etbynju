import { Layout } from "@/components/layout/Layout";
import { useListKingdoms } from "@workspace/api-client-react";
import { motion } from "framer-motion";
import { Shield, Users, Zap, Crown } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { Skeleton } from "@/components/ui/skeleton";

// Pre-defined kingdom positions for the map (0-100 percentages)
const MAP_POSITIONS = [
  { id: 1, x: 20, y: 30, color: "#e11d48", shape: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }, // Red territory
  { id: 2, x: 70, y: 20, color: "#2563eb", shape: "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)" }, // Blue territory
  { id: 3, x: 40, y: 70, color: "#16a34a", shape: "polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)" }, // Green territory
  { id: 4, x: 80, y: 65, color: "#9333ea", shape: "polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)" }, // Purple territory
];

export default function Kingdoms() {
  const { data: kingdoms, isLoading } = useListKingdoms();
  const [selectedKingdom, setSelectedKingdom] = useState<number | null>(null);
  
  // Canvas Map implementation
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    if (!canvasRef.current || !kingdoms) return;
    
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;
    
    const width = canvasRef.current.width;
    const height = canvasRef.current.height;
    
    // Clear canvas
    ctx.clearRect(0, 0, width, height);
    
    // Draw background grid
    ctx.strokeStyle = 'rgba(0, 245, 196, 0.05)';
    ctx.lineWidth = 1;
    const gridSize = 50;
    
    for (let x = 0; x <= width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    
    for (let y = 0; y <= height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
    
    // Draw connecting roads/paths
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    
    kingdoms.forEach((k1, i) => {
      kingdoms.forEach((k2, j) => {
        if (i < j) {
          const p1 = MAP_POSITIONS[i % MAP_POSITIONS.length];
          const p2 = MAP_POSITIONS[j % MAP_POSITIONS.length];
          
          ctx.beginPath();
          ctx.moveTo(p1.x * width / 100, p1.y * height / 100);
          
          // Draw curved paths
          const cpX = (p1.x + p2.x) / 2 * width / 100;
          const cpY = (p1.y + p2.y) / 2 * height / 100 - 50; // Curve upward
          
          ctx.quadraticCurveTo(cpX, cpY, p2.x * width / 100, p2.y * height / 100);
          ctx.stroke();
        }
      });
    });
    ctx.setLineDash([]);
    
  }, [kingdoms]);

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12" dir="rtl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-heading font-black text-white mb-4 uppercase tracking-widest text-glow">
            خريطة الممالك
          </h1>
          <p className="text-muted-foreground font-arabic max-w-2xl text-lg">
            عالم M92 مقسم بين أقوى الممالك. اختر مملكتك، دافع عن أراضيك، وسيطر على الخريطة.
          </p>
        </motion.div>

        {/* Interactive Map Section */}
        <div className="relative w-full aspect-video md:aspect-[21/9] bg-card rounded-xl border border-primary/20 overflow-hidden mb-16 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
          {/* Canvas for paths and background elements */}
          <canvas 
            ref={canvasRef} 
            width={1200} 
            height={600} 
            className="absolute inset-0 w-full h-full object-cover opacity-50 pointer-events-none"
          />
          
          {/* Territories overlay */}
          <div className="absolute inset-0 p-8">
            {isLoading ? (
              <div className="w-full h-full flex items-center justify-center">
                <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
              </div>
            ) : (
              kingdoms?.map((kingdom, index) => {
                const pos = MAP_POSITIONS[index % MAP_POSITIONS.length];
                const isSelected = selectedKingdom === kingdom.id;
                const baseColor = pos.color;
                
                return (
                  <motion.div
                    key={kingdom.id}
                    className="absolute cursor-pointer group"
                    style={{ left: `${pos.x}%`, top: `${pos.y}%`, transform: 'translate(-50%, -50%)' }}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: index * 0.2, type: "spring" }}
                    onClick={() => setSelectedKingdom(isSelected ? null : kingdom.id)}
                  >
                    {/* Territory Area Effect */}
                    <div 
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 opacity-20 transition-all duration-500 group-hover:scale-110 group-hover:opacity-40"
                      style={{ 
                        backgroundColor: baseColor, 
                        clipPath: pos.shape,
                        filter: 'blur(10px)',
                        boxShadow: `0 0 50px ${baseColor}`
                      }} 
                    />
                    
                    {/* Castle Icon */}
                    <div className="relative z-10 flex flex-col items-center">
                      <div 
                        className={`w-16 h-16 rounded-lg border-2 flex items-center justify-center bg-background/80 backdrop-blur-md transition-all duration-300 ${
                          isSelected ? 'scale-125 z-50' : 'group-hover:scale-110'
                        }`}
                        style={{ 
                          borderColor: baseColor,
                          boxShadow: isSelected ? `0 0 30px ${baseColor}` : `0 0 10px ${baseColor} inset`
                        }}
                      >
                        <Crown className="w-8 h-8" style={{ color: baseColor }} />
                      </div>
                      
                      {/* Name Label */}
                      <div className="mt-4 bg-background/90 border border-white/10 px-4 py-1.5 rounded-full backdrop-blur-md whitespace-nowrap">
                        <span className="font-heading font-bold text-white text-sm tracking-widest">{kingdom.name}</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })
            )}
          </div>

          {/* Details Panel Overlay */}
          {selectedKingdom && kingdoms && (
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              className="absolute top-8 right-8 w-80 bg-background/95 backdrop-blur-xl border border-primary/30 rounded-lg p-6 shadow-2xl z-50"
            >
              {(() => {
                const kingdom = kingdoms.find(k => k.id === selectedKingdom);
                if (!kingdom) return null;
                const pos = MAP_POSITIONS[kingdoms.indexOf(kingdom) % MAP_POSITIONS.length];
                
                return (
                  <div>
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
                      <div className="w-4 h-4 rounded-full shadow-glow" style={{ backgroundColor: pos.color, boxShadow: `0 0 10px ${pos.color}` }} />
                      <h3 className="text-2xl font-heading font-bold text-white">{kingdom.name}</h3>
                    </div>
                    
                    <p className="text-sm font-arabic text-muted-foreground mb-6 line-clamp-3">
                      {kingdom.description}
                    </p>
                    
                    <div className="space-y-4 font-arabic">
                      <div className="flex justify-between items-center bg-card/50 p-2 rounded">
                        <span className="text-muted-foreground flex items-center gap-2"><Crown className="w-4 h-4 text-yellow-500" /> القائد</span>
                        <span className="text-white font-bold">{kingdom.leaderName || "غير محدد"}</span>
                      </div>
                      <div className="flex justify-between items-center bg-card/50 p-2 rounded">
                        <span className="text-muted-foreground flex items-center gap-2"><Users className="w-4 h-4 text-blue-400" /> الأعضاء</span>
                        <span className="text-white font-bold">{kingdom.memberCount}</span>
                      </div>
                      <div className="flex justify-between items-center bg-card/50 p-2 rounded">
                        <span className="text-muted-foreground flex items-center gap-2"><Zap className="w-4 h-4 text-red-400" /> القوة</span>
                        <span className="text-white font-bold">{kingdom.power.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </motion.div>
          )}
        </div>

        {/* Kingdom Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {isLoading ? (
            Array(4).fill(0).map((_, i) => (
              <Skeleton key={i} className="h-64 rounded-xl bg-card border border-white/5" />
            ))
          ) : (
            kingdoms?.map((kingdom, index) => {
              const pos = MAP_POSITIONS[index % MAP_POSITIONS.length];
              return (
                <motion.div
                  key={kingdom.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card border border-white/10 hover:border-primary/50 rounded-xl p-6 transition-all group hover:shadow-[0_0_30px_rgba(0,245,196,0.1)] relative overflow-hidden"
                >
                  <div 
                    className="absolute top-0 right-0 w-32 h-32 blur-[50px] opacity-20 group-hover:opacity-40 transition-opacity pointer-events-none"
                    style={{ backgroundColor: pos.color }}
                  />
                  
                  <div className="flex items-center gap-4 mb-4 relative z-10">
                    <div 
                      className="w-12 h-12 rounded-lg flex items-center justify-center border bg-background"
                      style={{ borderColor: pos.color }}
                    >
                      <Shield className="w-6 h-6" style={{ color: pos.color }} />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-xl text-white tracking-wide">{kingdom.name}</h3>
                      <div className="text-xs text-muted-foreground font-arabic">{kingdom.territory}</div>
                    </div>
                  </div>
                  
                  <p className="text-sm font-arabic text-gray-400 mb-6 line-clamp-2 relative z-10">
                    {kingdom.description}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4 relative z-10">
                    <div className="bg-background/50 border border-white/5 rounded-lg p-3">
                      <div className="text-xs text-muted-foreground font-arabic mb-1 flex items-center gap-1">
                        <Users className="w-3 h-3" /> أعضاء
                      </div>
                      <div className="font-heading font-bold text-white text-lg">{kingdom.memberCount}</div>
                    </div>
                    <div className="bg-background/50 border border-white/5 rounded-lg p-3">
                      <div className="text-xs text-muted-foreground font-arabic mb-1 flex items-center gap-1">
                        <Zap className="w-3 h-3" /> قوة
                      </div>
                      <div className="font-heading font-bold text-white text-lg">{kingdom.power.toLocaleString()}</div>
                    </div>
                  </div>
                </motion.div>
              );
            })
          )}
        </div>
      </div>
    </Layout>
  );
}
