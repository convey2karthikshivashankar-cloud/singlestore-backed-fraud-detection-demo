import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, ShieldAlert, Ratio } from 'lucide-react';

interface DashboardHeaderProps {
  metrics: {
    total: number;
    flagged: number;
  };
}

const DashboardHeader = ({ metrics }: DashboardHeaderProps) => {
  const { total, flagged } = metrics;
  const suspiciousRatio = total > 0 ? (flagged / total) * 100 : 0;

  return (
    <header>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">FraudView</h1>
          <p className="text-lg text-muted-foreground">Real-Time Fraud Detection & Risk Management</p>
        </div>
        <p className="text-sm text-muted-foreground mt-2 md:mt-0">Powered by SingleStoreDB</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Transactions (24h)</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{total.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Flagged Transactions (24h)</CardTitle>
            <ShieldAlert className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">{flagged.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Suspicious Activity Ratio</CardTitle>
            <Ratio className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{suspiciousRatio.toFixed(2)}%</div>
          </CardContent>
        </Card>
      </div>
    </header>
  );
};

export default DashboardHeader;
