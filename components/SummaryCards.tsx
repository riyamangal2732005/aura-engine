import allDataRaw from '../data/mockInventory.json';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Package, AlertTriangle, DollarSign, Layers } from 'lucide-react';

interface InventoryItem{
    id: string;
    name: string;
    category: string;
    stockLevel: number;
    price: number;
}

const allData = allDataRaw as InventoryItem[];
export function SummaryCards(){
    const totalItems = allData.length;
    const totalValue = allData.reduce((acc, item) => acc + item.price, 0);
    const lowStock = allData.filter(item => {
        const stock = Number(item.stockLevel);
        return stock >= 1 && stock <= 20;
    }).length;

    const outOfStock = allData.filter(item => Number(item.stockLevel) === 0).length;
    const categories = new Set(allData.map(item => item.category)).size;

    const stats = [
        { title: "Total SKUs", value: totalItems.toLocaleString(), icon: Package, color: "text-blue-400"},
        { title: "Inventory Value", value: `$${totalValue.toLocaleString()}`, icon: DollarSign, color: "text-green-400"},
        { title: "Low Stock Alert", value: lowStock, icon: AlertTriangle, color: "text-red-500"},
        { title: "Out of Stock", value: outOfStock, icon: AlertTriangle, color: "text-red-400"},
        { title: "Categories", value: categories, icon: Layers, color: "text-purple-400" },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {stats.map((stat) => (
                <Card key={stat.title} className="bg-slate-900 border-slate-800 text-white">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-slate-400">{stat.title}</CardTitle>
                        <stat.icon className={`h-4 w-4 ${stat.color}`} />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stat.value}</div>
                    </CardContent>
                </Card>
            ))}
        </div>
    )


}