import {
  Smartphone,
  Laptop,
  Headphones,
  Home,
  ShoppingBag,
  Camera,
  Watch,
  Gamepad2,
  ArrowUpRight,
} from "lucide-react";

const TrendingCategories = () => {
  const categories = [
    {
      id: 1,
      name: "Electronics",
      icon: Smartphone,
      iconBg: "bg-sky-50 text-sky-600 border-sky-100",
      deals: "150+ deals",
      description: "Smartphones, tablets, and daily tech",
    },
    {
      id: 2,
      name: "Computers",
      icon: Laptop,
      iconBg: "bg-slate-100 text-slate-700 border-slate-200",
      deals: "89+ deals",
      description: "Laptops, monitors, and desk setups",
    },
    {
      id: 3,
      name: "Audio",
      icon: Headphones,
      iconBg: "bg-emerald-50 text-emerald-600 border-emerald-100",
      deals: "67+ deals",
      description: "Headphones, earbuds, and speakers",
    },
    {
      id: 4,
      name: "Home & Kitchen",
      icon: Home,
      iconBg: "bg-amber-50 text-amber-600 border-amber-100",
      deals: "120+ deals",
      description: "Appliances, lighting, and essentials",
    },
    {
      id: 5,
      name: "Fashion",
      icon: ShoppingBag,
      iconBg: "bg-rose-50 text-rose-600 border-rose-100",
      deals: "200+ deals",
      description: "Apparel, footwear, and accessories",
    },
    {
      id: 6,
      name: "Photography",
      icon: Camera,
      iconBg: "bg-cyan-50 text-cyan-600 border-cyan-100",
      deals: "45+ deals",
      description: "Cameras, lenses, and creator gear",
    },
    {
      id: 7,
      name: "Wearables",
      icon: Watch,
      iconBg: "bg-teal-50 text-teal-600 border-teal-100",
      deals: "78+ deals",
      description: "Smartwatches and fitness trackers",
    },
    {
      id: 8,
      name: "Gaming",
      icon: Gamepad2,
      iconBg: "bg-indigo-50 text-indigo-600 border-indigo-100",
      deals: "95+ deals",
      description: "Consoles, controllers, and accessories",
    },
  ];

  return (
    <section className="py-16 md:py-20 bg-white border-b border-neutral-100">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-primary-600 bg-primary-50 border border-primary-100 px-3 py-1 rounded-full mb-3">
            Categories
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-neutral-900 mb-3 tracking-tight">
            Trending Categories
          </h2>
          <p className="text-base md:text-lg text-neutral-500 max-w-2xl mx-auto">
            Browse popular niches and jump straight to the best price drops.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <div
                key={category.id}
                className="group bg-white border border-neutral-200/80 hover:border-primary-300 rounded-2xl p-5 md:p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md cursor-pointer flex flex-col justify-between"
              >
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`w-11 h-11 rounded-xl border flex items-center justify-center transition-transform duration-200 group-hover:scale-105 ${category.iconBg}`}
                  >
                    <IconComponent className="w-5 h-5" strokeWidth={1.85} />
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-neutral-300 group-hover:text-primary-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
                </div>

                <div>
                  <h3 className="text-base md:text-lg font-semibold text-neutral-900 mb-1 group-hover:text-primary-700 transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-xs md:text-sm text-neutral-500 leading-relaxed mb-3">
                    {category.description}
                  </p>
                  <span className="inline-block text-[11px] font-medium text-neutral-600 bg-neutral-100 px-2.5 py-0.5 rounded-full">
                    {category.deals}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TrendingCategories;
