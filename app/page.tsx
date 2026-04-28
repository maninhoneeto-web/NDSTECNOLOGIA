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
  MousePointer2,
  CheckCircle2
} from 'lucide-react';
import Image from 'next/image';
import { useRef, useState, useEffect } from 'react';
import Link from 'next/link';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const itemVariants: Variants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

const Typewriter = ({ text }: { text: string }) => {
  const [displayText, setDisplayText] = useState('');
  
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayText(text.slice(0, i));
      i++;
      if (i > text.length) clearInterval(interval);
    }, 100);
    return () => clearInterval(interval);
  }, [text]);

  return <span>{displayText}</span>;
};

export default function HomePage() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"],
  });

  const bannerY = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const bannerScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const bannerOpacity = useTransform(scrollYProgress, [0, 0.8], [0.5, 0]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] selection:bg-brand-primary selection:text-black">
      {/* TOP PROMO BANNER (Propaganda Direta) */}
      <div className="relative z-[60] bg-brand-primary py-2 px-4 text-center">
        <motion.p 
          animate={{ opacity: [1, 0.5, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-[10px] font-black uppercase tracking-[0.2em] text-black"
        >
          🔥 PROMOÇÃO DE LANÇAMENTO: SITES PROFISSIONAIS COM 30% DE DESCONTO - SÓ ESTA SEMANA! 🔥
        </motion.p>
      </div>

      {/* Navigation */}
      <nav className="fixed top-10 z-50 w-full border-b border-white/5 bg-black/50 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="relative group flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-primary to-brand-secondary shadow-[0_0_30px_rgba(0,242,255,0.4)]">
              <motion.span 
                animate={{ 
                  y: [0, -4, 0],
                  scale: [1, 1.1, 1]
                }}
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
            {['Serviços', 'Diferenciais', 'Contato'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="group relative text-[10px] font-black uppercase tracking-[0.2em] text-white/50 transition-colors hover:text-white"
              >
                {item}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-brand-primary transition-all group-hover:w-full" />
              </a>
            ))}
            <a 
              href="https://wa.me/5561998308655"
              target="_blank"
              rel="noopener noreferrer"
              className="relative overflow-hidden group rounded-full bg-white px-6 py-2.5 text-[10px] font-black uppercase tracking-widest text-black"
            >
              <span className="relative z-10 text-[10px]">Orçamento</span>
              <div className="absolute inset-0 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 bg-brand-primary" />
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section - BANNER DE PROPAGANDA CINEMATOGRÁFICO */}
      <section ref={targetRef} className="relative flex min-h-screen items-center justify-center overflow-hidden">
        {/* Parallax Background Layers */}
        <motion.div 
          style={{ y: bannerY, scale: bannerScale, opacity: bannerOpacity }} 
          className="absolute inset-0 -z-10"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-[#0a0a0a]/90 to-[#0a0a0a]" />
          <Image 
            src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop" 
            alt="High Tech Banner" 
            fill
            priority
            className="object-cover grayscale brightness-[0.3] scale-110"
            referrerPolicy="no-referrer"
          />
          {/* Animated Grid Overlay */}
          <div className="absolute inset-0 opacity-[0.15] [background-image:linear-gradient(rgba(0,242,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,242,255,0.1)_1px,transparent_1px)] [background-size:60px_60px]" />
        </motion.div>

        {/* Global Lighting Glare */}
        <div className="absolute top-0 right-0 h-[600px] w-[600px] bg-brand-primary/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="mx-auto max-w-7xl px-6 pt-24 text-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="relative z-10"
          >
            <motion.div variants={itemVariants} className="mb-10 flex items-center justify-center gap-4">
              <span className="h-[1px] w-12 bg-white/20" />
              <span className="text-[12px] font-black uppercase tracking-[0.6em] text-brand-primary animate-pulse">NDS TECNOLOGIA APRESENTA</span>
              <span className="h-[1px] w-12 bg-white/20" />
            </motion.div>

            <motion.h1 
              variants={itemVariants}
              className="font-display text-7xl font-black leading-[0.8] tracking-tighter sm:text-9xl lg:text-[12rem] uppercase flex flex-col items-center"
            >
              <span className="text-white drop-shadow-2xl">VENDEMOS</span>
              <span className="bg-gradient-to-r from-brand-primary via-white to-brand-primary bg-[length:200%_auto] bg-clip-text text-transparent animate-shimmer scale-110 -rotate-2 mt-4">
                RESULTADOS
              </span>
              <span className="text-white/20 outline-text mt-4">DIGITAIS.</span>
            </motion.h1>

            <motion.p 
              variants={itemVariants}
              className="mx-auto mt-16 max-w-2xl text-2xl text-white/50 leading-relaxed font-medium italic"
            >
              "Seu site não é um custo, é o seu melhor vendedor 24h por dia." <br />
              <span className="text-white/80 not-italic text-lg block mt-6">Sites, E-commerces e LPs que faturam alto.</span>
            </motion.p>
            
            <motion.div variants={itemVariants} className="mt-20 flex flex-col items-center justify-center gap-10">
              <motion.a 
                href="https://wa.me/5561998308655?text=Olá! Gostaria de um orçamento para meu projeto digital."
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, rotate: 1 }}
                whileTap={{ scale: 0.95 }}
                className="group relative flex items-center gap-8 rounded-full bg-brand-primary px-12 py-8 text-sm font-black uppercase tracking-[0.3em] text-black shadow-[0_30px_90px_-15px_rgba(0,242,255,0.6)]"
              >
                SOLICITAR ORÇAMENTO AGORA
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-black/10 transition-transform group-hover:scale-125">
                  <Zap className="fill-black" size={18} />
                </div>
              </motion.a>
              
              <div className="flex items-center gap-12 text-[10px] font-black uppercase tracking-[0.4em] text-white/30">
                 <div className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-brand-primary" />
                    ENTREGA EM 7 DIAS
                 </div>
                 <div className="flex items-center gap-2 text-white">
                    <Plus size={14} className="text-brand-primary" />
                    SUPORTE 61 99830-8655
                 </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 font-black text-[10px] uppercase tracking-widest text-brand-primary/40 flex flex-col items-center gap-4"
        >
          EXPLORAR EXPERIÊNCIA
          <div className="h-10 w-[1px] bg-gradient-to-b from-brand-primary to-transparent" />
        </motion.div>
      </section>

      {/* Proof / Scrolling Text */}
      <div className="border-y border-white/5 bg-black py-6 overflow-hidden whitespace-nowrap">
        <motion.div 
          animate={{ x: [0, -2000] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="flex gap-20 items-center"
        >
          {Array(20).fill(0).map((_, i) => (
            <span key={i} className="text-[10px] font-black uppercase tracking-[0.5em] text-white/10">
              SOLUÇÕES DIGITAIS DE ALTO IMPACTO • NDS TECNOLOGIA • PERFORMANCE 100% • DESIGN EXCLUSIVO
            </span>
          ))}
        </motion.div>
      </div>

      {/* Services Grid */}
      <section id="serviços" className="py-40 bg-neutral-950">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between">
            <div className="max-w-2xl">
              <h2 className="font-display text-5xl font-black uppercase tracking-tighter sm:text-7xl leading-none">
                O QUE NÓS <span className="text-brand-primary">DOMINAMOS</span>
              </h2>
              <p className="mt-8 text-lg text-white/40 leading-relaxed font-medium">
                Cada projeto é uma oportunidade de quebrar barreiras. Não usamos templates genéricos. Criamos arquiteturas robustas para performance absoluta.
              </p>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: <Globe />, title: 'Corporativos', desc: 'Sua marca com autoridade inabalável no mercado online.' },
              { icon: <Smartphone />, title: 'Mobile First', desc: 'Engajamento total em qualquer tela ou dispositivo moderno.' },
              { icon: <Zap />, title: 'Carga Express', desc: 'Performance extrema que converte visitantes em clientes.' },
              { icon: <Code2 />, title: 'Full Stack', desc: 'Sistemas complexos simplificados em interfaces intuitivas.' },
              { icon: <Layout />, title: 'Sales Pages', desc: 'Gatilhos mentais e design persuasivo focado em ROI.' },
              { icon: <BarChart3 />, title: 'SEO Máximo', desc: 'Domine a primeira página do Google organicamente.' },
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10 }}
                className="group relative overflow-hidden rounded-[3rem] bg-white/5 p-12 border border-white/5 hover:border-brand-primary transition-all duration-500"
              >
                <div className="mb-10 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-primary/10 text-brand-primary transition-all group-hover:scale-110 group-hover:bg-brand-primary group-hover:text-black">
                  {item.icon}
                </div>
                <h3 className="mb-4 text-2xl font-black uppercase tracking-tight">{item.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed font-medium">{item.desc}</p>
                
                <div className="mt-10 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-brand-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  Explorar mais <ArrowRight size={12} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* DIGITAL FLYER BANNER (O "BANNER DE PROPAGANDA") */}
      <section className="py-32 bg-black">
        <div className="mx-auto max-w-4xl px-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-[3rem] border border-brand-primary/30 bg-[#050505] shadow-[0_0_100px_rgba(0,242,255,0.1)] aspect-[10/16] md:aspect-[16/10] flex flex-col md:flex-row"
          >
            {/* Left/Top Side: Visual */}
            <div className="relative flex-1 bg-gradient-to-br from-brand-primary/20 to-transparent p-12 flex items-center justify-center overflow-hidden">
               <motion.div 
                 animate={{ rotate: 360 }}
                 transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                 className="absolute inset-0 opacity-10"
               >
                 <div className="h-full w-full border-[20px] border-dashed border-brand-primary rounded-full scale-150" />
               </motion.div>
               <div className="relative z-10 text-center">
                 <motion.div
                   animate={{ y: [0, -20, 0] }}
                   transition={{ duration: 4, repeat: Infinity }}
                   className="text-9xl mb-6"
                 >
                   🚀
                 </motion.div>
                 <div className="font-display text-5xl font-black uppercase tracking-tighter leading-none italic">
                    SITE <br />
                    <span className="text-brand-primary">PREMIUM</span>
                 </div>
               </div>
            </div>

            {/* Right/Bottom Side: Info */}
            <div className="flex-1 p-12 flex flex-col justify-center bg-black/40 backdrop-blur-md border-l border-white/5">
              <div className="mb-8">
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-primary">NDS TECNOLOGIA</span>
                <h3 className="text-4xl font-black uppercase mt-2 leading-tight">SOLUÇÕES EM <br /><span className="text-brand-primary">PRESENÇA DIGITAL</span></h3>
              </div>

              <div className="space-y-6 mb-12">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-brand-primary/10 border border-brand-primary/20 text-brand-primary">
                    <Monitor size={20} />
                  </div>
                  <div>
                    <h4 className="text-xs font-black uppercase">DESIGN EXCLUSIVO</h4>
                    <p className="text-[10px] text-white/40 uppercase font-bold">Criado do zero para sua marca</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-brand-secondary/10 border border-brand-secondary/20 text-brand-secondary">
                    <Zap size={20} />
                  </div>
                  <div>
                    <h4 className="text-xs font-black uppercase">ALTA PERFORMANCE</h4>
                    <p className="text-[10px] text-white/40 uppercase font-bold">Carregamento em milisegundos</p>
                  </div>
                </div>
              </div>

              <div className="mt-auto pt-8 border-t border-white/10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-12 w-12 flex items-center justify-center rounded-full bg-brand-primary text-black">
                     <Smartphone size={24} />
                  </div>
                  <div>
                    <div className="text-[10px] font-black text-white/40 uppercase">WhatsApp Consultoria</div>
                    <div className="text-xl font-black">(61) 99830-8655</div>
                  </div>
                </div>
                <motion.a 
                   href="https://wa.me/5561998308655"
                   target="_blank"
                   whileHover={{ scale: 1.05 }}
                   className="block w-full py-5 bg-brand-primary text-black text-center text-[10px] font-black uppercase tracking-[0.3em] rounded-2xl shadow-[0_0_30px_rgba(0,242,255,0.4)]"
                >
                   Falar com Designer
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      <section className="py-32 relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-20">
            <h2 className="font-display text-5xl font-black uppercase tracking-tighter">
              ESCOLHA SEU <span className="text-brand-primary">PLANO</span>
            </h2>
            <p className="text-white/40 mt-4 uppercase tracking-widest text-xs font-black">Investimento transparente para o seu sucesso</p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              { 
                plan: 'Landing Page', 
                price: 'R$ 597', 
                features: ['Design Exclusivo', 'Mobile Friendly', 'Link p/ WhatsApp', 'SEO Básico'],
                color: 'white/10'
              },
              { 
                plan: 'Site Institucional', 
                price: 'R$ 1.297', 
                features: ['Até 5 Páginas', 'Blog Integrado', 'E-mail Profissional', 'Google Maps'],
                color: 'brand-primary',
                popular: true
              },
              { 
                plan: 'E-commerce', 
                price: 'R$ 2.497', 
                features: ['Loja Completa', 'Checkout Seguro', 'Gestão de Estoque', 'Treinamento'],
                color: 'white/10'
              }
            ].map((pkg, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -20 }}
                className={`relative p-12 rounded-[3rem] border ${pkg.popular ? 'border-brand-primary bg-brand-primary/5' : 'border-white/5 bg-black'} flex flex-col`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-primary text-black px-6 py-1 rounded-full text-[10px] font-black uppercase">
                    Mais Vendido
                  </div>
                )}
                <div className="text-sm font-black uppercase tracking-widest mb-4 opacity-50">{pkg.plan}</div>
                <div className="text-5xl font-black mb-8">
                  <span className="text-lg align-top mr-2"></span>{pkg.price}
                </div>
                <ul className="space-y-4 mb-12 flex-1">
                  {pkg.features.map(f => (
                    <li key={f} className="text-xs font-bold uppercase flex items-center gap-2 opacity-70">
                      <CheckCircle2 size={12} className="text-brand-primary" /> {f}
                    </li>
                  ))}
                </ul>
                <motion.a 
                  href={`https://wa.me/5561998308655?text=Olá! Tenho interesse no plano ${pkg.plan}`}
                  target="_blank"
                  className={`w-full py-5 rounded-full text-[10px] font-black uppercase tracking-widest text-center transition-all ${pkg.popular ? 'bg-brand-primary text-black shadow-[0_20px_40px_rgba(0,242,255,0.3)]' : 'bg-white/10 text-white hover:bg-white/20'}`}
                >
                  Contratar Agora
                </motion.a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contato" className="py-40">
        <div className="mx-auto max-w-7xl px-6">
          <div className="relative overflow-hidden rounded-[4rem] bg-brand-primary px-12 py-32 text-center text-black">
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none" />
            
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="relative z-10"
            >
              <h2 className="font-display text-6xl font-black leading-[0.9] tracking-tighter sm:text-8xl lg:text-[10rem] uppercase">
                VAMOS CRIAR <br />
                <span className="text-white underline decoration-black/20 underline-offset-8 italic">O SEU LEGADO.</span>
              </h2>
              <p className="mx-auto mt-12 max-w-xl text-xl font-bold uppercase tracking-[0.2em] opacity-80 leading-relaxed">
                Comece sua transformação digital hoje e colha os frutos amanhã.
              </p>
              
              <motion.a 
                href="https://wa.me/5561998308655"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, rotate: -1 }}
                whileTap={{ scale: 0.95 }}
                className="mt-16 inline-flex items-center gap-6 rounded-full bg-black px-12 py-8 text-[10px] font-black uppercase tracking-[0.3em] text-white shadow-2xl"
              >
                Chamar no WhatsApp <Zap size={16} className="fill-brand-primary text-brand-primary" />
              </motion.a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-24 border-t border-white/5">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <div className="flex flex-col items-center gap-10">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-brand-primary font-black text-black shadow-[0_0_20px_rgba(0,242,255,0.3)]">🤖</div>
              <span className="font-display text-3xl font-black uppercase tracking-tighter">NDS<span className="text-brand-primary">.</span></span>
            </div>
            
            <div className="flex flex-wrap justify-center gap-12 text-[10px] font-black uppercase tracking-[0.3em] text-white/30">
               <Link href="/dashboard" className="hover:text-brand-primary transition-colors">Portal Dashboard</Link>
               <a href="#" className="hover:text-brand-primary transition-colors">Portfólio Ativo</a>
               <a href="#" className="hover:text-brand-primary transition-colors">Carreiras Tech</a>
               <Link href="/" className="hover:text-brand-primary transition-colors">Voltar ao Topo</Link>
            </div>

            <div className="h-px w-20 bg-white/5" />

            <div className="text-[10px] font-black uppercase tracking-widest text-white/10 leading-loose">
              © {new Date().getFullYear()} NDS TECNOLOGIA. TODOS OS DIREITOS RESERVADOS. <br />
              DEDICAÇÃO TOTAL À PERFORMANCE ABSOLUTA E DESIGN DE VANGUARDA.
            </div>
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
        .outline-text {
          -webkit-text-stroke: 1px rgba(255, 255, 255, 0.1);
          color: transparent;
        }
      `}</style>
    </div>
  );
}
