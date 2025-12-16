import { Smile, Meh, Frown } from "lucide-react";

type Sentiment = "happy" | "neutral" | "sad";

interface SentimentBadgeProps {
  sentiment: Sentiment;
  size?: "sm" | "md" | "lg";
}

const SentimentBadge = ({ sentiment, size = "md" }: SentimentBadgeProps) => {
  const config = {
    happy: {
      icon: Smile,
      label: "Happy",
      bgClass: "bg-success/10",
      textClass: "text-success",
      borderClass: "border-success/20",
    },
    neutral: {
      icon: Meh,
      label: "Neutral",
      bgClass: "bg-primary/10",
      textClass: "text-primary",
      borderClass: "border-primary/20",
    },
    sad: {
      icon: Frown,
      label: "Sad",
      bgClass: "bg-destructive/10",
      textClass: "text-destructive",
      borderClass: "border-destructive/20",
    },
  };

  const sizeClasses = {
    sm: {
      container: "px-3 py-1.5 gap-1.5",
      icon: "w-4 h-4",
      text: "text-sm",
    },
    md: {
      container: "px-4 py-2 gap-2",
      icon: "w-5 h-5",
      text: "text-base",
    },
    lg: {
      container: "px-5 py-3 gap-2.5",
      icon: "w-6 h-6",
      text: "text-lg",
    },
  };

  const { icon: Icon, label, bgClass, textClass, borderClass } = config[sentiment];
  const sizes = sizeClasses[size];

  return (
    <div
      className={`inline-flex items-center ${sizes.container} rounded-full border ${bgClass} ${borderClass} ${textClass} font-medium animate-scale-in`}
    >
      <Icon className={sizes.icon} />
      <span className={sizes.text}>{label}</span>
    </div>
  );
};

export default SentimentBadge;
