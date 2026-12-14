import { useState } from 'react';

export default function App() {
  const [count, setCount] = useState<number>(0);

  return (
    <main className='min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6'>
      <div className='max-w-sm w-full rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl space-y-4 text-center'>
        <span className='inline-block rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400'>
          React + TypeScript + Tailwind
        </span>
        <h1 className='text-2xl font-bold tracking-tight'>Todo listo</h1>
        <p className='text-sm text-slate-400'>
          Si ves estilos oscuros y el contador sube, todo está funcionando.
        </p>
        <button
          type='button'
          onClick={() => setCount((prev) => prev + 1)}
          className='w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 active:scale-[0.99] transition cursor-pointer'
        >
          Contador: {count}
        </button>
      </div>
    </main>
  );
}
