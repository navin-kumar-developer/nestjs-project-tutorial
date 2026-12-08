
function DashboardStats({ products = [] }) {
  const totalProducts = products.length;

  const inventoryValue = products.reduce((total, product) => {
    return total + (Number(product.price) || 0) * (Number(product.stock) || 0);
  }, 0);

  const lowStockProducts = products.filter((product) => {
    const stock = Number(product.stock);
    return stock > 0 && stock <= 5;
  });

  const outOfStockProducts = products.filter(
    (product) => Number(product.stock) === 0
  );

  const stats = [
    {
      title: "Total Products",
      value: totalProducts,
      icon: "📦",
      color: "text-indigo-600",
      bg: "bg-indigo-50",
      description: "Products in inventory",
    },
    {
      title: "Inventory Value",
      value: `₹${inventoryValue.toLocaleString("en-IN")}`,
      icon: "💰",
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      description: "Total stock value",
    },
    {
      title: "Low Stock",
      value: lowStockProducts.length,
      icon: "⚠️",
      color: "text-amber-600",
      bg: "bg-amber-50",
      description: "Products need attention",
    },
    {
      title: "Out of Stock",
      value: outOfStockProducts.length,
      icon: "🚨",
      color: "text-rose-600",
      bg: "bg-rose-50",
      description: "Products unavailable",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
      {stats.map((stat) => (
        <div
          key={stat.title}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
        >
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-500">
                {stat.title}
              </p>

              <h2 className={`text-2xl font-extrabold mt-3 ${stat.color}`}>
                {stat.value}
              </h2>
            </div>

            <div className={`${stat.bg} w-12 h-12 rounded-xl flex items-center justify-center text-2xl`}>
              {stat.icon}
            </div>
          </div>

          <p className="text-xs text-slate-400 mt-4">
            {stat.description}
          </p>
        </div>
      ))}
    </div>
  );
}

export default DashboardStats;
