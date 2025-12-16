import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Sparkles } from "lucide-react";
import SentimentBadge from "@/components/SentimentBadge";
import ActionPrediction from "@/components/ActionPrediction";

type Sentiment = "happy" | "neutral" | "sad";
type ActionType = "purchase" | "churn" | "escalate" | "service" | "info";

interface AnalysisResult {
  sentiment: Sentiment;
  action: ActionType;
  probability: number;
}

interface AnalysisInputProps {
  title: string;
  placeholder: string;
}

const AnalysisInput = ({ title, placeholder }: AnalysisInputProps) => {
  const [input, setInput] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const analyzeText = async () => {
    if (!input.trim()) return;

    setIsAnalyzing(true);
    setResult(null);

    // Simulate AI analysis
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Generate mock analysis based on text content
    const text = input.toLowerCase();
    
    let sentiment: Sentiment = "neutral";
    let action: ActionType = "info";
    let probability = 65;

    // Simple sentiment detection
    if (text.includes("thank") || text.includes("great") || text.includes("love") || text.includes("excellent") || text.includes("happy")) {
      sentiment = "happy";
      action = "purchase";
      probability = Math.floor(Math.random() * 20) + 75;
    } else if (text.includes("angry") || text.includes("terrible") || text.includes("cancel") || text.includes("refund") || text.includes("worst")) {
      sentiment = "sad";
      action = "churn";
      probability = Math.floor(Math.random() * 20) + 70;
    } else if (text.includes("issue") || text.includes("problem") || text.includes("urgent") || text.includes("help")) {
      sentiment = "neutral";
      action = "escalate";
      probability = Math.floor(Math.random() * 25) + 60;
    } else if (text.includes("service") || text.includes("support") || text.includes("request")) {
      sentiment = "neutral";
      action = "service";
      probability = Math.floor(Math.random() * 20) + 55;
    }

    setResult({ sentiment, action, probability });
    setIsAnalyzing(false);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-card rounded-2xl border border-border p-6 md:p-8 shadow-sm animate-fade-up">
        <h2 className="text-xl font-display font-semibold text-foreground mb-4">
          {title}
        </h2>
        
        <Textarea
          placeholder={placeholder}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="min-h-[180px] resize-none text-base mb-4"
        />
        
        <Button
          onClick={analyzeText}
          disabled={isAnalyzing || !input.trim()}
          variant="hero"
          size="lg"
          className="w-full md:w-auto"
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Sparkles size={18} />
              Analyze
            </>
          )}
        </Button>
      </div>

      {result && (
        <div className="mt-8 space-y-6">
          <div className="bg-card rounded-2xl border border-border p-6 md:p-8 shadow-sm animate-scale-in">
            <h3 className="text-lg font-display font-semibold text-foreground mb-4">
              Client Sentiment Analysis
            </h3>
            <SentimentBadge sentiment={result.sentiment} size="lg" />
          </div>

          <ActionPrediction action={result.action} probability={result.probability} />
        </div>
      )}
    </div>
  );
};

export default AnalysisInput;
