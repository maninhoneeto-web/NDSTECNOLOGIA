'use client';

import { motion, useScroll, useTransform, Variants } from 'motion/react';
import { 
  Globe, 
  Code2, 
  Smartphone, 
  Zap, 
  ShieldCheck, 
  BarChart3, 
  ArrowRight,
  Monitor,
  Layout,
  Rocket,
  Plus,
  MousePointer2
} from 'lucide-react';
import Image from 'next/image';
import { useRef } from 'react';
import Link from 'next/link';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function HomePage() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] selection:bg-brand-primary selection:text-black">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full border-b border-white/5 bg-black/50 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="relative group flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-primary to-brand-secondary shadow-[0_0_20px_rgba(0,242,255,0.3)]">
              <motion.span 
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="text-2xl"
              >
                🤖
              </motion.span>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-xl font-black tracking-tighter leading-none">
                NDS<span className="text-brand-primary">.</span>
              </span>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">Tecnologia</span>
            </div>
          </motion.div>
          
          <div className="hidden items-center gap-10 md:flex">
            {['Servicos', 'Diferenciais', 'Contato'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="group relative text-sm font-bold uppercase tracking-widest text-white/50 transition-colors hover:text-white"
              >
                {item === 'Servicos' ? 'Serviços' : item}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-brand-primary transition-all group-hover:w-full" />
              </a>
            ))}
            <a 
              href="https://wa.me/5561998308655"
              target="_blank"
              rel="noopener noreferrer"
              className="relative overflow-hidden group rounded-full bg-white px-6 py-2.5 text-xs font-black uppercase tracking-widest text-black"
            >
              <span className="relative z-10 text-[10px]">Orçamento</span>
              <div className="absolute inset-0 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 bg-brand-primary" />
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section ref={targetRef} className="relative flex min-h-screen items-center justify-center overflow-hidden">
        {/* Backdrop */}
        <motion.div style={{ opacity, scale }} className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-[#0a0a0a]/80 to-[#0a0a0a]" />
          <Image 
            src="https://picsum.photos/seed/nds-tech/1920/1080" 
            alt="Hero Banner" 
            fill
            className="object-cover opacity-40 grayscale transition-all duration-1000"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <div className="mx-auto max-w-7xl px-6 pt-20">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="relative z-10 max-w-4xl"
          >
            <motion.div variants={itemVariants} className="mb-6 flex items-center gap-3">
              <span className="h-px w-12 bg-brand-primary" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-primary">Estúdio Digital de Elite</span>
            </motion.div>

            <motion.h1 
              variants={itemVariants}
              className="font-display text-7xl font-black leading-[0.9] tracking-tighter sm:text-8xl lg:text-9xl uppercase"
            >
              Transformamos <br />
              <span className="bg-gradient-to-r from-brand-primary via-white to-brand-primary bg-[length:200%_auto] bg-clip-text text-transparent animate-shimmer">
                Sua Visão
              </span> <br />
              Em Digital.
            </motion.h1>

            <motion.p 
              variants={itemVariants}
              className="mt-10 max-w-xl text-lg text-white/50 leading-relaxed"
            >
              Criamos sites e sistemas que não apenas funcionam, mas inspiram. 
              Tecnologia de ponta e design inovador para sua marca dominar o mercado.
            </motion.p>
            
            <motion.div variants={itemVariants} className="mt-12 flex flex-wrap gap-6">
              <motion.a 
                href="https://wa.me/5561998308655"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                className="group flex items-center gap-4 rounded-full bg-brand-primary px-8 py-5 text-xs font-black uppercase tracking-widest text-black shadow-[0_0_40_rgba(0,242,255,0.2)]"
              >
                Iniciar Projeto
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </motion.a>
              
              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 group-hover:bg-brand-primary transition-colors">
                  <Plus className="text-white group-hover:text-black transition-colors" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-white/50">Ver Portfólio</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 border-y border-white/5 bg-black">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {[
              { label: 'Projetos', val: '150+' },
              { label: 'Performance', val: '100%' },
              { label: 'Suporte', val: '24/7' },
              { label: 'Conversão', val: '+40%' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="font-display text-4xl font-black text-brand-primary">{stat.val}</div>
                <div className="mt-1 text-[10px] font-black uppercase tracking-widest text-white/20">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-20">
            <h2 className="font-display text-5xl font-black uppercase tracking-tighter sm:text-6xl">
              Nossas <span className="text-brand-primary">Soluções</span>
            </h2>
          </div>

          <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: <Globe />, title: 'Sites Institucionais', desc: 'Sua presença digital com autoridade.' },
              { icon: <Smartphone />, title: 'Mobile Apps', desc: 'Experiência perfeita em qualquer tela.' },
              { icon: <Layout />, title: 'Landing Pages', desc: 'Foco total em vendas e conversão.' },
              { icon: <Code2 />, title: 'Sistemas Web', desc: 'Gestão eficiente com tecnologia moderna.' },
              { icon: <Zap />, title: 'Otimização SEO', desc: 'Chegue ao topo dos buscadores.' },
              { icon: <ShieldCheck />, title: 'Segurança', desc: 'Proteção total para seus dados.' },
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white/5 p-10 rounded-3xl border border-white/5 hover:border-brand-primary/30 transition-all"
              >
                <div className="mb-6 text-brand-primary">{item.icon}</div>
                <h3 className="mb-4 text-xl font-black uppercase">{item.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Differentiation */}
      <section id="diferenciais" className="py-32 bg-white/5">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="flex-1">
              <h2 className="font-display text-5xl font-black uppercase tracking-tighter">
                Por que <span className="text-brand-primary">NDS?</span>
              </h2>
              <div className="mt-12 space-y-8">
                {[
                  'Carregamento ultra-rápido (Performance 100%)',
                  'Design exclusivo e focado no usuário',
                  'Código limpo e fácil de escalar',
                  'Suporte dedicado e consultoria estratégica'
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 text-sm font-bold uppercase tracking-wide">
                    <div className="h-2 w-2 rounded-full bg-brand-primary" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1 overflow-hidden rounded-[3rem] border border-white/10 aspect-video relative">
               <Image 
                 src="https://picsum.photos/seed/tech-2/800/600" 
                 alt="Tech background" 
                 fill
                 className="object-cover opacity-50"
                 referrerPolicy="no-referrer"
               />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contato" className="py-40 text-center">
        <div className="mx-auto max-w-4xl px-6">
          <div className="bg-brand-primary p-20 rounded-[4rem] text-black">
            <h2 className="font-display text-6xl font-black uppercase tracking-tighter">
              Vamos construir o seu <br />
              <span className="text-white">Sucesso Digital?</span>
            </h2>
            <p className="mt-8 text-lg font-bold opacity-80 uppercase tracking-widest">
              Consultoria Grátis 24/7
            </p>
            <motion.a 
              href="https://wa.me/5561998308655"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              className="mt-12 inline-block bg-black text-white px-12 py-6 rounded-full text-xs font-black uppercase tracking-[0.2em] shadow-2xl"
            >
              Falar com Especialista
            </motion.a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5 text-center">
         <div className="font-display text-2xl font-black mb-6 uppercase">
           NDS<span className="text-brand-primary">.</span>
         </div>
         <div className="flex flex-col items-center gap-4">
           <Link href="/dashboard" className="text-[10px] font-black uppercase tracking-widest text-brand-primary hover:underline">
             Acessar Área do Cliente
           </Link>
           <div className="text-[10px] font-black tracking-widest text-white/20 uppercase">
             © {new Date().getFullYear()} NDS Tecnologia. All rights reserved.
           </div>
         </div>
      </footer>

      <style jsx global>{`
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .animate-shimmer {
          animation: shimmer 8s infinite linear;
        }
      `}</style>
    </div>
  );
}
