'use client';

import { motion } from 'motion/react';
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
  Database
} from 'lucide-react';
import Link from 'next/link';

const data = [
  { name: 'Jan', clicks: 4000, leads: 2400 },
  { name: 'Fev', clicks: 3000, leads: 1398 },
  { name: 'Mar', clicks: 2000, leads: 9800 },
  { name: 'Abr', clicks: 2780, leads: 3908 },
  { name: 'Mai', clicks: 1890, leads: 4800 },
  { name: 'Jun', clicks: 2390, leads: 3800 },
];

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-[#0a0a0a] text-white">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 bg-black p-6 flex flex-col justify-between">
        <div>
          <Link href="/" className="flex items-center gap-2 mb-12">
            <div className="h-8 w-8 rounded bg-brand-primary flex items-center justify-center font-bold text-black">🤖</div>
            <span className="font-display font-black tracking-tighter">NDS.</span>
          </Link>

          <nav className="space-y-2">
            {[
              { icon: <Activity size={18} />, label: 'Visão Geral', active: true },
              { icon: <Layout size={18} />, label: 'Projetos' },
              { icon: <Users size={18} />, label: 'Clientes' },
              { icon: <Settings size={18} />, label: 'Configurações' },
            ].map((item, i) => (
              <button 
                key={i} 
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold transition-colors ${item.active ? 'bg-brand-primary text-black' : 'text-white/40 hover:bg-white/5 hover:text-white'}`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <button className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-red-500 hover:bg-red-500/10 rounded-xl transition-colors">
          <LogOut size={18} />
          Sair
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-10">
        <header className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-3xl font-black uppercase tracking-tighter">Painel de Performance</h1>
            <p className="text-white/40 text-sm mt-1">Bem-vindo de volta ao centro de operações NDS.</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" size={16} />
              <input 
                type="text" 
                placeholder="Pesquisar..." 
                className="bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-brand-primary transition-colors"
              />
            </div>
            <button className="h-10 w-10 flex items-center justify-center rounded-full border border-white/10 hover:bg-white/5 transition-colors">
              <Bell size={18} />
            </button>
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-brand-primary to-brand-secondary p-0.5">
              <div className="h-full w-full rounded-full bg-black flex items-center justify-center text-[10px] font-black uppercase">NDS</div>
            </div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {[
            { icon: <Globe className="text-brand-primary" />, label: 'Sites Ativos', value: '24', trend: '+2 este mês' },
            { icon: <TrendingUp className="text-green-400" />, label: 'Leads Gerados', value: '1.284', trend: '+15.2%' },
            { icon: <Database className="text-brand-secondary" />, label: 'Storage', value: '45GB', trend: '75% capacidade' },
            { icon: <Activity className="text-yellow-400" />, label: 'Uptime', value: '99.9%', trend: 'Estável' },
          ].map((stat, i) => (
            <div key={i} className="bg-white/5 border border-white/5 p-6 rounded-3xl">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-white/5 rounded-2xl">{stat.icon}</div>
              </div>
              <div className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-1">{stat.label}</div>
              <div className="text-3xl font-black mb-2">{stat.value}</div>
              <div className="text-[10px] font-bold text-white/40">{stat.trend}</div>
            </div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          <div className="bg-white/5 border border-white/5 p-8 rounded-[2.5rem]">
            <h3 className="text-sm font-black uppercase tracking-widest mb-8">Performance Semanal</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00f2ff" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#00f2ff" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" />
                  <XAxis dataKey="name" stroke="#ffffff20" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#ffffff20" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#000', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                    itemStyle={{ color: '#00f2ff' }}
                  />
                  <Area type="monotone" dataKey="leads" stroke="#00f2ff" fillOpacity={1} fill="url(#colorLeads)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white/5 border border-white/5 p-8 rounded-[3rem]">
            <h3 className="text-sm font-black uppercase tracking-widest mb-8">Cliques vs Conversão</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" />
                  <XAxis dataKey="name" stroke="#ffffff20" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#ffffff20" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#000', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                  />
                  <Bar dataKey="clicks" fill="rgba(255,255,255,0.1)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="leads" fill="#0066ff" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Recent Projects Table */}
        <div className="bg-white/5 border border-white/5 rounded-[2.5rem] overflow-hidden">
          <div className="p-8 border-b border-white/5 flex items-center justify-between">
            <h3 className="text-sm font-black uppercase tracking-widest">Projetos Recentes</h3>
            <button className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-primary">Ver todos</button>
          </div>
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] uppercase font-black tracking-widest text-white/20">
                <th className="p-8">Nome do Projeto</th>
                <th className="p-8">Status</th>
                <th className="p-8">Stack</th>
                <th className="p-8">Previsão</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {[
                { name: 'E-commerce Deluxe', status: 'Em Produção', stack: 'Next.js + Stripe', date: '15 Mai' },
                { name: 'Portal Jurídico', status: 'Concluído', stack: 'WordPress Headless', date: 'Pronto' },
                { name: 'App Fitness', status: 'Design', stack: 'React Mobile', date: '02 Jun' },
              ].map((row, i) => (
                <tr key={i} className="text-sm font-bold hover:bg-white/5 transition-colors group">
                  <td className="p-8">{row.name}</td>
                  <td className="p-8">
                    <span className={`px-3 py-1 rounded-full text-[10px] uppercase ${row.status === 'Concluído' ? 'bg-green-500/10 text-green-500' : 'bg-yellow-500/10 text-yellow-500'}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="p-8 text-white/40">{row.stack}</td>
                  <td className="p-8 text-brand-primary">{row.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
