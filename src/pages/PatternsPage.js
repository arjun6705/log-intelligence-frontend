import Card from "../components/Card";
import { LineChartComponent, BarChartComponent } from "../components/Chart";
import { useStats, useTraffic, useErrors } from "../api/api";

const OverviewPage = () => {
  const { data: stats, isLoading: statsLoading } = useStats();
  const { data: trafficData } = useTraffic("24h");
  const { data: errorData } = useErrors();

  if (statsLoading) return <p>Loading...</p>;

  return (
    <div className="p-6 space-y-6">
      <div className="flex gap-4">
        <Card title="Total Logs" value={stats.totalLogs} />
        <Card title="Error Rate" value={(stats.errorRate * 100).toFixed(2) + "%"} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <LineChartComponent data={trafficData} xKey="timestamp" yKey="requests" />
        <BarChartComponent data={errorData} xKey="status" yKey="count" />
      </div>
    </div>
  );
};

export default OverviewPage;
