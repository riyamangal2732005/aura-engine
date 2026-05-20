import allDataRaw from '../data/mockInventory.json';

interface InventoryItem{
    id: string;
    name: string;
    category: string;
    stockLevel: number;
    price: number;
}

const allData = allDataRaw as InventoryItem[];

export function fetchDashboardAnalytics(){
    const totalSkus = allData.length;
    let outOfStockCount = 0;
    let lowStockCount = 0;
    const categoryTotals: Record<string, number> = {};

    let absoluteTotalUnits = 0;

    for (let i = 0; i < totalSkus; i++) {
        const item = allData[i];
        
        const stock = typeof item.stockLevel === 'string' ? parseInt(item.stockLevel, 10) : item.stockLevel;

        if (stock === 0) {
            outOfStockCount++;
        }
        if(stock >= 1 && stock <= 20){
            lowStockCount++;
        }
        if (item.category && stock > 0) {
            categoryTotals[item.category] = (categoryTotals[item.category] || 0) + stock;
            absoluteTotalUnits += stock;
        }
    }
    const restockPriority = allData
        .filter(item => item.stockLevel > 0)
        .sort((a, b) => a.stockLevel - b.stockLevel)
        .slice(0, 10) 
        .map(item => ({
            name: item.name, 
            stock: item.stockLevel 
        }));

    const portfolioDistribution = Object.keys(categoryTotals).map(cat => {
        const units = categoryTotals[cat];
        const percentage = absoluteTotalUnits > 0 ? (units / absoluteTotalUnits) * 100 : 0;
        const finalPercent = parseFloat(percentage.toFixed(1));

        return {
            name: cat,
            value: finalPercent,
            percentage: finalPercent
        };
    });

    return {
        summary: {
            totalSkus,
            outOfStock: outOfStockCount,
            lowStock: lowStockCount
        },
        restockPriority,
        portfolioDistribution
    };
}