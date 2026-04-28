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

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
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
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, -100]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] selection:bg-brand-primary selection:text-black">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full border-b border-white/5 bg-black/50 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-3"
          >
            <div className="relative group flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-primary to-brand-secondary shadow-[0_0_20px_rgba(0,242,255,0.3)]">
              <motion.span 
                animate={{ 
                  y: [0, -4, 0],
                  rotate: [0, -5, 5, 0]
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity,
                  ease: "easeInOut" 
                }}
                className="text-2xl"
              >
                🤖
              </motion.span>
              <div className="absolute -inset-1 rounded-2xl bg-brand-primary/20 blur-sm opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-xl font-black tracking-tighter leading-none">
                NDS<span className="text-brand-primary">.</span>
              </span>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">Tecnologia</span>
            </div>
          </motion.div>
          
          <div className="hidden items-center gap-10 md:flex">
            {['Serviços', 'Diferenciais', 'Contato'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="group relative text-sm font-bold uppercase tracking-widest text-white/50 transition-colors hover:text-white"
              >
                {item}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-brand-primary transition-all group-hover:w-full" />
              </a>
            ))}
            <button className="relative overflow-hidden group rounded-full bg-white px-6 py-2.5 text-xs font-black uppercase tracking-widest text-black">
              <span className="relative z-10">Orçamento</span>
              <div className="absolute inset-0 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 bg-brand-primary" />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section - The "Propaganda Banner" */}
      <section ref={targetRef} className="relative flex min-h-screen items-center justify-center overflow-hidden">
        {/* Cinematic Backdrop */}
        <motion.div style={{ opacity, scale, y }} className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-[#0a0a0a]/80 to-[#0a0a0a]" />
          <Image 
            src="https://images.unsplash.com/photo-1542744094-3a31f272c490?q=80&w=2070&auto=format&fit=crop" 
            alt="Web agency workplace" 
            fill
            priority
            className="object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-1000"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        {/* Floating Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div 
            animate={{ y: [0, 50, 0], opacity: [0.1, 0.3, 0.1] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute -left-20 top-1/4 h-96 w-96 rounded-full bg-brand-primary blur-[160px]" 
          />
          <motion.div 
            animate={{ y: [0, -50, 0], opacity: [0.1, 0.3, 0.1] }}
            transition={{ duration: 10, repeat: Infinity, delay: 1 }}
            className="absolute -right-20 bottom-1/4 h-96 w-96 rounded-full bg-brand-secondary blur-[160px]" 
          />
        </div>
        
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="relative z-10 max-w-4xl"
          >
            <motion.div variants={itemVariants} className="mb-6 flex items-center gap-3">
              <span className="h-px w-12 bg-brand-primary" />
              <span className="text-xs font-black uppercase tracking-[0.3em] text-brand-primary">Estúdio Digital Premium</span>
            </motion.div>

            <motion.h1 
              variants={itemVariants}
              className="font-display text-6xl font-black leading-[0.9] tracking-tighter sm:text-8xl lg:text-9xl"
            >
              CRIAMOS <br />
              <span className="bg-gradient-to-r from-brand-primary via-white to-brand-primary bg-[length:200%_auto] bg-clip-text text-transparent animate-shimmer">
                EXPERIENCIAS
              </span> <br />
              DIGITAIS.
            </motion.h1>

            <motion.p 
              variants={itemVariants}
              className="mt-10 max-w-xl text-lg text-white/50 leading-relaxed"
            >
              Sua visão merece um site que não apenas existe, mas domina. 
              Combinamos design de vanguarda com engenharia de ponta para 
              colocar sua marca no topo.
            </motion.p>
            
            <motion.div variants={itemVariants} className="mt-12 flex flex-wrap gap-6">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group flex items-center gap-4 rounded-full bg-brand-primary px-8 py-5 text-sm font-black uppercase tracking-widest text-black"
              >
                Começar agora
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-2" />
              </motion.button>
              
              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 transition-colors group-hover:bg-white/5">
                  <Plus className="text-white group-hover:rotate-90 transition-transform" />
                </div>
                <span className="text-sm font-bold uppercase tracking-widest text-white/70">Conheça nosso trabalho</span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/20">Scroll</span>
          <div className="h-12 w-[1px] bg-gradient-to-b from-white/20 to-transparent" />
        </motion.div>
      </section>

      {/* Stats Section / Proof */}
      <section className="py-20 border-y border-white/5 bg-black">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {[
              { label: 'Projetos Entregues', val: '150+' },
              { label: 'Taxa de Conversão', val: '+45%' },
              { label: 'Performance Score', val: '98/100' },
              { label: 'Suporte Ativo', val: '24/7' },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="font-display text-3xl font-black text-brand-primary md:text-4xl">{stat.val}</div>
                <div className="mt-1 text-[10px] font-bold uppercase tracking-widest text-white/30">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="serviços" className="py-32 relative">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6"
          >
            <div>
              <span className="text-xs font-black uppercase tracking-[0.3em] text-brand-secondary">Specialists</span>
              <h2 className="mt-4 font-display text-4xl font-black sm:text-6xl uppercase tracking-tighter">
                NOSSAS <span className="text-brand-primary">SOLUÇÕES</span>
              </h2>
            </div>
            <p className="max-w-xs text-sm text-white/40 leading-relaxed">
              Otimizamos cada pixel e cada linha de código para garantir que sua marca se destaque em um oceano digital.
            </p>
          </motion.div>

          <div className="grid gap-px bg-white/5 overflow-hidden rounded-3xl border border-white/5">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {[
                { 
                  icon: <Globe className="w-8 h-8" />, 
                  title: 'Sites Institucionais', 
                  desc: 'Sites que respiram sua marca e atraem os parceiros certos.' 
                },
                { 
                  icon: <Smartphone className="w-8 h-8" />, 
                  title: 'Mobile First', 
                  desc: 'Experiências perfeitas em qualquer dispositivo ou tela.' 
                },
                { 
                  icon: <Layout className="w-8 h-8" />, 
                  title: 'High-Convert LP', 
                  desc: 'Páginas de vendas brutais focadas em ROI imediato.' 
                },
                { 
                  icon: <Code2 className="w-8 h-8" />, 
                  title: 'Full-Stack Dev', 
                  desc: 'Sistemas complexos simplificados em interfaces intuitivas.' 
                },
                { 
                  icon: <Zap className="w-8 h-8" />, 
                  title: 'Ultra Performance', 
                  desc: 'Velocidade de carregamento que os buscadores amam.' 
                },
                { 
                  icon: <MousePointer2 className="w-8 h-8" />, 
                  title: 'UX/UI Strategy', 
                  desc: 'Design pensado no comportamento real do seu usuário.' 
                },
              ].map((service, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ backgroundColor: "rgba(0, 242, 255, 0.03)" }}
                  className="group relative bg-[#0a0a0a] p-12 transition-all"
                >
                  <div className="mb-8 p-3 rounded-2xl bg-white/5 w-fit group-hover:bg-brand-primary group-hover:text-black transition-all">
                    {service.icon}
                  </div>
                  <h3 className="mb-4 text-xl font-black uppercase tracking-tight">{service.title}</h3>
                  <p className="text-white/40 text-sm leading-relaxed">{service.desc}</p>
                  
                  <motion.div 
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    className="absolute bottom-0 left-0 h-1 w-full bg-brand-primary origin-left"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Difference / Interactive Grid */}
      <section id="diferenciais" className="py-32 bg-white/5">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="flex-1">
              <h2 className="font-display text-4xl font-black leading-[1.1] sm:text-6xl uppercase tracking-tighter">
                A DIFERENÇA <br />
                <span className="text-brand-primary">TÉCNICA</span> DA NDS
              </h2>
              
              <div className="mt-16 space-y-12">
                {[
                  { title: "Arquitetura Scalável", desc: "Seu site cresce junto com seu negócio, sem gargalos técnicos." },
                  { title: "Segurança Nível Militar", desc: "Proteção total contra ataques e LGPD compliant desde o dia 1." },
                  { title: "SEO Semântico", desc: "Não apenas plugins. Código estruturado para ser indexado no topo." }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.2 }}
                    className="group"
                  >
                    <div className="flex items-center gap-4 mb-2">
                       <span className="text-[10px] font-black text-brand-primary">0{i+1}</span>
                       <h4 className="text-lg font-black uppercase tracking-widest">{item.title}</h4>
                    </div>
                    <p className="text-white/40 text-sm">{item.desc}</p>
                    <div className="mt-6 h-px w-full bg-white/10 group-hover:bg-brand-primary/30 transition-colors" />
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="flex-1 relative aspect-square w-full">
              <motion.div 
                animate={{ rotate: [0, 5, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative h-full w-full rounded-[4rem] border border-white/10 bg-black overflow-hidden shadow-[0_0_100px_rgba(0,242,255,0.1)]"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/20 via-transparent to-brand-secondary/20" />
                <Image 
                  src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop" 
                  alt="Cybersecurity" 
                  fill
                  className="object-cover opacity-50 mix-blend-overlay scale-110"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating UI Components */}
                <motion.div 
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute top-12 left-12 p-6 rounded-3xl bg-black/80 backdrop-blur-md border border-white/10 max-w-[200px]"
                >
                   <div className="h-1 w-12 bg-brand-primary rounded-full mb-4" />
                   <div className="text-[10px] font-black uppercase tracking-widest text-white/50">Load Speed</div>
                   <div className="mt-1 text-2xl font-black">0.8s</div>
                </motion.div>

                <motion.div 
                   animate={{ y: [0, 20, 0] }}
                   transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
                   className="absolute bottom-12 right-12 p-6 rounded-3xl bg-brand-primary text-black max-w-[200px]"
                >
                   <Rocket className="mb-4" />
                   <div className="text-[10px] font-black uppercase tracking-widest">Growth Factor</div>
                   <div className="mt-1 text-2xl font-extrabold">+300%</div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section id="contato" className="py-40">
        <div className="mx-auto max-w-7xl px-6">
          <div className="relative overflow-hidden rounded-[4rem] bg-brand-primary px-12 py-24 text-center text-black">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -right-40 -top-40 h-[40rem] w-[40rem] border-[40px] border-black/5 rounded-full" 
            />
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="relative z-10"
            >
              <h2 className="mx-auto max-w-3xl font-display text-5xl font-black uppercase leading-[0.9] tracking-tighter sm:text-7xl lg:text-8xl">
                O FUTURO DA SUA MARCA COMEÇA <span className="text-white">HOJE.</span>
              </h2>
              <p className="mx-auto mt-10 max-w-xl text-lg font-bold opacity-80 leading-relaxed uppercase tracking-wide">
                Não aceite o comum. Escolha a NDS Tecnologia para construir sua autoridade digital.
              </p>
              
              <motion.button 
                whileHover={{ scale: 1.1, rotate: -2 }}
                whileTap={{ scale: 0.9 }}
                className="mt-16 flex items-center mx-auto gap-4 rounded-full bg-black px-12 py-6 text-sm font-black uppercase tracking-[0.2em] text-white transition-all shadow-2xl"
              >
                Agendar Consultoria
                <ArrowRight className="h-5 w-5" />
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-20 border-t border-white/5">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col md:flex-row justify-between gap-16">
            <div className="max-w-sm">
              <div className="flex items-center gap-2 mb-8">
                <Code2 className="text-brand-primary" />
                <span className="font-display text-2xl font-black uppercase tracking-tighter">
                  NDS<span className="text-brand-primary">.</span>
                </span>
              </div>
              <p className="text-white/30 text-sm leading-relaxed mb-8">
                Transformando o cenário digital brasileiro com tecnologia de ponta e design inovador. Seu parceiro para o sucesso online.
              </p>
              <div className="flex gap-4">
                {['TW', 'IN', 'BE', 'FB'].map(s => (
                  <div key={s} className="h-10 w-10 flex items-center justify-center rounded-full border border-white/10 text-[10px] font-black hover:bg-brand-primary hover:text-black cursor-pointer transition-all">
                    {s}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-12 flex-1 md:justify-items-end">
              <div>
                <h5 className="text-[10px] font-black uppercase tracking-widest text-brand-primary mb-6">Agência</h5>
                <ul className="space-y-4 text-sm text-white/50 font-medium">
                  <li><a href="#" className="hover:text-white transition-colors">Cases</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Sobre Nós</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                </ul>
              </div>
              <div>
                <h5 className="text-[10px] font-black uppercase tracking-widest text-brand-primary mb-6">Expertise</h5>
                <ul className="space-y-4 text-sm text-white/50 font-medium">
                  <li><a href="#" className="hover:text-white transition-colors">Sites</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Lançamentos</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">SaaS</a></li>
                </ul>
              </div>
              <div>
                <h5 className="text-[10px] font-black uppercase tracking-widest text-brand-primary mb-6">Contato</h5>
                <ul className="space-y-4 text-sm text-white/50 font-medium">
                  <li><a href="#" className="hover:text-white transition-colors">WhatsApp</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">E-mail</a></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between gap-6 text-[10px] font-black uppercase tracking-widest text-white/10">
            <div>© {new Date().getFullYear()} NDS TECNOLOGIA. ALL RIGHTS RESERVED.</div>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Global CSS for Animations */}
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
