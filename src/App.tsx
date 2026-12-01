import React, { useState } from "react";
export default function App() {
  const [count, setCount] = useState(0);
  return <div className="min-h-screen bg-slate-950 text-white p-8 flex flex-col items-center justify-center gap-4"><h1 className="text-2xl font-bold">starter-todo-demo</h1><p className="text-slate-400">Proiect nou generat din WhatsAI Studio</p><button onClick={() => setCount(c => c + 1)} className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg font-semibold">Clickuri: {count}</button></div>;
}