import Navbar from "@/components/Navbar";
import DashboardCard from "@/components/DashboardCard";
import { Mail, MessageSquare, ThumbsUp, Phone, Brain } from "lucide-react";

const Dashboard = () => {
  const modules = [
    {
      title: "Clients Email",
      description: "Analyze customer emails to understand sentiment and predict their next actions.",
      icon: Mail,
      path: "/analyze/email",
    },
    {
      title: "Clients Chats",
      description: "Process chat conversations to identify customer intent and satisfaction levels.",
      icon: MessageSquare,
      path: "/analyze/chat",
    },
    {
      title: "Clients Feedback",
      description: "Evaluate customer feedback to gauge overall satisfaction and improvement areas.",
      icon: ThumbsUp,
      path: "/analyze/feedback",
    },
    {
      title: "Calls Checkup",
      description: "Review call transcripts to assess customer experience and follow-up needs.",
      icon: Phone,
      path: "/analyze/calls",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8 md:py-12">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Brain size={16} />
            AI Predictive Decision Support
          </div>
          
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4">
            Client Decision Enrichment System
          </h1>
          
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Analyze client interactions across multiple channels to predict behavior and make data-driven decisions.
          </p>
        </div>

        {/* Module Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {modules.map((module, index) => (
            <DashboardCard
              key={module.path}
              title={module.title}
              description={module.description}
              icon={module.icon}
              path={module.path}
              delay={0.1 + index * 0.1}
            />
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {[
            { label: "Accuracy Rate", value: "94.7%" },
            { label: "Analyses Today", value: "1,247" },
            { label: "Avg Response", value: "1.2s" },
            { label: "Active Users", value: "328" },
          ].map((stat, index) => (
            <div
              key={stat.label}
              className="text-center p-4 rounded-xl bg-card border border-border animate-fade-up"
              style={{ animationDelay: `${0.5 + index * 0.1}s` }}
            >
              <p className="text-2xl md:text-3xl font-display font-bold text-primary">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
