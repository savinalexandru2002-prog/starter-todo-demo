import React, { useState, useEffect } from "react";
import { Plus, Trash2, CheckCircle2, Circle, ListTodo, Calendar, Trash } from "lucide-react";

interface Task {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
}

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const newTask: Task = { id: Date.now().toString(), text: input, completed: false, createdAt: Date.now() };
    setTasks([newTask, ...tasks]);
    setInput("");
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const filteredTasks = tasks.filter(t => 
    filter === 'active' ? !t.completed : filter === 'completed' ? t.completed : true
  );

  return (
    <div className="min-h-screen bg-slate-950 p-4 md:p-8 flex justify-center text-slate-200">
      <div className="w-full max-w-2xl">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-black text-white mb-2 flex items-center justify-center gap-2">
            <ListTodo className="text-blue-500" size={40} /> TaskFlow
          </h1>
          <p className="text-slate-400">Gestionează-ți productivitatea zilnică cu eficiență.</p>
        </header>

        <form onSubmit={addTask} className="mb-6 flex gap-2">
          <input 
            type="text" 
            value={input} 
            onChange={(e) => setInput(e.target.value)} 
            placeholder="Ce ai de făcut astăzi?"
            className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 outline-none focus:border-blue-500 transition-all"
          />
          <button className="bg-blue-600 hover:bg-blue-700 px-6 rounded-xl font-bold flex items-center gap-2 transition-all">
            <Plus size={20} /> Adaugă
          </button>
        </form>

        <div className="flex gap-2 mb-6 bg-slate-900 p-1 rounded-lg w-fit">
          {(['all', 'active', 'completed'] as const).map((f) => (
            <button 
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1 rounded-md capitalize transition-all ${filter === f ? 'bg-slate-700 text-white' : 'text-slate-500 hover:text-slate-300'}`}>
              {f}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {filteredTasks.length === 0 ? (
            <p className="text-center text-slate-600 py-10">Nicio sarcină găsită.</p>
          ) : (
            filteredTasks.map(task => (
              <div key={task.id} className="bg-slate-900 p-4 rounded-xl flex items-center justify-between border border-slate-800 hover:border-slate-700 transition-all">
                <div className="flex items-center gap-3 cursor-pointer" onClick={() => toggleTask(task.id)}>
                  {task.completed ? <CheckCircle2 className="text-green-500" /> : <Circle className="text-slate-600" />}
                  <span className={task.completed ? "line-through text-slate-500" : ""}>{task.text}</span>
                </div>
                <button onClick={() => deleteTask(task.id)} className="text-red-500 hover:bg-red-500/10 p-2 rounded-lg transition-all">
                  <Trash2 size={18} />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}