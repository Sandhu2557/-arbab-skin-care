import { useMemo } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  type ChartData,
  type ChartOptions
} from 'chart.js';
import { Line, Doughnut, Bar } from 'react-chartjs-2';
import { db, formatPKR } from '@/lib/db';
import type { Order } from '@/lib/types';
import { TrendingUp, ShoppingBag, Package, Users } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const CHART_COLORS = {
  primary: 'hsl(var(--primary))',
  emerald: '#10b981',
  sky: '#0ea5e9',
  rose: '#f43f5e',
  violet: '#8b5cf6',
  amber: '#f59e0b'
};

export default function AdminAnalytics({ orders }: { orders: Order[] }) {
  const activeOrders = orders.filter(o => o.orderStatus !== 'CANCELLED');
  const revenue = activeOrders.reduce((sum, o) => sum + o.totalAmount, 0);
  const avgOrderValue = activeOrders.length ? Math.round(revenue / activeOrders.length) : 0;

  const revenueByDay = useMemo(() => {
    const days: { label: string; total: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const key = date.toDateString();
      const dayTotal = activeOrders
        .filter(o => new Date(o.createdAt).toDateString() === key)
        .reduce((s, o) => s + o.totalAmount, 0);
      days.push({ label: date.toLocaleDateString('en-PK', { weekday: 'short' }), total: dayTotal });
    }
    return days;
  }, [activeOrders]);

  const revenueData: ChartData<'line'> = {
    labels: revenueByDay.map(d => d.label),
    datasets: [{
      label: 'Revenue (PKR)',
      data: revenueByDay.map(d => d.total),
      borderColor: CHART_COLORS.primary,
      backgroundColor: 'hsl(var(--primary)/.1)',
      fill: true,
      tension: 0.4,
      pointBackgroundColor: CHART_COLORS.primary,
      pointRadius: 4
    }]
  };

  const statusCounts = (['PENDING', 'SHIPPED', 'DELIVERED', 'CANCELLED'] as const).map(status => ({
    status,
    count: orders.filter(o => o.orderStatus === status).length
  }));

  const statusData: ChartData<'doughnut'> = {
    labels: statusCounts.map(s => s.status.toLowerCase()),
    datasets: [{
      data: statusCounts.map(s => s.count),
      backgroundColor: [CHART_COLORS.amber, CHART_COLORS.sky, CHART_COLORS.emerald, CHART_COLORS.rose],
      borderWidth: 2,
      borderColor: 'hsl(var(--card))'
    }]
  };

  const productRevenue = new Map<string, number>();
  activeOrders.forEach(o => {
    o.items.forEach(item => {
      productRevenue.set(item.name, (productRevenue.get(item.name) || 0) + item.price * item.quantity);
    });
  });
  const topProducts = [...productRevenue.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const productData: ChartData<'bar'> = {
    labels: topProducts.map(([name]) => name.length > 22 ? name.slice(0, 22) + '…' : name),
    datasets: [{
      label: 'Sales (PKR)',
      data: topProducts.map(([, total]) => total),
      backgroundColor: topProducts.map((_, i) => [CHART_COLORS.primary, CHART_COLORS.sky, CHART_COLORS.emerald, CHART_COLORS.violet, CHART_COLORS.amber][i % 5]),
      borderRadius: 6
    }]
  };

  const paymentCounts = (['COD', 'CARD', 'JAZZCASH', 'EASYPAISA'] as const).map(pm => ({
    method: pm,
    count: orders.filter(o => o.paymentMethod === pm).length
  }));

  const paymentData: ChartData<'doughnut'> = {
    labels: paymentCounts.map(p => p.method.toLowerCase()),
    datasets: [{
      data: paymentCounts.map(p => p.count),
      backgroundColor: [CHART_COLORS.emerald, CHART_COLORS.sky, CHART_COLORS.rose, CHART_COLORS.violet],
      borderWidth: 2,
      borderColor: 'hsl(var(--card))'
    }]
  };

  const lineOptions: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { callbacks: { label: ctx => ` ${formatPKR(ctx.parsed.y as number)}` } }
    },
    scales: {
      y: { grid: { color: 'hsl(var(--border)/.4)' }, ticks: { callback: v => formatPKR(Number(v)) } },
      x: { grid: { display: false } }
    }
  };

  const barOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    indexAxis: 'y' as const,
    plugins: {
      legend: { display: false },
      tooltip: { callbacks: { label: ctx => ` ${formatPKR(ctx.parsed.x as number)}` } }
    },
    scales: {
      x: { grid: { color: 'hsl(var(--border)/.4)' }, ticks: { callback: v => formatPKR(Number(v)) } },
      y: { grid: { display: false } }
    }
  };

  const doughnutOptions: ChartOptions<'doughnut'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom', labels: { usePointStyle: true, padding: 12 } }
    },
    cutout: '62%'
  };

  const stats = [
    { label: 'Total Revenue', value: formatPKR(revenue), icon: TrendingUp, color: 'text-[hsl(var(--primary))]' },
    { label: 'Total Orders', value: String(orders.length), icon: ShoppingBag, color: 'text-sky-600' },
    { label: 'Avg Order Value', value: formatPKR(avgOrderValue), icon: Package, color: 'text-emerald-600' },
    { label: 'Unique Customers', value: String(new Set(orders.map(o => o.customerPhone)).size), icon: Users, color: 'text-violet-600' }
  ];

  return (
    <div className="mt-8 space-y-6">
      <div>
        <h3 className="font-display text-3xl italic text-[hsl(var(--accent))]">Analytics</h3>
        <p className="mt-1 font-mono text-[10px] uppercase tracking-[.16em] text-[hsl(var(--muted-foreground))]">
          Live store performance dashboard
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(s => (
          <div key={s.label} className="rounded-3xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[.16em] text-[hsl(var(--muted-foreground))]">{s.label}</span>
              <s.icon size={18} className={s.color} />
            </div>
            <p className="mt-2 font-mono text-2xl font-bold text-[hsl(var(--accent))]">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-3xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5 shadow-sm lg:col-span-2">
          <h4 className="font-mono text-[11px] font-bold uppercase tracking-[.16em] text-[hsl(var(--accent))]">Revenue · Last 7 Days</h4>
          <div className="mt-4 h-64">
            <Line data={revenueData} options={lineOptions} />
          </div>
        </div>
        <div className="rounded-3xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5 shadow-sm">
          <h4 className="font-mono text-[11px] font-bold uppercase tracking-[.16em] text-[hsl(var(--accent))]">Orders by Status</h4>
          <div className="mt-4 h-64">
            <Doughnut data={statusData} options={doughnutOptions} />
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5 shadow-sm">
          <h4 className="font-mono text-[11px] font-bold uppercase tracking-[.16em] text-[hsl(var(--accent))]">Top Products by Sales</h4>
          <div className="mt-4 h-64">
            <Bar data={productData} options={barOptions} />
          </div>
        </div>
        <div className="rounded-3xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5 shadow-sm">
          <h4 className="font-mono text-[11px] font-bold uppercase tracking-[.16em] text-[hsl(var(--accent))]">Payment Methods</h4>
          <div className="mt-4 h-64">
            <Doughnut data={paymentData} options={doughnutOptions} />
          </div>
        </div>
      </div>
    </div>
  );
}
