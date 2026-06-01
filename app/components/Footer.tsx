import React from "react";

export default function Footer() {
  return (
    <footer className="bg-zinc-900 text-white py-16 px-8 md:px-22">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <div className="text-2xl font-black text-red-500 tracking-tighter mb-6">
            NOMNOM
          </div>
          <p className="text-zinc-400 max-w-xs text-sm leading-relaxed">
            Бид таны дуртай хоолыг хамгийн хурднаар, халуунаар нь таны гарт
            хүргэж өгнө.
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-6">Холбоос</h4>
          <ul className="text-zinc-400 text-sm space-y-4">
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Бидний тухай
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Үйлчилгээний нөхцөл
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Нууцлалын бодлого
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
