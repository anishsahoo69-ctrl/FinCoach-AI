import React, { useState } from 'react';
import {
  Briefcase,
  TrendingUp,
  TrendingDown,
  Plus,
  DollarSign,
  PieChart as PieIcon,
  Layers,
  ArrowUpRight,
  ShieldCheck,
  Info,
  Calendar,
  Trash2,
} from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from 'recharts';
import { Card, Button, Input, Badge, Modal } from '../../components/ui';
import formatCurrency from '../../utils/formatCurrency';

const INITIAL_INVESTMENTS = [
  {
    id: '1',
    name: 'Nifty 50 Index Fund',
    category: 'Mutual Funds',
    investedAmount: 25000,
    currentValue: 28450,
    returnRate: 13.8,
    type: 'SIP',
    date: '2026-10-15',
  },
  {
    id: '2',
    name: 'Parag Parikh Flexi Cap Fund',
    category: 'Mutual Funds',
    investedAmount: 18000,
    currentValue: 20520,
    returnRate: 14.0,
    type: 'SIP',
    date: '2026-10-20',
  },
  {
    id: '3',
    name: 'Nippon India ETF Gold BeES',
    category: 'Gold',
    investedAmount: 12000,
    currentValue: 13320,
    returnRate: 11.0,
    type: 'Lump Sum',
    date: '2026-11-01',
  },
  {
    id: '4',
    name: 'Tata Consultancy Services (TCS)',
    category: 'Stocks',
    investedAmount: 15000,
    currentValue: 15900,
    returnRate: 6.0,
    type: 'Equity',
    date: '2026-09-12',
  },
  {
    id: '5',
    name: 'Bharat 22 ETF',
    category: 'ETFs',
    investedAmount: 8000,
    currentValue: 8640,
    returnRate: 8.0,
    type: 'Lump Sum',
    date: '2026-08-05',
  },
];

const CATEGORY_COLORS = {
  'Mutual Funds': '#625BEE',
  Stocks: '#16A34A',
  ETFs: '#F59E0B',
  Gold: '#EAB308',
  Other: '#64748B',
};

export default function Investments() {
  const [investments, setInvestments] = useState(INITIAL_INVESTMENTS);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    category: 'Mutual Funds',
    investedAmount: '',
    currentValue: '',
    type: 'SIP',
    date: new Date().toISOString().split('T')[0],
  });

  const totalInvested = investments.reduce((acc, cur) => acc + cur.investedAmount, 0);
  const totalCurrent = investments.reduce((acc, cur) => acc + cur.currentValue, 0);
  const totalGain = totalCurrent - totalInvested;
  const overallReturnRate = totalInvested > 0 ? ((totalGain / totalInvested) * 100).toFixed(2) : 0;

  // Chart data by category
  const allocationData = Object.entries(
    investments.reduce((acc, cur) => {
      acc[cur.category] = (acc[cur.category] || 0) + cur.currentValue;
      return acc;
    }, {})
  ).map(([name, value]) => ({ name, value }));

  const handleAdd = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.investedAmount) return;

    const invested = Number(formData.investedAmount);
    const current = Number(formData.currentValue) || invested;
    const gain = current - invested;
    const returnRate = invested > 0 ? Number(((gain / invested) * 100).toFixed(2)) : 0;

    const newInv = {
      id: Date.now().toString(),
      name: formData.name,
      category: formData.category,
      investedAmount: invested,
      currentValue: current,
      returnRate,
      type: formData.type,
      date: formData.date,
    };

    setInvestments([newInv, ...investments]);
    setShowModal(false);
    setFormData({
      name: '',
      category: 'Mutual Funds',
      investedAmount: '',
      currentValue: '',
      type: 'SIP',
      date: new Date().toISOString().split('T')[0],
    });
  };

  const handleDelete = (id) => {
    setInvestments(investments.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Header and Add Button */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#111827] dark:text-white tracking-tight">
            Investment Portfolio
          </h1>
          <p className="text-xs text-[#64748B] dark:text-[#9CA3AF] mt-1">
            Track your mutual funds, equity SIPs, ETFs, and precious metals in one unified view.
          </p>
        </div>
        <Button
          onClick={() => setShowModal(true)}
          variant="primary"
          icon={<Plus className="w-4 h-4" />}
        >
          Add Investment
        </Button>
      </div>

      {/* Notice Banner */}
      <div className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#111827] border border-[#E5E7EB] dark:border-[#1F2937] flex items-center gap-3 text-xs text-[#64748B] dark:text-[#9CA3AF]">
        <Info className="w-4 h-4 text-[#625BEE] shrink-0" />
        <span>
          <strong>Sample Portfolio Data:</strong> Real-time exchange connections (BSE/NSE) are simulated for demonstration. All calculations are executed accurately based on your entered holdings.
        </span>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-5">
          <span className="text-xs font-medium text-[#64748B] dark:text-[#9CA3AF]">
            Total Invested
          </span>
          <p className="text-2xl font-bold text-[#111827] dark:text-white tabular-nums mt-1">
            {formatCurrency(totalInvested)}
          </p>
          <span className="text-[11px] text-[#64748B] dark:text-[#9CA3AF] block mt-1">
            {investments.length} Active Holdings
          </span>
        </Card>

        <Card className="p-5">
          <span className="text-xs font-medium text-[#64748B] dark:text-[#9CA3AF]">
            Current Portfolio Value
          </span>
          <p className="text-2xl font-bold text-[#625BEE] tabular-nums mt-1">
            {formatCurrency(totalCurrent)}
          </p>
          <span className="text-[11px] text-[#16A34A] font-semibold flex items-center gap-1 mt-1">
            <TrendingUp className="w-3.5 h-3.5" /> +{overallReturnRate}% Overall Return
          </span>
        </Card>

        <Card className="p-5">
          <span className="text-xs font-medium text-[#64748B] dark:text-[#9CA3AF]">
            Total Unrealized Gain
          </span>
          <p className="text-2xl font-bold text-[#16A34A] tabular-nums mt-1">
            +{formatCurrency(totalGain)}
          </p>
          <span className="text-[11px] text-[#64748B] dark:text-[#9CA3AF] block mt-1">
            Profit on investment
          </span>
        </Card>

        <Card className="p-5">
          <span className="text-xs font-medium text-[#64748B] dark:text-[#9CA3AF]">
            Monthly Active SIPs
          </span>
          <p className="text-2xl font-bold text-[#111827] dark:text-white tabular-nums mt-1">
            {formatCurrency(
              investments
                .filter((i) => i.type === 'SIP')
                .reduce((acc, cur) => acc + cur.investedAmount, 0)
            )}
          </p>
          <span className="text-[11px] text-[#64748B] dark:text-[#9CA3AF] block mt-1">
            Auto-debited on schedule
          </span>
        </Card>
      </div>

      {/* Chart & Category Allocation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Card className="lg:col-span-5 p-6">
          <div className="flex items-center justify-between pb-3 border-b border-[#E5E7EB] dark:border-[#1F2937] mb-4">
            <h2 className="text-sm font-bold text-[#111827] dark:text-white flex items-center gap-2">
              <PieIcon className="w-4 h-4 text-[#625BEE]" />
              Asset Allocation
            </h2>
            <Badge variant="primary" size="sm">Distribution</Badge>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={allocationData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {allocationData.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={CATEGORY_COLORS[entry.name] || '#625BEE'}
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val) => [formatCurrency(val), 'Value']}
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #E5E7EB',
                    fontSize: '12px',
                  }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Investment Categories Summary */}
        <Card className="lg:col-span-7 p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#E5E7EB] dark:border-[#1F2937]">
            <h2 className="text-sm font-bold text-[#111827] dark:text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#625BEE]" />
              Category Breakdown
            </h2>
            <span className="text-xs text-[#64748B] dark:text-[#9CA3AF]">
              Target: Diversified
            </span>
          </div>

          <div className="space-y-3">
            {allocationData.map((cat) => {
              const pct = totalCurrent > 0 ? ((cat.value / totalCurrent) * 100).toFixed(1) : 0;
              return (
                <div key={cat.name} className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#1F2937]/50 border border-[#E5E7EB] dark:border-[#1F2937] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: CATEGORY_COLORS[cat.name] || '#625BEE' }}
                    />
                    <div>
                      <p className="text-xs font-bold text-[#111827] dark:text-white">
                        {cat.name}
                      </p>
                      <p className="text-[11px] text-[#64748B] dark:text-[#9CA3AF]">
                        {pct}% of total portfolio
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold text-[#111827] dark:text-white tabular-nums">
                      {formatCurrency(cat.value)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Holdings Table */}
      <Card className="p-6">
        <div className="flex items-center justify-between pb-4 border-b border-[#E5E7EB] dark:border-[#1F2937] mb-4">
          <div>
            <h2 className="text-sm font-bold text-[#111827] dark:text-white">
              Portfolio Holdings & History
            </h2>
            <p className="text-xs text-[#64748B] dark:text-[#9CA3AF]">
              Individual asset performance and allocations
            </p>
          </div>
          <Badge variant="neutral" size="sm">{investments.length} Assets</Badge>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#E5E7EB] dark:border-[#1F2937] text-[#64748B] dark:text-[#9CA3AF] pb-2 font-semibold">
                <th className="py-2.5">Asset Name</th>
                <th className="py-2.5">Category</th>
                <th className="py-2.5">Type</th>
                <th className="py-2.5 text-right">Invested</th>
                <th className="py-2.5 text-right">Current Value</th>
                <th className="py-2.5 text-right">Return</th>
                <th className="py-2.5 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB] dark:divide-[#1F2937]">
              {investments.map((item) => {
                const isPositive = item.returnRate >= 0;
                return (
                  <tr key={item.id} className="hover:bg-[#F8FAFC] dark:hover:bg-[#1F2937]/40 transition-colors">
                    <td className="py-3 font-semibold text-[#111827] dark:text-white">
                      {item.name}
                    </td>
                    <td className="py-3">
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-[#EEF2FF] text-[#625BEE] dark:bg-[#625BEE]/20">
                        {item.category}
                      </span>
                    </td>
                    <td className="py-3 text-[#64748B] dark:text-[#9CA3AF]">{item.type}</td>
                    <td className="py-3 text-right tabular-nums text-[#111827] dark:text-white">
                      {formatCurrency(item.investedAmount)}
                    </td>
                    <td className="py-3 text-right tabular-nums font-bold text-[#111827] dark:text-white">
                      {formatCurrency(item.currentValue)}
                    </td>
                    <td className="py-3 text-right tabular-nums font-bold">
                      <span className={isPositive ? 'text-[#16A34A]' : 'text-[#DC2626]'}>
                        {isPositive ? '+' : ''}{item.returnRate}%
                      </span>
                    </td>
                    <td className="py-3 text-center">
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="text-[#94A3B8] hover:text-[#DC2626] transition-colors p-1 cursor-pointer"
                        title="Delete asset"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Add Investment Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white dark:bg-[#111827] rounded-2xl max-w-md w-full p-6 border border-[#E5E7EB] dark:border-[#1F2937] shadow-xl space-y-4">
            <h3 className="text-base font-bold text-[#111827] dark:text-white">
              Add Investment Asset
            </h3>

            <form onSubmit={handleAdd} className="space-y-3">
              <Input
                label="Asset Name"
                placeholder="e.g. Nippon Nifty 50 Index Fund"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#111827] dark:text-white mb-1.5">
                    Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[#E5E7EB] dark:border-[#1F2937] bg-white dark:bg-[#111827] text-[#111827] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#625BEE]"
                  >
                    <option value="Mutual Funds">Mutual Funds</option>
                    <option value="Stocks">Stocks</option>
                    <option value="ETFs">ETFs</option>
                    <option value="Gold">Gold</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#111827] dark:text-white mb-1.5">
                    Investment Type
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[#E5E7EB] dark:border-[#1F2937] bg-white dark:bg-[#111827] text-[#111827] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#625BEE]"
                  >
                    <option value="SIP">Monthly SIP</option>
                    <option value="Lump Sum">Lump Sum</option>
                    <option value="Equity">Direct Equity</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="Invested Amount (₹)"
                  type="number"
                  placeholder="25000"
                  value={formData.investedAmount}
                  onChange={(e) => setFormData({ ...formData, investedAmount: e.target.value })}
                  required
                />
                <Input
                  label="Current Value (₹)"
                  type="number"
                  placeholder="28000"
                  value={formData.currentValue}
                  onChange={(e) => setFormData({ ...formData, currentValue: e.target.value })}
                />
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <Button variant="outline" size="sm" onClick={() => setShowModal(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" size="sm">
                  Save Holding
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
