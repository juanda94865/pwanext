'use client';

import { useState } from 'react';

export default function PersonalidadPage() {
  const [modo, setModo] = useState<'optimista' | 'estricto' | 'caotico'>('optimista');
  const [res, setRes] = useState('...');

  const modos = {
    optimista: { label: '😊 Optimista', color: 'bg-green-500', opts: ['¡Sí!', '¡Claro!', 'Definitivamente 🔥'] },
    estricto: { label: '🧐 Estricto', color: 'bg-red-500', opts: ['No.', 'Mejor no.', 'Imposible 🛑'] },
    caotico: { label: ' Caótico', color: 'bg-yellow-500', opts: ['Sí', 'No', 'Quizás', '42 🎲'] }
  };

  const preguntar = () => {
    const opciones = modos[modo].opts;
    setRes(opciones[Math.floor(Math.random() * opciones.length)]);
  };

  return (
    <div className="flex flex-col items-center justify-center p-6 text-center space-y-6">
      <h1 className="text-3xl font-bold">Modos de Personalidad</h1>
      
      <div className="flex gap-2">
        {(Object.keys(modos) as Array<keyof typeof modos>).map((m) => (
          <button 
            key={m} 
            onClick={() => setModo(m)} 
            className={`px-4 py-2 rounded-lg text-sm font-bold transition ${
              modo === m ? `${modos[m].color} text-white` : 'bg-slate-700 text-slate-300'
            }`}
          >
            {modos[m].label}
          </button>
        ))}
      </div>

      <div className="bg-slate-800 p-8 rounded-2xl w-full max-w-sm border border-slate-700 min-h-[100px] flex items-center justify-center">
        <span className="text-3xl font-bold">{res}</span>
      </div>

      <button 
        onClick={preguntar} 
        className="bg-purple-600 hover:bg-purple-500 text-white font-bold py-3 px-8 rounded-xl transition"
      >
        Preguntar
      </button>
    </div>
  );
}