'use client';

import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from 'recharts';
import { 
  Users, 
  Layout, 
  Settings, 
  LogOut, 
  Bell, 
  Search,
  TrendingUp,
  Activity,
  Globe,
  Database,
  RefreshCw
} from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';

const initialData = [
  { name: 'Jan', clicks: 4000, leads: 2400 },
  { name: 'Fev', clicks: 3000, leads: 1398 },
  { name: 'Mar', clicks: 2000, leads: 9800 },
  { name: 'Abr', clicks: 2780, leads: 3908 },
  { name: 'Mai', clicks: 1890, leads: 4800 },
  { name: 'Jun', clicks: 2390, leads: 3800 },
];

export default function DashboardPage() {
  const [data, setData] = useState(initialData);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());

  // Simulation of "Live" data updates
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
      
      // Randomly update the last data point to simulate live traffic
      setData(prev => {
        const newData = [...prev];
        const lastIndex = newData.length - 1;
        newData[lastIndex] = {
          ...newData[lastIndex],
          leads: newData[lastIndex].leads + (Math.random() > 0.5 ? 5 : -5),
          clicks: newData[lastIndex].clicks + (Math.random() > 0.5 ? 20 : -10),
        };
        return newData;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 800);
  };

  return (
    <div className="flex min-h-screen bg-[#0a0a0a] text-white">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 border-r border-white/5 bg-black p-6 flex flex-col justify-between z-40">
        <div>
          <Link href="/" className="flex items-center gap-3 mb-12 group">
            <div className="h-10 w-10 shrink-0 rounded-xl bg-brand-primary flex items-center justify-center font-bold text-black shadow-[0_0_20px_rgba(0,242,255,0.3)] transition-transform group-hover:rotate-12">🤖</div>
            <div className="flex flex-col">
               <span className="font-display font-black tracking-tighter text-xl leading-none">NDS.</span>
               <span className="text-[8px] font-black uppercase tracking-[0.2em] text-white/40">Portal Interno</span>
            </div>
          </Link>

          <nav className="space-y-1.5">
            {[
              { icon: <Activity size={18} />, label: 'Visão Geral', active: true },
              { icon: <Layout size={18} />, label: 'Projetos Realizados' },
              { icon: <Users size={18} />, label: 'Gestão Clientes' },
              { icon: <Globe size={18} />, label: 'Monitoramento VGL' },
              { icon: <Settings size={18} />, label: 'Configurações' },
            ].map((item, i) => (
              <button 
                key={i} 
                className={`group flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-[10px] font-black uppercase tracking-widest transition-all ${item.active ? 'bg-brand-primary text-black' : 'text-white/30 hover:bg-white/5 hover:text-white'}`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <button className="flex items-center gap-3 px-4 py-3.5 text-[10px] font-black uppercase tracking-widest text-red-500 hover:bg-red-500/10 rounded-xl transition-all">
          <LogOut size={18} />
          Encerrar Sessão
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-10">
        <header className="flex items-center justify-between mb-12">
          <motion.div
             initial={{ opacity: 0, x: -20 }}
             animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-4xl font-black uppercase tracking-tighter leading-none mb-2">Operações Online</h1>
            <div className="flex items-center gap-3 bg-white/5 w-fit px-4 py-1.5 rounded-full border border-white/10">
               <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
               <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Status: LIVE • {currentTime}</span>
            </div>
          </motion.div>

          <div className="flex items-center gap-4">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 transition-colors group-focus-within:text-brand-primary" size={16} />
              <input 
                type="text" 
                placeholder="ID DO PROJETO..." 
                className="bg-white/5 border border-white/5 rounded-2xl py-3 pl-12 pr-6 text-[10px] font-black uppercase tracking-widest focus:outline-none focus:border-brand-primary transition-all w-64 bg-transparent backdrop-blur-md"
              />
            </div>
            
            <motion.button 
              whileTap={{ rotate: 180 }}
              onClick={handleRefresh}
              className="h-12 w-12 flex items-center justify-center rounded-2xl border border-white/10 hover:bg-brand-primary hover:text-black transition-all"
            >
              <RefreshCw size={18} className={isRefreshing ? 'animate-spin' : ''} />
            </motion.button>

            <div className="flex items-center gap-3 pl-4 border-l border-white/10">
               <div className="text-right">
                  <div className="text-[10px] font-black uppercase tracking-widest">Admin NDS</div>
                  <div className="text-[8px] font-black uppercase tracking-widest text-white/40">Super Admin</div>
               </div>
               <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-brand-primary to-brand-secondary p-0.5 shadow-lg">
                 <div className="h-full w-full rounded-2xl bg-black flex items-center justify-center text-xs font-black uppercase">NX</div>
               </div>
            </div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {[
            { icon: <Globe className="text-brand-primary" />, label: 'Sites Ativos', value: '24', detail: '+2 esta semana', color: 'brand-primary' },
            { icon: <TrendingUp className="text-green-400" />, label: 'Inbound Leads', value: '1.284', detail: '+12% crescimento', color: 'green-500' },
            { icon: <Database className="text-brand-secondary" />, label: 'Cloud Space', value: '78%', detail: 'Performance Total', color: 'brand-secondary' },
            { icon: <Activity className="text-yellow-400" />, label: 'Latency Node', value: '12ms', detail: 'Ultra Fast Connect', color: 'yellow-400' },
          ].map((stat, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="relative group bg-white/5 border border-white/5 p-8 rounded-[2.5rem] overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="flex items-center justify-between mb-6">
                <div className="p-4 bg-white/5 rounded-2xl group-hover:bg-brand-primary/20 transition-colors">{stat.icon}</div>
              </div>
              <div className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-2">{stat.label}</div>
              <div className="text-4xl font-black mb-3 group-hover:text-brand-primary transition-colors">{stat.value}</div>
              <div className="text-[10px] font-bold text-white/50 uppercase tracking-widest">{stat.detail}</div>
            </motion.div>
          ))}
        </div>

        {/* Live Charts Container */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2 bg-white/5 border border-white/5 p-10 rounded-[3rem] relative overflow-hidden">
            <h3 className="text-xs font-black uppercase tracking-[0.3em] mb-12 flex items-center gap-3">
              <div className="h-1.5 w-1.5 rounded-full bg-brand-primary animate-ping" />
              Flutuação de Tráfego Tempo Real
            </h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00f2ff" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#00f2ff" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                  <XAxis dataKey="name" stroke="#ffffff10" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis stroke="#ffffff10" fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid rgba(242,242,242,0.1)', borderRadius: '20px', padding: '15px' }}
                    itemStyle={{ color: '#00f2ff', fontWeight: 'bold' }}
                    cursor={{ stroke: '#00f2ff50', strokeWidth: 2 }}
                  />
                  <Area type="monotone" dataKey="leads" stroke="#00f2ff" strokeWidth={3} fillOpacity={1} fill="url(#colorArea)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white/5 border border-white/5 p-10 rounded-[3rem] flex flex-col justify-between">
            <div>
              <h3 className="text-xs font-black uppercase tracking-[0.3em] mb-8">Conversão por Canal</h3>
              <div className="space-y-8">
                {[
                  { label: 'Google Search', val: 85, color: '#00f2ff' },
                  { icon: 'IG', label: 'Instagram Ads', val: 62, color: '#0066ff' },
                  { icon: 'LI', label: 'LinkedIn', val: 45, color: '#facc15' },
                ].map((item, i) => (
                  <div key={i} className="group cursor-default">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-[10px] font-black uppercase tracking-widest text-white/50">{item.label}</span>
                      <span className="text-[10px] font-black text-brand-primary">{item.val}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.val}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: i * 0.2 }}
                        className="h-full bg-brand-primary" 
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="mt-12 p-6 rounded-3xl bg-brand-primary/5 border border-brand-primary/10">
               <div className="text-[10px] font-black uppercase tracking-widest text-brand-primary mb-2">Meta Mensal</div>
               <div className="flex items-end gap-3 font-display">
                  <span className="text-4xl font-black leading-none">R$ 12k</span>
                  <span className="text-[10px] font-black text-white/30 uppercase mb-1">/ 20k</span>
               </div>
            </div>
          </div>
        </div>

        {/* Project Pipeline */}
        <div className="bg-white/5 border border-white/5 rounded-[3rem] overflow-hidden">
          <div className="p-10 border-b border-white/5 flex items-center justify-between">
            <h3 className="text-xs font-black uppercase tracking-[0.3em]">Pipeline de Produção</h3>
            <button className="text-[10px] font-black uppercase tracking-widest px-6 py-2 border border-white/10 rounded-full hover:bg-white/5 transition-all">Relatório Completo</button>
          </div>
          <div className="p-4 overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[10px] uppercase font-black tracking-[0.2em] text-white/20">
                  <th className="p-6">Projeto / ID</th>
                  <th className="p-6">Prioridade</th>
                  <th className="p-6">Status da Build</th>
                  <th className="p-6">Entrega Est.</th>
                  <th className="p-6">Equipe</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {[
                  { id: 'NDS-042', name: 'Ecommerce Deluxe', prio: 'Alta', status: 'Criptografia', date: '22 ABR', team: 'Backend-01' },
                  { id: 'NDS-109', name: 'App Fitness 2.0', prio: 'Média', status: 'UI Review', date: '05 MAI', team: 'Design-UX' },
                  { id: 'NDS-088', name: 'Portal Jurídico', prio: 'Alta', status: 'Deploying', date: 'IMEDIATO', team: 'Fullstack' },
                ].map((row, i) => (
                  <tr key={i} className="text-[11px] font-black uppercase tracking-tight hover:bg-white/5 transition-all group">
                    <td className="p-6">
                      <div className="flex flex-col">
                        <span>{row.name}</span>
                        <span className="text-[9px] text-white/20">ID: {row.id}</span>
                      </div>
                    </td>
                    <td className="p-6">
                       <span className={`flex items-center gap-2 ${row.prio === 'Alta' ? 'text-red-500' : 'text-yellow-500'}`}>
                          <div className={`h-1 w-1 rounded-full ${row.prio === 'Alta' ? 'bg-red-500' : 'bg-yellow-500'}`} />
                          {row.prio}
                       </span>
                    </td>
                    <td className="p-6">
                      <div className="flex items-center gap-3">
                        <div className="h-1 w-12 bg-white/5 rounded-full overflow-hidden">
                           <motion.div 
                              animate={{ x: [-48, 48] }} 
                              transition={{ duration: 2, repeat: Infinity }}
                              className="h-full w-4 bg-brand-primary" 
                           />
                        </div>
                        <span className="text-white/40">{row.status}</span>
                      </div>
                    </td>
                    <td className="p-6 text-brand-primary">{row.date}</td>
                    <td className="p-6">
                       <div className="h-8 w-8 rounded-lg bg-white/5 flex items-center justify-center border border-white/5 text-[9px]">
                          {row.team.split('-')[0][0]}
                       </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
