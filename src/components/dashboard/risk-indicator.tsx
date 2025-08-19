import { cn } from '@/lib/utils';

interface RiskIndicatorProps {
  score: number;
}

const RiskIndicator = ({ score }: RiskIndicatorProps) => {
  const getRiskColor = () => {
    if (score > 0.8) return 'bg-destructive';
    if (score > 0.5) return 'bg-yellow-500';
    return 'bg-accent';
  };

  return (
    <div className={cn("w-3 h-3 rounded-full shrink-0", getRiskColor())} />
  );
};

export default RiskIndicator;
