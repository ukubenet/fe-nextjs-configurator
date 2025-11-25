'use client';

import { useEffect, useState } from 'react';
import AppList from "@/components/apps/AppList";
import { API_ENDPOINTS, getSingleColumn } from "@/config/api";

export default function Home() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const data = await getSingleColumn(API_ENDPOINTS.APP);
        setRows(data);
      } catch (error) {
        console.error('Failed to load apps:', error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
      <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start">
        <div className="flex flex-col gap-4">
          <h1 className="text-2xl font-bold">App List</h1>
          <AppList initialRows={rows} />
        </div>
       </main>
       <footer className="row-start-3 flex gap-6 flex-wrap items-center justify-center">
      
       </footer>
     </div>
  );
}
