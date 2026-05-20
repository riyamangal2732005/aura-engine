import allDataRaw from '../data/mockInventory.json';

interface InventoryItem{
    id: string;
    name: string;
    category: string;
    stockLevel: number;
    price: number;
}
const allData = allDataRaw as InventoryItem[];

export function fetchInventory(
    page: number,
    pageSize: number, 
    search: string,
    category: string,
    maxStock: number,
    minPrice: number,
    maxPrice: number,
    sortByPrice: 'none' | 'asc' | 'desc'
   ){
    // implementing advanced search logic
    let filteredData = allData.filter(item => {
        const matchesSearch = 
        item.name.toLowerCase().includes(search.toLowerCase()) || item.id.toLowerCase().includes(search.toLowerCase()) || (item.category && item.category.toLowerCase().includes(search.toLowerCase()));

        const matchesCategory = category === "all" || item.category === category;
        const matchesStock = item.stockLevel <= maxStock;
        const matchesPrice = item.price >= minPrice && item.price <= maxPrice;

        return matchesSearch && matchesCategory && matchesStock && matchesPrice;
    });
    
    // sorting logic
    if(sortByPrice === 'desc'){
        filteredData = [...filteredData].sort((a, b) => b.price - a.price);
    } else if(sortByPrice === 'asc'){
        filteredData = [...filteredData].sort((a, b) => a.price - b.price);
    }

    const start = (page - 1) * pageSize;
    const end = start + pageSize;

    return { 
        data: filteredData.slice(start, end),
        total: filteredData.length,

        categories: Array.from(new Set(allData.map(item => item.category)))
    };
}
