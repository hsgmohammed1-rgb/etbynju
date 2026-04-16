import { Layout } from "@/components/layout/Layout";
import { useListApplications, useSubmitApplication } from "@workspace/api-client-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { FileText, Send, CheckCircle2, XCircle, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useQueryClient } from "@tanstack/react-query";

const formSchema = z.object({
  discordId: z.string().min(3, "يجب إدخال معرف ديسكورد صحيح"),
  username: z.string().min(3, "يجب أن يتكون الاسم من 3 أحرف على الأقل"),
  reason: z.string().min(10, "الرجاء كتابة سبب انضمامك بتفصيل أكثر (10 أحرف كحد أدنى)"),
  experience: z.string().min(10, "الرجاء وصف خبرتك في الألعاب بتفصيل أكثر"),
});

export default function Applications() {
  const { data: applications, isLoading } = useListApplications();
  const submitMutation = useSubmitApplication();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      discordId: "",
      username: "",
      reason: "",
      experience: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    submitMutation.mutate(
      { data: values },
      {
        onSuccess: () => {
          toast({
            title: "تم إرسال التقديم بنجاح",
            description: "سيتم مراجعة طلبك من قبل الإدارة قريباً.",
          });
          form.reset();
          queryClient.invalidateQueries({ queryKey: ["/api/applications"] });
        },
        onError: () => {
          toast({
            variant: "destructive",
            title: "حدث خطأ",
            description: "لم نتمكن من إرسال طلبك، حاول مرة أخرى لاحقاً.",
          });
        },
      }
    );
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return <Badge className="bg-primary/20 text-primary border-primary/30 hover:bg-primary/30 font-arabic flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> مقبول</Badge>;
      case "rejected":
        return <Badge className="bg-red-500/20 text-red-400 border-red-500/30 hover:bg-red-500/30 font-arabic flex items-center gap-1"><XCircle className="w-3 h-3" /> مرفوض</Badge>;
      case "pending":
      default:
        return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30 hover:bg-yellow-500/30 font-arabic flex items-center gap-1"><Clock className="w-3 h-3" /> قيد المراجعة</Badge>;
    }
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 max-w-6xl" dir="rtl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-heading font-black text-white mb-4 uppercase tracking-widest text-glow">
            تقديم طلب انضمام
          </h1>
          <p className="text-muted-foreground font-arabic text-lg max-w-2xl">
            نبحث دائماً عن محاربين جدد للانضمام إلى صفوفنا. املأ النموذج أدناه وسيقوم فريق الإدارة بمراجعته.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form Section */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-card border border-primary/20 rounded-xl p-8 relative overflow-hidden shadow-[0_0_50px_rgba(0,245,196,0.05)]"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
            <div className="absolute -top-24 -left-24 w-48 h-48 bg-primary/10 blur-[80px] rounded-full pointer-events-none" />
            
            <h2 className="text-2xl font-heading font-bold text-white mb-6 flex items-center gap-2">
              <FileText className="w-6 h-6 text-primary" /> نموذج التقديم
            </h2>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="discordId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-arabic text-white">معرف ديسكورد (Discord ID)</FormLabel>
                        <FormControl>
                          <Input placeholder="مثال: user#1234" className="bg-background border-white/10 focus-visible:border-primary font-mono text-left dir-ltr" {...field} />
                        </FormControl>
                        <FormMessage className="font-arabic text-red-400" />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="username"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-arabic text-white">اسم اللاعب (Username)</FormLabel>
                        <FormControl>
                          <Input placeholder="اسمك داخل الألعاب" className="bg-background border-white/10 focus-visible:border-primary" {...field} />
                        </FormControl>
                        <FormMessage className="font-arabic text-red-400" />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="reason"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-arabic text-white">لماذا تريد الانضمام إلينا؟</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="أخبرنا عن سبب رغبتك في الانضمام لمجتمع M92..." 
                          className="bg-background border-white/10 focus-visible:border-primary min-h-[100px] resize-none font-arabic" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage className="font-arabic text-red-400" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="experience"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-arabic text-white">خبرتك في الألعاب</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="ما هي الألعاب التي تلعبها؟ وما هو مستواك فيها؟" 
                          className="bg-background border-white/10 focus-visible:border-primary min-h-[100px] resize-none font-arabic" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage className="font-arabic text-red-400" />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  disabled={submitMutation.isPending}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold font-arabic h-12 text-lg shadow-[0_0_20px_rgba(0,245,196,0.3)] hover:shadow-[0_0_30px_rgba(0,245,196,0.5)] transition-all"
                >
                  {submitMutation.isPending ? (
                    <span className="flex items-center gap-2">جاري الإرسال <div className="w-4 h-4 border-2 border-background border-t-transparent rounded-full animate-spin" /></span>
                  ) : (
                    <span className="flex items-center gap-2">إرسال الطلب <Send className="w-5 h-5 ml-2" /></span>
                  )}
                </Button>
              </form>
            </Form>
          </motion.div>

          {/* Recent Applications List */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col"
          >
            <h2 className="text-2xl font-heading font-bold text-white mb-6 flex items-center gap-2">
              آخر التقديمات
            </h2>
            
            <div className="bg-card border border-white/5 rounded-xl overflow-hidden flex-1 flex flex-col">
              {isLoading ? (
                <div className="p-4 space-y-4">
                  {Array(5).fill(0).map((_, i) => (
                    <Skeleton key={i} className="h-16 w-full bg-white/5" />
                  ))}
                </div>
              ) : applications && applications.length > 0 ? (
                <div className="divide-y divide-white/5 overflow-y-auto max-h-[600px] custom-scrollbar">
                  {applications.map((app) => (
                    <div key={app.id} className="p-4 hover:bg-white/5 transition-colors">
                      <div className="flex justify-between items-start mb-2">
                        <div className="font-bold text-white font-heading">{app.username}</div>
                        {getStatusBadge(app.status)}
                      </div>
                      <div className="text-sm text-muted-foreground font-mono mb-2">@{app.discordId}</div>
                      <div className="text-xs text-gray-500 font-arabic">
                        تاريخ التقديم: {new Date(app.submittedAt).toLocaleDateString('ar-SA')}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center p-12 text-muted-foreground font-arabic">
                  <FileText className="w-12 h-12 mb-4 opacity-20" />
                  لا توجد تقديمات سابقة
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
