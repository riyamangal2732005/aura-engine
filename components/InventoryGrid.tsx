"use client";

import { useState, useMemo } from 'react';
import { fetchInventory } from '@/lib/api';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Button } from './ui/button';
import { Input } from "./ui/input";
import { useDebounce } from '@/hooks/useDebounce';
import {exportToCSV } from '@/lib/utils';
import { ClientOnly } from './ClientOnly';

export function InventoryGrid(){
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [maxStock, setMaxStock] = useState(150);
    const [minPrice, setMinPrice] = useState(0);
    const [maxPrice, setMaxPrice] = useState(5000);
    const [sortOrder, setSortOrder] = useState<'none' | 'asc' | 'desc'>('none');

    const debouncedSearch = useDebounce(search, 500);
    // const [data, setData] = useState<InventoryItem[]>([]);
    // const [total, setTotal] = useState(0);
    // const [availableCategories, setAvailableCategories] = useState<string[]>([]);
    // Fetching 50 times at a time on one page

        const { data: paginatedData, total: totalCount, categories } = useMemo(() => {
            return fetchInventory(
            page, 
            50, 
            debouncedSearch,
            selectedCategory,
            maxStock,
            minPrice,
            maxPrice,
            sortOrder        
        );
    }, [page, debouncedSearch, selectedCategory, maxStock, minPrice, maxPrice, sortOrder]);

    const data = paginatedData;
    const total = totalCount;
    const availableCategories = categories;

    return (
        <ClientOnly>
            <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4 bg-slate-950 p-4 rounded-lg border border-slate-900">
                    <div>
                        <label className="text-xs text-slate-200 block mb-1.5 tracking-wide">OmniSearch</label>
                        <ClientOnly>
                            <Input 
                                placeholder="Search SKUs..."
                                className="bg-slate-900 border-slate-800 text- white"
                                value={search}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {setSearch(e.target.value); setPage(1); }}
                            />
                        </ClientOnly>
                    </div>

                    <div>
                        <label className="text-xs text-slate-200 block mb-1.5 tracking-wide">Category Filter</label>
                        <select className="w-full h-9 rounded-md border border-slate-800 bg-slate-900 text-sm text-white px-2 focus:outline-none" value={selectedCategory} onChange={(e) => {setSelectedCategory(e.target.value); setPage(1); }}>
                            <option value="all">All Categories</option>
                            {availableCategories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                        </select>
                    </div>

                    <div>
                        <label className="text-xs text-slate-200 block mb-1.5 tracking-wide">Max Stock Level ({maxStock})</label>
                        <input 
                            type="range"
                            min="0"
                            max="150"
                            className="w-full h-9 accent-blue-500 bg-transparent"
                            value={maxStock}
                            onChange={(e) => { setMaxStock(Number(e.target.value)); setPage(1); }}
                        />
                    </div>

                    <div>
                        <label className="text-xs text-slate-200 block mb-1.5 tracking-wide">Min Price ($)</label>
                        <input 
                            type="number"
                            className="bj-slate-900 border-slate-800 text-white"
                            value={minPrice}
                            onChange={(e) => { setMinPrice(Number(e.target.value)); setPage(1); }}
                        />
                    </div>

                    <div>
                        <label className="text-xs text-slate-200 block mb-1.5 tracking-wide">Max Price ($)</label>
                        <input 
                            type="number"
                            className="bg-slate-900 border-slate-800 text-white"
                            value={maxPrice}
                            onChange={(e) => { setMaxPrice(Number(e.target.value)); setPage(1); }}
                        />
                    </div>
                </div>
                

                <div className="rounded-md border border-slate-800 max-h-[500px] overflow-y-auto relative">
                    <Table>
                        <TableHeader className="bg-slate-900 sticky top-0 z-10 shadow-md">
                            <TableRow className="border-slate-800">
                                <TableHead className="text-white font-semibold">ID</TableHead>
                                <TableHead className="text-white font-semibold">Name</TableHead>
                                <TableHead className="text-white font-semibold">Stock</TableHead>
                                <TableHead className="text-white font-semibold cursor-pointer select-none" onClick={() => {
                                    setSortOrder(prev => prev === 'desc' ? 'asc' : 'desc');
                                    setPage(1);
                                }}>Price { sortOrder === 'desc' ? '▼' : sortOrder === 'asc' ? '▲' : '⇅' }</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody className="text-white">
                            {/* making sure we are mapping only 50 rows at a time not all 50,000 */}
                            {data.length > 0 ? (
                                data.map((item) => (
                                    <TableRow key={item.id} className="border-slate-800">
                                        <TableCell className="font-mono text-blue-400">{item.id}</TableCell>
                                        <TableCell>
                                            {item.name}
                                        </TableCell>
                                        <TableCell>
                                            {item.stockLevel}
                                        </TableCell>
                                        <TableCell>
                                            {item.price}
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={5} className="text-center text-slate-500 py-8">
                                        No inventory data matches current filter configuration.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>

                {/* Pagination actions bar */}
                <div className="flex items-center justify-between text-slate-400 text-sm">
                    <span>Showing 50 of <strong>{total.toLocaleString()}</strong> rows filtered</span>
                    <Button 
                        suppressHydrationWarning
                        variant="outline" 
                        onClick={() => {
                            // Fetching all data matching current filters by passing limit: 0 or a very large number
                            const { data: allFilteredData } = fetchInventory(
                                1, 
                                999999, // Fetch all records
                                debouncedSearch,
                                selectedCategory,
                                maxStock,
                                minPrice,
                                maxPrice,
                                sortOrder
                            );
                            exportToCSV(allFilteredData, "inventory_export");
                        }}
                        className="border-slate-800 text-white bg-slate-900/80 font-medium px-4 transition-all duration-300 ease-out hover:scale-105 hover:bg-slate-900 hover:border-white hover:!text-white hover:shadow-[0_0_15px_rgba(255,255,255,0.15)] disabled:opacity-30 disabled:pointer-events-none"
                    >
                        Export All {total} Results
                    </Button>
                    <div className="space-x-2">
                        <Button suppressHydrationWarning variant="outline" disabled={page === 1} onClick={() => setPage(p => p-1)} className="border-slate-800 text-white bg-slate-900/80 font-medium px-4 transition-all duration-300 ease-out hover:scale-105 hover:bg-slate-900 hover:border-white hover:!text-white hover:shadow-[0_0_15px_rgba(255,255,255,0.15)] disabled:opacity-30 disabled:pointer-events-none">Previous</Button>

                        <Button suppressHydrationWarning variant="outline" disabled={page * 50 >= total} onClick={() => setPage(p => p+1)} className="border-slate-800 text-white bg-slate-900/80 font-medium px-4 transition-all duration-300 ease-out hover:scale-105 hover:bg-slate-900 hover:border-white hover:!text-white hover:shadow-[0_0_15px_rgba(255,255,255,0.15)] disabled:opacity-30 disabled:pointer-events-none">Next</Button>
                    </div>
                </div>
            </div>
        </ClientOnly>
    );
}