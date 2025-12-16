import { useParams, Navigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import AnalysisInput from "@/components/AnalysisInput";
import { Mail, MessageSquare, ThumbsUp, Phone, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const moduleConfig = {
  email: {
    title: "Analyze Client Email",
    placeholder: "Paste the client's email content here...\n\nExample:\nDear Support Team,\n\nI've been a customer for 3 years and I'm very disappointed with the recent service changes. The new pricing structure is confusing and I'm considering switching to a competitor...",
    icon: Mail,
    breadcrumb: "Clients Email",
  },
  chat: {
    title: "Analyze Client Chat",
    placeholder: "Paste the chat conversation here...\n\nExample:\nCustomer: Hi, I need help with my order\nAgent: Hello! I'd be happy to help. What's your order number?\nCustomer: It's #12345. The delivery is taking too long and I'm frustrated...",
    icon: MessageSquare,
    breadcrumb: "Clients Chats",
  },
  feedback: {
    title: "Analyze Client Feedback",
    placeholder: "Paste the client's feedback here...\n\nExample:\nThe product exceeded my expectations! The quality is excellent and the customer support team was incredibly helpful when I had questions. I would definitely recommend this to my colleagues...",
    icon: ThumbsUp,
    breadcrumb: "Clients Feedback",
  },
  calls: {
    title: "Analyze Call Summary",
    placeholder: "Paste the call transcript or summary here...\n\nExample:\nCall Duration: 15 minutes\nCustomer expressed frustration about billing discrepancy. Agent explained the charges and offered a partial refund. Customer seemed satisfied with the resolution but mentioned they would monitor future bills closely...",
    icon: Phone,
    breadcrumb: "Calls Checkup",
  },
};

const AnalyzePage = () => {
  const { type } = useParams<{ type: string }>();
  const navigate = useNavigate();

  if (!type || !moduleConfig[type as keyof typeof moduleConfig]) {
    return <Navigate to="/dashboard" replace />;
  }

  const config = moduleConfig[type as keyof typeof moduleConfig];
  const Icon = config.icon;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="mb-6 animate-fade-in">
          <Button
            variant="ghost"
            onClick={() => navigate("/dashboard")}
            className="gap-2 text-muted-foreground hover:text-foreground -ml-2"
          >
            <ArrowLeft size={18} />
            Back to Dashboard
          </Button>
        </div>

        {/* Header */}
        <div className="mb-8 animate-fade-up">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Icon className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{config.breadcrumb}</p>
              <h1 className="text-2xl font-display font-bold text-foreground">
                {config.title}
              </h1>
            </div>
          </div>
        </div>

        <AnalysisInput title={config.title} placeholder={config.placeholder} />
      </main>
    </div>
  );
};

export default AnalyzePage;
