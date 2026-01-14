import { prisma } from '@/lib/db';
import { formatCurrency, calculateProgress, goalColors, goalIcons } from '@/lib/utils';
import { Shield, GraduationCap, Plane, Home, TrendingUp, ShoppingCart, PiggyBank, ArrowRight } from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  shield: Shield,
  'graduation-cap': GraduationCap,
  plane: Plane,
  home: Home,
  'trending-up': TrendingUp,
};

async function getDashboardData() {
  const [vaults, recentLists, totalTransactions] = await Promise.all([
    prisma.savingsVault.findMany({
      include: {
        transactions: {
          orderBy: { date: 'desc' },
          take: 5,
        },
      },
    }),
    prisma.shoppingList.findMany({
      orderBy: { createdAt: 'desc' },
      take: 5,
      include: {
        items: true,
      },
    }),
    prisma.vaultTransaction.aggregate({
      _sum: { amount: true },
    }),
  ]);

  const totalSaved = vaults.reduce((acc, vault) => acc + vault.currentAmount, 0);
  const totalGoals = vaults.reduce((acc, vault) => acc + vault.targetAmount, 0);

  return {
    vaults,
    recentLists,
    totalSaved,
    totalGoals,
    lifetimeSavings: totalTransactions._sum.amount || 0,
  };
}

export default async function Dashboard() {
  const { vaults, recentLists, totalSaved, totalGoals, lifetimeSavings } = await getDashboardData();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-gray-500">Track your shopping savings and financial goals</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center">
            <div className="p-3 bg-primary-100 rounded-lg">
              <PiggyBank className="w-6 h-6 text-primary-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Saved</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalSaved)}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-lg">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Goal Progress</p>
              <p className="text-2xl font-bold text-gray-900">
                {totalGoals > 0 ? `${Math.round((totalSaved / totalGoals) * 100)}%` : '0%'}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-lg">
              <ShoppingCart className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Lifetime Savings</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(lifetimeSavings)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Savings Vaults */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Savings Vaults</h2>
          <a href="/vaults" className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center">
            View all <ArrowRight className="w-4 h-4 ml-1" />
          </a>
        </div>

        {vaults.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
            <PiggyBank className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No savings vaults yet</h3>
            <p className="text-gray-500 mb-4">Create your first savings vault to start tracking your goals</p>
            <a
              href="/vaults/new"
              className="inline-flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              Create Vault
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {vaults.map((vault) => {
              const IconComponent = iconMap[vault.icon] || Shield;
              const progress = calculateProgress(vault.currentAmount, vault.targetAmount);

              return (
                <div
                  key={vault.id}
                  className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className="p-3 rounded-lg"
                      style={{ backgroundColor: `${vault.color}20` }}
                    >
                      <IconComponent
                        className="w-6 h-6"
                        style={{ color: vault.color }}
                      />
                    </div>
                    <span className="text-xs font-medium text-gray-400 uppercase">
                      {vault.goalType}
                    </span>
                  </div>

                  <h3 className="font-semibold text-gray-900 mb-1">{vault.name}</h3>

                  <div className="flex items-baseline gap-1 mb-3">
                    <span className="text-2xl font-bold" style={{ color: vault.color }}>
                      {formatCurrency(vault.currentAmount)}
                    </span>
                    <span className="text-sm text-gray-400">
                      / {formatCurrency(vault.targetAmount)}
                    </span>
                  </div>

                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div
                      className="h-2 rounded-full transition-all duration-500"
                      style={{
                        width: `${progress}%`,
                        backgroundColor: vault.color,
                      }}
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-2">{Math.round(progress)}% complete</p>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Recent Shopping Lists */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Recent Shopping Lists</h2>
          <a href="/shopping" className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center">
            View all <ArrowRight className="w-4 h-4 ml-1" />
          </a>
        </div>

        {recentLists.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
            <ShoppingCart className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No shopping lists yet</h3>
            <p className="text-gray-500 mb-4">Create a shopping list to start finding savings</p>
            <a
              href="/shopping/new"
              className="inline-flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              Create List
            </a>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    List Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Items
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Savings
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {recentLists.map((list) => (
                  <tr key={list.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-medium text-gray-900">{list.name}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {list.items.length} items
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-2 py-1 text-xs font-medium rounded-full ${
                          list.status === 'completed'
                            ? 'bg-green-100 text-green-800'
                            : list.status === 'optimized'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {list.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-medium text-green-600">
                        {formatCurrency(list.totalSavings)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
