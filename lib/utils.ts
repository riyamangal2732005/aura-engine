import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export interface InventoryItem{
  id: string,
  name?: string;
  productName?: string;
  category: string;
  price: number;
  stockLevel?: number;
  stock?: number;
}
export const exportToCSV = (data: InventoryItem[], filename = "inventory_report") => {
  if (!data || data.length === 0) {
    console.warn("Export triggered but inventory dataset is empty.");
    return;
  }

  const headers = ["Product Name", "Category", "Price", "Stock Level", "Total Asset Value"];

  const csvRows = [
    headers.join(","),
    ...data.map(item => {
      const name = item.name || item.productName || "Unnamed SKU";
      const category = item.category || "Uncategorized";
      const price = item.price || 0;
      const stock = item.stockLevel !== undefined ? item.stockLevel : (item.stock || 0);
      const totalValue = (price * stock).toFixed(2);

      return [
        `"${name.replace(/"/g, '""')}"`,     
        `"${category.replace(/"/g, '""')}"`, 
        price,
        stock,
        totalValue
      ].join(",");
    })
  ];

  const csvString = csvRows.join("\n");
  const blob = new Blob([csvString], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const dateStamp = new Date().toISOString().split("T")[0];
  
  link.setAttribute("href", url);
  link.setAttribute("download", `${filename}_${dateStamp}.csv`);
  link.style.visibility = "hidden";
  
  document.body.appendChild(link);
  link.click();
  
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};