"use client";
import React from "react";
import { ShoppingCart, User, MapPin, Search } from "lucide-react";

export default function ReNav() {
  return (
    <nav className="flex items-center justify-between px-8 md:px-22 py-6 bg-white sticky top-0 z-50 shadow-sm">
      <div className="flex items-center gap-12">
        <div className="text-2xl font-black text-red-500 tracking-tighter">
          NOMNOM
        </div>
        <div className="hidden md:flex items-center gap-6 text-sm font-bold text-zinc-800">
          <a href="#" className="text-red-500">
            НҮҮР
          </a>
          <a href="#" className="hover:text-red-500 transition-colors">
            ХООЛНЫ ЦЭС
          </a>
          <a href="#" className="hover:text-red-500 transition-colors">
            ХҮРГЭЛТ
          </a>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden lg:flex items-center bg-zinc-100 px-4 py-2 rounded-full gap-2 border border-zinc-200 focus-within:border-red-500 transition-all">
          <Search size={18} className="text-zinc-400" />
          <input
            type="text"
            placeholder="Хоол хайх..."
            className="bg-transparent border-none outline-none text-sm w-40"
          />
        </div>
        <div className="flex items-center gap-2 text-zinc-600 hover:text-red-500 cursor-pointer transition-colors">
          <ShoppingCart size={22} />
        </div>
        <div className="flex items-center gap-2 text-zinc-600 hover:text-red-500 cursor-pointer transition-colors">
          <User size={22} />
          <span className="text-sm font-bold hidden sm:inline">Нэвтрэх</span>
        </div>
      </div>
    </nav>
  );
}
