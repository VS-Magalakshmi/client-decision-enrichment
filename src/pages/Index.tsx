import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Logo from "@/components/Logo";
import { ArrowRight, Brain, BarChart3, Shield, Zap } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Brain,
      title: "AI-Powered Analysis",
      description: "Advanced NLP models analyze every client interaction for deep insights.",
    },
    {
      icon: BarChart3,
      title: "Predictive Analytics",
      description: "Forecast customer behavior and take proactive action before issues arise.",
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Bank-grade encryption keeps your customer data safe and compliant.",
    },
    {
      icon: Zap,
      title: "Real-Time Processing",
      description: "Get instant predictions as client communications arrive.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <Logo />
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => navigate("/auth")}>
              Sign In
            </Button>
            <Button variant="hero" onClick={() => navigate("/auth")}>
              Get Started
              <ArrowRight size={18} />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-12 md:py-20">
        <div className="max-w-4xl mx-auto text-center animate-fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <Brain size={16} />
            AI Predictive Decision Support
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground leading-tight mb-6">
            Transform Client Interactions Into{" "}
            <span className="gradient-text">Actionable Insights</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Analyze emails, chats, feedback, and calls to determine customer sentiment and predict their next probable action with AI precision.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              variant="hero"
              size="xl"
              onClick={() => navigate("/auth")}
              className="w-full sm:w-auto"
            >
              Start Analyzing Free
              <ArrowRight size={20} />
            </Button>
            <Button
              variant="outline"
              size="xl"
              onClick={() => navigate("/about")}
              className="w-full sm:w-auto"
            >
              Learn More
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-20 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="p-6 bg-card rounded-2xl border border-border hover:shadow-lg hover:border-primary/20 transition-all duration-300 animate-fade-up"
              style={{ animationDelay: `${0.2 + index * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-display font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center animate-fade-up" style={{ animationDelay: "0.6s" }}>
          <div className="inline-block p-8 md:p-12 bg-gradient-to-br from-primary/5 via-primary/10 to-transparent rounded-3xl border border-primary/10">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-4">
              Ready to Understand Your Clients Better?
            </h2>
            <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
              Join businesses that use AI to predict customer behavior and make proactive decisions.
            </p>
            <Button variant="hero" size="lg" onClick={() => navigate("/auth")}>
              Get Started Today
              <ArrowRight size={18} />
            </Button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 mt-12 border-t border-border">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <Logo size="sm" />
          <p className="text-muted-foreground text-sm">
            © 2024 ClientDecisionEnrichment.com. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
