import { TrendingUp, TrendingDown, AlertTriangle, ShoppingCart, MessageSquare, Info } from "lucide-react";

type ActionType = 
  | "purchase" 
  | "churn" 
  | "escalate" 
  | "service" 
  | "info";

interface ActionPredictionProps {
  action: ActionType;
  probability: number;
}

const ActionPrediction = ({ action, probability }: ActionPredictionProps) => {
  const config = {
    purchase: {
      icon: ShoppingCart,
      label: "Likely to Purchase",
      color: "text-success",
      bgColor: "bg-success/10",
      barColor: "bg-success",
    },
    churn: {
      icon: TrendingDown,
      label: "Likely to Churn",
      color: "text-destructive",
      bgColor: "bg-destructive/10",
      barColor: "bg-destructive",
    },
    escalate: {
      icon: AlertTriangle,
      label: "Likely to Escalate Issue",
      color: "text-warning",
      bgColor: "bg-warning/10",
      barColor: "bg-warning",
    },
    service: {
      icon: MessageSquare,
      label: "Likely to Request Service",
      color: "text-primary",
      bgColor: "bg-primary/10",
      barColor: "bg-primary",
    },
    info: {
      icon: Info,
      label: "Likely to Provide More Info",
      color: "text-muted-foreground",
      bgColor: "bg-muted",
      barColor: "bg-muted-foreground",
    },
  };

  const { icon: Icon, label, color, bgColor, barColor } = config[action];

  return (
    <div className="p-5 bg-card rounded-xl border border-border animate-slide-in-right">
      <div className="flex items-start gap-4">
        <div className={`w-12 h-12 rounded-xl ${bgColor} flex items-center justify-center flex-shrink-0`}>
          <Icon className={`w-6 h-6 ${color}`} />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold text-foreground">Next Action Prediction</h4>
            <span className={`text-2xl font-bold ${color}`}>{probability}%</span>
          </div>
          
          <p className={`text-sm ${color} font-medium mb-3`}>{label}</p>
          
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
            <div 
              className={`h-full ${barColor} rounded-full transition-all duration-1000 ease-out`}
              style={{ width: `${probability}%` }}
            />
          </div>
          
          <p className="text-xs text-muted-foreground mt-2">
            Confidence score based on AI analysis
          </p>
        </div>
      </div>
    </div>
  );
};

export default ActionPrediction;
