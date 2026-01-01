import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

interface KPICardProps {
  title: string;
  value: string | number;
  icon?: React.ReactNode;
}

export function KPICard({ title, value, icon }: KPICardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon && <div className="h-4 w-4 text-muted-foreground">{icon}</div>}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
      </CardContent>
    </Card>
  );
}
