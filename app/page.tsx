import { SummaryCards } from "@/components/SummaryCards";
import { Analytics } from "@/components/Analytics";
import { InventoryGrid } from "@/components/InventoryGrid";

export default function Dashboard(){
  return (
    <main className="min-h-screen bg-black text-white p-6 space-y-8">
      <header className="flex justify-between items-center border-b border-slate-900 pb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Aura Engine
          </h1>
          <p className="text-clate-500 text-sm">Enterprise Inventory Control Center</p>
        </div>
        <div className="text-xs font-mono text-slate-700">v1.0.4 - Live Data Mode</div>
      </header>

      {/* KPI Summary Cards */}
      <SummaryCards/>
      
      {/* Visual Analytics */}
      <div className="grid grid-cols-1 gap-6">
        <h2 className="text-lg font-semibold mb-4 text-slate-200">Category Allocations</h2>
        <Analytics />
      </div>

      {/* Data grid of 50,000 SKUs */}
      <section className="pt-4">
        <div>
            <h2 className="text-xl font-semibold mb-4">Inventory Management</h2>
            <p className="text-sm text-slate-500">Real time search and filter processing over 50,000 active SKU items.</p>
        </div>
        <InventoryGrid />
      </section>
    </main>
  );
}