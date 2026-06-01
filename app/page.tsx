"use client";
import React, { useState } from "react";
import ReNav from "./components/ReNav";
import Footer from "./components/Footer";

const FOOD_ITEMS = [
  {
    id: 1,
    name: "Цуйван",
    price: 12000,
    image:
      "https://images.unsplash.com/photo-1606787366850-de6330128bfc?q=80&w=500&auto=format&fit=crop",
    category: "Үндсэн хоол",
  },
  {
    id: 2,
    name: "Хуушуур",
    price: 1500,
    image:
      "https://images.unsplash.com/photo-1589118949245-7d38baf380d6?q=80&w=500&auto=format&fit=crop",
    category: "Үндсэн хоол",
  },
  {
    id: 3,
    name: "Бууз",
    price: 1200,
    image:
      "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?q=80&w=500&auto=format&fit=crop",
    category: "Үндсэн хоол",
  },
];

const CATEGORIES = ["Бүгд", "Салад", "Үндсэн хоол", "Пицца", "Амттан", "Ундаа"];

export default function FoodDeliveryPage() {
  const [cart, setCart] = useState<
    { id: number; name: string; price: number; quantity: number }[]
  >([]);

  const [selectedCategory, setSelectedCategory] = useState("Бүгд");

  const addToCart = (food: (typeof FOOD_ITEMS)[0]) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === food.id);
      if (existing) {
        return prev.map((item) =>
          item.id === food.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...prev, { ...food, quantity: 1 }];
    });
  };

  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const submitOrder = async () => {
    if (cart.length === 0) {
      alert("Сагс хоосон байна!");
      return;
    }
    const response = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: cart,
        total: totalAmount,
        customerInfo: { address: "Ulaanbaatar, Mongolia", phone: "99112233" },
      }),
    });

    if (response.ok) {
      alert("Захиалга амжилттай!");
      setCart([]);
    }
  };

  // Хоол шүүх логик
  const filteredItems =
    selectedCategory === "Бүгд"
      ? FOOD_ITEMS
      : FOOD_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Navigation */}
      <ReNav />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-black text-white py-16 px-8 md:px-22">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="md:w-1/2">
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Хамгийн амттай хоол <br />
                <span className="text-red-500">Свифт хүргэлт</span>
              </h1>
              <p className="text-zinc-400 text-lg mb-8 max-w-md">
                Та дуртай ресторанаасаа хамгийн хурднаар, халуунаар нь захиалан
                идээрэй.
              </p>
              <button className="bg-red-500 text-white px-10 py-4 rounded-full font-bold hover:bg-red-600 transition-all shadow-lg shadow-red-500/20">
                Цэс үзэх
              </button>
            </div>
            <div className="md:w-1/2">
              <div
                className="w-full h-80 bg-zinc-900 rounded-3xl bg-cover bg-center shadow-2xl border border-zinc-800"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop')`,
                }}
              ></div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-12 px-8 md:px-22 max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-zinc-900">Ангилал</h2>
            <button
              onClick={() => setSelectedCategory("Бүгд")}
              className="text-red-500 text-sm font-medium"
            >
              Бүгдийг харах
            </button>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`whitespace-nowrap px-8 py-3 rounded-2xl font-medium transition-all border ${
                  selectedCategory === cat
                    ? "bg-red-500 text-white border-red-500 shadow-md shadow-red-500/20"
                    : "bg-white text-zinc-600 border-zinc-100 hover:border-red-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Food Grid */}
        <section className="py-12 px-8 md:px-22 max-w-7xl mx-auto mb-20">
          <h2 className="text-2xl font-bold text-zinc-900 mb-8">
            Санал болгох хоол
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((food) => (
              <div
                key={food.id}
                className="group bg-white rounded-3xl border border-zinc-100 overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={
                      food.image ||
                      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=500&auto=format&fit=crop"
                    }
                    alt={food.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-zinc-900">
                    4.8 ★
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-zinc-900">
                      {food.name}
                    </h3>
                    <span className="text-red-500 font-bold text-lg">
                      {food.price.toLocaleString()}₮
                    </span>
                  </div>
                  <p className="text-zinc-500 text-sm mb-6">{food.category}</p>
                  <button
                    onClick={() => addToCart(food)}
                    className="w-full bg-zinc-900 text-white py-4 rounded-2xl font-bold hover:bg-black transition-colors"
                  >
                    Сагсанд нэмэх
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Floating Cart Info */}
        {cart.length > 0 && (
          <div className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-black text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-10 z-50 animate-bounce-subtle">
            <div className="flex flex-col">
              <span className="text-xs text-zinc-400">
                Нийт сагс ({cart.length})
              </span>
              <span className="font-bold">{totalAmount.toLocaleString()}₮</span>
            </div>
            <button
              onClick={submitOrder}
              className="bg-red-500 px-6 py-2 rounded-xl font-bold hover:bg-red-600 transition-colors"
            >
              Захиалах
            </button>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
