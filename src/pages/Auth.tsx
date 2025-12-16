import { useState } from "react";
import AuthForm from "@/components/AuthForm";
import Logo from "@/components/Logo";
import { Brain, Shield, Zap, BarChart3 } from "lucide-react";

const Auth = () => {
  const [mode, setMode] = useState<"login" | "signup">("login");

  const features = [
    { icon: Brain, text: "AI-Powered Analysis" },
    { icon: Shield, text: "Secure & Private" },
    { icon: Zap, text: "Real-time Insights" },
    { icon: BarChart3, text: "Predictive Analytics" },
  ];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 xl:w-3/5 bg-gradient-to-br from-primary via-primary to-[hsl(237_73%_60%)] p-12 flex-col justify-between relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 rounded-full border border-primary-foreground/20" />
          <div className="absolute top-40 right-20 w-96 h-96 rounded-full border border-primary-foreground/20" />
          <div className="absolute bottom-20 left-40 w-64 h-64 rounded-full border border-primary-foreground/20" />
        </div>

        <div className="relative">
          <div className="flex items-center gap-3 mb-16">
            <div className="h-12 w-12 rounded-xl bg-primary-foreground/10 backdrop-blur-sm p-2.5 border border-primary-foreground/20">
              <Brain className="h-full w-full text-primary-foreground" />
            </div>
            <div>
              <span className="text-2xl font-display font-bold text-primary-foreground">CDE</span>
              <p className="text-primary-foreground/60 text-sm -mt-1">Client Decision Enrichment</p>
            </div>
          </div>

          <h1 className="text-4xl xl:text-5xl font-display font-bold text-primary-foreground leading-tight mb-6">
            Transform Client 
            <br />
            <span className="text-primary-foreground/80">Interactions Into</span>
            <br />
            Actionable Insights
          </h1>

          <p className="text-lg text-primary-foreground/70 max-w-md mb-12">
            AI-powered predictive decision support that analyzes emails, chats, feedback, and calls to forecast customer behavior.
          </p>

          <div className="grid grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-4 rounded-xl bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/10 animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <feature.icon className="w-5 h-5 text-primary-foreground" />
                <span className="text-primary-foreground font-medium">{feature.text}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="relative text-primary-foreground/50 text-sm">
          © 2024 ClientDecisionEnrichment.com. All rights reserved.
        </p>
      </div>

      {/* Right Panel - Auth Form */}
      <div className="w-full lg:w-1/2 xl:w-2/5 flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-8">
            <Logo size="lg" />
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-display font-bold text-foreground mb-2">
              {mode === "login" ? "Welcome back" : "Create your account"}
            </h2>
            <p className="text-muted-foreground">
              {mode === "login"
                ? "Enter your credentials to access your dashboard"
                : "Start analyzing client interactions with AI"}
            </p>
          </div>

          <AuthForm mode={mode} onToggleMode={() => setMode(mode === "login" ? "signup" : "login")} />
        </div>
      </div>
    </div>
  );
};

export default Auth;
