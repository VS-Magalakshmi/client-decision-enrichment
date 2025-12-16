import Navbar from "@/components/Navbar";
import { Brain, Database, Cpu, BarChart3, Shield, Zap, ArrowRight, Check } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Brain,
      title: "Transformer-Based AI",
      description: "Utilizes state-of-the-art transformer models for deep understanding of customer communication patterns and intent.",
    },
    {
      icon: Database,
      title: "Real-Time Ingestion",
      description: "Processes incoming client data in real-time, ensuring predictions are always based on the most current information.",
    },
    {
      icon: Cpu,
      title: "FastAPI Backend",
      description: "Built on a robust FastAPI infrastructure that ensures high performance and scalability for enterprise workloads.",
    },
    {
      icon: BarChart3,
      title: "Predictive Analytics",
      description: "Forecasts customer behavior including churn risk, purchase intent, escalation probability, and service needs.",
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Bank-grade encryption and compliance with data protection regulations to keep your customer data safe.",
    },
    {
      icon: Zap,
      title: "Instant Insights",
      description: "Get actionable predictions in milliseconds, enabling proactive customer engagement strategies.",
    },
  ];

  const useCases = [
    "Identify at-risk customers before they churn",
    "Prioritize support tickets by urgency and sentiment",
    "Discover upselling opportunities in real-time",
    "Automate customer satisfaction scoring",
    "Predict service request volume for resource planning",
    "Enhance customer journey mapping with behavioral insights",
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-12 md:py-20">
          <div className="max-w-4xl mx-auto text-center animate-fade-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Brain size={16} />
              About the Project
            </div>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-6">
              Client Decision Enrichment System
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
              An AI-powered predictive decision support platform that analyzes client interactions—emails, chats, feedback, and calls—to determine customer sentiment and predict their next probable action.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Check className="w-5 h-5 text-success" />
                <span>Sentiment Analysis</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Check className="w-5 h-5 text-success" />
                <span>Action Prediction</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Check className="w-5 h-5 text-success" />
                <span>Real-time Processing</span>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="container mx-auto px-4 py-12 md:py-16">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground text-center mb-12">
            Core Capabilities
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="p-6 bg-card rounded-2xl border border-border hover:shadow-lg hover:border-primary/20 transition-all duration-300 animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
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
        </section>

        {/* Use Cases */}
        <section className="container mx-auto px-4 py-12 md:py-16">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground text-center mb-4">
              How It Enables Proactive Decision-Making
            </h2>
            <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
              The system empowers businesses to anticipate customer needs and take action before issues escalate.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {useCases.map((useCase, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-4 bg-card rounded-xl border border-border animate-fade-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <ArrowRight className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground">{useCase}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technical Stack */}
        <section className="container mx-auto px-4 py-12 md:py-16">
          <div className="max-w-3xl mx-auto bg-card rounded-2xl border border-border p-8 md:p-12">
            <h2 className="text-2xl font-display font-bold text-foreground mb-6">
              Technical Architecture
            </h2>
            
            <div className="space-y-4 text-muted-foreground">
              <p>
                <span className="font-semibold text-foreground">Backend Framework:</span> FastAPI provides high-performance async request handling and automatic OpenAPI documentation.
              </p>
              <p>
                <span className="font-semibold text-foreground">AI Models:</span> Transformer-based embeddings from state-of-the-art language models ensure accurate sentiment detection and intent classification.
              </p>
              <p>
                <span className="font-semibold text-foreground">Data Pipeline:</span> Real-time ingestion system processes incoming communications instantly, updating prediction models with fresh data.
              </p>
              <p>
                <span className="font-semibold text-foreground">Prediction Engine:</span> Custom-trained classification models predict probable next actions with confidence scoring for prioritization.
              </p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="container mx-auto px-4 py-8 border-t border-border">
          <div className="text-center text-muted-foreground text-sm">
            <p>© 2024 ClientDecisionEnrichment.com. All rights reserved.</p>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default About;
