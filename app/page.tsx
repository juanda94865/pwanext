'use client';

import { useState } from 'react';

export default function Home() {
  const [resultado, setResultado] = useState('...');
  const [cargando, setCargando] = useState(false);

  const preguntar = () => {
    setCargando(true);
    const opciones = ['Sí ✅', 'No ❌', 'Tal vez '];
    let intentos = 0;
    
    const intervalo = setInterval(() => {
      setResultado(opciones[Math.floor(Math.random() * opciones.length)]);
      intentos++;
      if (intentos > 10) {
        clearInterval(intervalo);
        setResultado(opciones[Math.floor(Math.random() * opciones.length)]);
        setCargando(false);
      }
    }, 100);
  };

  return (
    <div className="flex flex-col items-center justify-center p-6 text-center space-y-8">
      <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
        ¿Sí o No?
      </h1>
      
      <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700 w-full max-w-sm min-h-[100px] flex items-center justify-center">
        <span className="text-3xl font-bold">{resultado}</span>
      </div>

      <button 
        onClick={preguntar} 
        disabled={cargando} 
        className="bg-purple-600 hover:bg-purple-500 text-white font-bold py-3 px-8 rounded-xl transition disabled:opacity-50"
      >
        {cargando ? 'Consultando...' : 'Preguntar al Universo'}
      </button>
    </div>
  );
}