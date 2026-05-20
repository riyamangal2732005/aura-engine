"use client";

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
// import allDataRaw from '../data/mockInventory.json';
import { fetchDashboardAnalytics } from "@/lib/dashboardEngine";
import { useState, useEffect } from "react";

// interface InventoryItem{
//     id: string;
//     name: string;
//     category: string;
//     stockLevel: number;
//     price: number;
// }

interface RestockItem {
  name: string;
  stock: number;
}

interface PortfolioItem {
  name: string;
  value: number;
  percentage: number;
}

interface AnalyticsData {
  restockPriority: RestockItem[];
  portfolioDistribution: PortfolioItem[];
}

type TooltipProps = {
  active?: boolean;
  payload?: {
    value: number;
    name: string;
    payload: {
      name: string;
      percentage?: number;
    };
  }[];
  isPieChart?: boolean;
};



const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

// const allData = allDataRaw as InventoryItem[];

const CustomTooltip = ({ active, payload }: TooltipProps) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-slate-950 border-2 border-white/60 p-4 rounded-xl shadow-[0_0_25px_rgba(255,255,255,0.25)] backdrop-blur-md animate-in fade-in zoom-in-95 duration-100">
                <p className="text-sm font-black text-white tracking-wide mb-1">
                    {payload[0].payload.name}
                </p>
                <div className="flex items-center gap-2 mt-1.5">
                    <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                    <p className="text-xs font-bold text-slate-200">
                        <span className="text-slate-400 font-medium">Stock Left:</span> {payload[0].value}
                    </p>
                </div>
            </div>
        );
    }
    return null;
};

const DashboardTooltip = ({ active, payload, isPieChart }: TooltipProps) => {
    if (active && payload && payload.length) {
        const dataItem = payload[0];

        return (
            <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl min-w-[180px]">
                {/* Product Name */}
                <p className="text-sm font-black text-white tracking-wide mb-1">
                    {dataItem.name}
                </p>
                
                <div className="flex flex-col gap-1 mt-1.5">
                    {isPieChart ? (
                        <>                            
                            <div className="flex items-center gap-2 pl-4">
                                <p className="text-xs font-bold text-emerald-400">
                                    <span className="text-slate-400 font-medium">Share:</span> {dataItem.payload.percentage}%
                                </p>
                            </div>
                        </>
                    ) : (
                        
                        <div className="flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                            <p className="text-xs font-bold text-slate-200">
                                <span className="text-slate-400 font-medium">Stock Left:</span> {dataItem.value} units
                            </p>
                        </div>
                    )}
                </div>
            </div>
        );
    }
    return null;
};

export function Analytics(){
    const [analyticsData] = useState<AnalyticsData>(() => fetchDashboardAnalytics());

    const [isDesktop, setIsDesktop] = useState<boolean>(true);
    
    useEffect(() => {

        const handleResize = () => {
            setIsDesktop(window.innerWidth >= 640);
        };
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    console.log(isDesktop);
    if(!analyticsData){
        return <div className="text-slate-400 text-sm p-8 text-center font-mono">Syncing System metrics...</div>
    }

    
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
            {/* Implementing charts logic */}

            
            <div className="bg-slate-900/40 p-5 rounded-xl border border-slate-900 space-y-4">
                <div>
                    <h3 className="text-sm font-semibold text-slate-200 tracking-wide">Risk Assessment</h3>
                    <p className="text-xs text-slate-400">Top 10 items with the lowest stock values.</p>
                </div>
                <div className="h-[320px] w-full">
                    <ResponsiveContainer width="100%" height="100%" minHeight={320}>
                        <BarChart data={analyticsData.restockPriority} margin={{ top: 10, right: 10, left: -20, bottom: 25}}>
                            <XAxis 
                                dataKey="name"
                                stroke="#cdb5e1"
                                fontSize={9}
                                tickLine={false}
                                angle={-20}
                                textAnchor="end"
                                interval={0}
                            />
                            <YAxis 
                                stroke="#cdb5e1" fontSize={10} tickLine={false}
                            />
                            <Tooltip 
                                content={<CustomTooltip />}
                                cursor={false}
                                wrapperStyle={{
                                    filter: 'drop-shadow(0px 0px 20px rgba(255, 255, 255, 0.35))',
                                    outline: 'none'
                                }}
                            />
                            <Bar dataKey="stock" fill="#279ce0" radius={[4, 4, 0, 0]} name="Stock Left"/>
                        </BarChart>

                    </ResponsiveContainer>
                </div>
            </div>

            {/* pie chart logic */}
            <div className="bg-slate-900/40 p-5 rounded-xl border border-slate-900 space-y-4">
                <div>
                    <h3 className="text-sm font-semibold text-slate-200 tracking-wide">Portfolio Distribution</h3>
                    <p className="text-xs text-slate-400">Total financial inventory asset valuation split across category allocations.</p>
                </div>
                
                <div className="min-h-[300px] sm:h-[300px] w-full flex flex-col sm:flex-row items-center justify-between gap-6 sm:gap-2">
                    
                    {/* Left-aligned Pie Chart Block */}
                    <div className="w-full sm:w-[55%] h-[240px] sm:h-full flex items-center justify-center sm:justify-start">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                                <Pie
                                    data={analyticsData.portfolioDistribution}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={65}  
                                    outerRadius={90}
                                    paddingAngle={4}   
                                    dataKey="value"
                                >
                                    {analyticsData.portfolioDistribution.map((entry: PortfolioItem, index: number) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip 
                                    content={<DashboardTooltip isPieChart={true} />}
                                    wrapperStyle={{ filter: 'drop-shadow(0px 0px 20px rgba(255, 255, 255, 0.15))', outline: 'none' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Right-aligned Vertical Legend Panel */}
                    <div className="w-[45%] flex flex-col gap-3.5 pl-4 border-l border-slate-800/80 justify-center h-[85%]">
                        {analyticsData.portfolioDistribution.map((entry: PortfolioItem, index: number) => {
                            const color = COLORS[index % COLORS.length];
                            return (
                                <div key={entry.name} className="flex items-center justify-between gap-3 group">
                                    <div className="flex items-center gap-2.5 min-w-0">
                                        {/* Color Circle indicator */}
                                        <span 
                                            className="h-2.5 w-2.5 rounded-full shrink-0 transition-transform group-hover:scale-110 duration-150" 
                                            style={{ backgroundColor: color }}
                                        />
                                        {/* Category Name Label */}
                                        <span className="text-xs font-bold text-slate-200 truncate tracking-wide">
                                            {entry.name}
                                        </span>
                                    </div>
                                    {/* Monospace share tag */}
                                    <span className="text-[11px] font-extrabold text-slate-400 font-mono bg-slate-950 px-2 py-0.5 rounded border border-slate-800/60 mr-1 shrink-0">
                                        {entry.percentage}%
                                    </span>
                                </div>
                            );
                        })}
                    </div>

                </div>
            </div>
        </div>
    )
}

