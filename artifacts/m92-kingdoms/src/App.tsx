import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

// Pages
import Home from "@/pages/Home";
import Kingdoms from "@/pages/Kingdoms";
import TopAdmins from "@/pages/TopAdmins";
import TopMembers from "@/pages/TopMembers";
import Leaderboard from "@/pages/Leaderboard";
import Games from "@/pages/Games";
import Applications from "@/pages/Applications";
import Intel from "@/pages/Intel";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000,
    },
  },
});

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/kingdoms" component={Kingdoms} />
      <Route path="/top-admins" component={TopAdmins} />
      <Route path="/top-members" component={TopMembers} />
      <Route path="/leaderboard" component={Leaderboard} />
      <Route path="/games" component={Games} />
      <Route path="/applications" component={Applications} />
      <Route path="/intel" component={Intel} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
