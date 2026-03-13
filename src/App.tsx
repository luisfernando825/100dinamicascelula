import { 
  CheckCircle2, 
  ChevronDown, 
  ShieldCheck, 
  Smartphone, 
  Users, 
  Clock, 
  Search,
  BookOpen,
  HeartHandshake,
  MessageCircle,
  Gift,
  Star,
  Zap,
  ArrowRight,
  X,
  Play,
  Flame,
  Church,
  Bird
} from 'lucide-react';
import { useState, useEffect, memo, useRef } from 'react';

const CrossIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 3v18" />
    <path d="M7 8h10" />
  </svg>
);

const DoveIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 7h-4a2 2 0 0 0-2 2v2a2 2 0 0 1-2 2H4a2 2 0 0 0-2 2v2c0 1.1.9 2 2 2h4a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-2a2 2 0 0 1 2-2h4a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-4a2 2 0 0 1-2-2V9a2 2 0 0 0-2-2z" />
  </svg>
);

const TimerBanner = memo(() => {
  const [timeLeft, setTimeLeft] = useState(10 * 60);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="bg-red-600 text-white py-2 px-4 relative z-20 shadow-md border-b-2 border-red-700">
      <div className="container mx-auto flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-sm font-bold uppercase tracking-wide">
        <div className="flex items-center gap-1.5">
          <Clock className="w-4 h-4 sm:w-5 sm:h-5 animate-pulse" />
          <span>Oferta especial encerra em:</span>
        </div>
        <div className="flex items-center gap-1 font-mono text-lg sm:text-xl">
          <div className="bg-white text-red-600 px-2 py-0.5 rounded shadow-inner min-w-[2.5rem] text-center leading-none">
            {minutes.toString().padStart(2, '0')}
          </div>
          <span className="text-white font-bold animate-pulse -mt-0.5">:</span>
          <div className="bg-white text-red-600 px-2 py-0.5 rounded shadow-inner min-w-[2.5rem] text-center leading-none">
            {seconds.toString().padStart(2, '0')}
          </div>
        </div>
      </div>
    </div>
  );
});

const LazyVSL = memo(() => {
  const [isLoaded, setIsLoaded] = useState(false);
  const observerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsLoaded(true);
        observer.disconnect();
      }
    }, { rootMargin: '400px' });

    if (observerRef.current) {
      observer.observe(observerRef.current);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isLoaded) {
      if (!document.querySelector('script[src="https://app.litevideo.net/p.js"]')) {
        const script = document.createElement('script');
        script.src = "https://app.litevideo.net/p.js";
        script.async = true;
        document.head.appendChild(script);
      }
    }
  }, [isLoaded]);

  return (
    <div ref={observerRef} className="mt-16 relative w-full max-w-sm mx-auto rounded-2xl overflow-hidden shadow-2xl shadow-brand-purple/20 border-4 border-white bg-slate-900 aspect-[9/16] flex items-center justify-center">
      {!isLoaded ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 bg-slate-800">
          <div className="w-16 h-16 bg-brand-purple/20 rounded-full flex items-center justify-center mb-4 animate-pulse">
            <Play className="w-8 h-8 text-brand-purple ml-1" />
          </div>
          <span className="text-sm font-medium text-slate-400">Carregando vídeo...</span>
        </div>
      ) : (
        <div className="w-full h-full" dangerouslySetInnerHTML={{ __html: '<lt-v2 v="e6095531-cde3-4742-a720-903fa29f3f57" ar="9:16" p="ph=8&sc=0&io=40&pc=002e8a"></lt-v2>' }} />
      )}
    </div>
  );
});

export default function App() {
  const [isUpsellModalOpen, setIsUpsellModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-brand-purple selection:text-white">
      
      {/* Top Timer Banner */}
      <TimerBanner />

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-white pt-16 pb-20 lg:pt-24 lg:pb-28 border-b border-slate-100">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brand-purple/5 via-white to-white"></div>
        
        {/* Elementos Evangélicos de Fundo */}
        <CrossIcon className="absolute top-12 left-8 md:left-20 w-24 h-24 md:w-32 md:h-32 text-brand-purple/5 -rotate-12 pointer-events-none" />
        <DoveIcon className="absolute bottom-20 right-8 md:right-20 w-20 h-20 md:w-28 md:h-28 text-brand-blue/5 rotate-12 pointer-events-none" />
        <Flame className="absolute top-32 right-12 md:right-32 w-16 h-16 text-orange-500/5 pointer-events-none" />
        <BookOpen className="absolute bottom-32 left-12 md:left-32 w-20 h-20 text-slate-900/5 -rotate-6 pointer-events-none" />

        <div className="container mx-auto px-4 max-w-4xl relative z-10 text-center">
          
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-purple/10 text-brand-purple-dark text-xs font-semibold tracking-wide uppercase mb-6">
            <Zap className="w-3.5 h-3.5" />
            <span>Material Digital • Acesso Imediato</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter text-slate-900 mb-6 leading-[1.1]">
            <span className="block text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-700 mb-2 sm:mb-4 tracking-tight">
              Líder de célula?
            </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple via-purple-600 to-brand-blue">
              Nunca mais fique sem dinâmica.
            </span>
          </h1>
          
          <p className="text-lg md:text-xl lg:text-2xl text-slate-600 mb-10 max-w-3xl mx-auto leading-relaxed font-medium">
            100 dinâmicas bíblicas prontas para quebrar o gelo, engajar jovens e transformar seus encontros.
          </p>
          
          <div className="flex flex-col items-center gap-4">
            <a href="#planos" className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-brand-purple hover:bg-brand-purple-dark text-white rounded-xl font-bold text-lg transition-all shadow-lg shadow-brand-purple/30 hover:shadow-xl hover:shadow-brand-purple/40 hover:-translate-y-0.5">
              QUERO ACESSAR AS DINÂMICAS
              <ArrowRight className="w-5 h-5" />
            </a>
            
            <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-sm text-slate-500 mt-4 font-medium">
              <div className="flex items-center gap-1.5">
                <Users className="w-4 h-4 text-brand-blue" />
                <span>+500 líderes já usam</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>Garantia de 7 dias</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-brand-purple" />
                <span>Acesso imediato</span>
              </div>
            </div>
          </div>

          {/* VSL Video */}
          <LazyVSL />
        </div>
      </section>

      {/* 3. SEÇÃO DE EXEMPLOS */}
      <section className="py-20 bg-white border-y border-slate-100">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Veja algumas dinâmicas do material</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Um gostinho do que você vai encontrar dentro do nosso guia completo.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {[
              { title: "O Nó Humano", desc: "Dinâmica de cooperação para unir o grupo e quebrar o gelo inicial." },
              { title: "Campo Minado", desc: "Exercício prático de confiança e comunicação entre os membros." },
              { title: "A Teia da Vida", desc: "Reflexão profunda sobre como nossas ações impactam outras pessoas." },
              { title: "O Presente", desc: "Dinâmica focada em gratidão, valorização e edificação mútua." }
            ].map((item, i) => (
              <div key={i} className="p-6 bg-slate-50 rounded-2xl border-2 border-brand-purple/20 hover:border-brand-purple/60 hover:shadow-xl hover:shadow-brand-purple/20 hover:-translate-y-2 hover:scale-105 transition-all duration-300 group">
                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-brand-purple transition-colors">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SEÇÃO DE CATEGORIAS */}
      <section className="py-20 bg-slate-50 relative overflow-hidden">
        <DoveIcon className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30rem] h-[30rem] md:w-[40rem] md:h-[40rem] text-slate-200/40 pointer-events-none" />
        <div className="container mx-auto px-4 max-w-4xl relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Dinâmicas para cada momento</h2>
            <p className="text-slate-600">Organizadas por categorias para você achar exatamente o que precisa em segundos.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {[
              { name: "Quebra-gelo", icon: Zap },
              { name: "Edificação", icon: BookOpen },
              { name: "Comunhão", icon: Users },
              { name: "Evangelismo", icon: HeartHandshake },
              { name: "Oração", icon: MessageCircle },
              { name: "Reflexão", icon: Star }
            ].map((cat, i) => (
              <div key={i} className="flex flex-col items-center justify-center p-6 bg-white rounded-2xl border-2 border-brand-purple/20 shadow-sm text-center hover:shadow-xl hover:shadow-brand-purple/20 hover:-translate-y-2 hover:scale-105 hover:border-brand-purple/60 transition-all duration-300">
                <cat.icon className="w-8 h-8 text-brand-blue mb-3" />
                <span className="font-semibold text-slate-800">{cat.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SEÇÃO DE BÔNUS */}
      <section className="py-20 bg-black text-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-brand-purple/20 mb-4">
              <Gift className="w-6 h-6 text-brand-purple-400" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Bônus exclusivos</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Garantindo seu acesso hoje, você leva estes materiais complementares de presente.</p>
          </div>

          <div className="grid sm:grid-cols-3 gap-4 md:gap-6 max-w-4xl mx-auto">
            {[
              {
                title: "20 Perguntas Cristãs para Quebrar o Gelo",
                image: "https://i.imgur.com/OPrR0ZO.webp",
                oldPrice: "29,90"
              },
              {
                title: "15 Dinâmicas Bíblicas Extras",
                image: "https://i.imgur.com/J7HBV6E.webp",
                oldPrice: "39,90"
              },
              {
                title: "Guia: Como conduzir uma célula que engaja jovens",
                image: "https://i.imgur.com/N2VtuHG.webp",
                oldPrice: "49,90"
              }
            ].map((bonus, i) => (
              <div key={i} className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden flex flex-col group hover:border-brand-purple/50 transition-colors max-w-[280px] mx-auto sm:max-w-none w-full">
                <div className="aspect-square relative overflow-hidden bg-slate-800/50 p-6 flex items-center justify-center">
                  <img 
                    src={bonus.image} 
                    alt={bonus.title} 
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    width="280"
                    height="280"
                  />
                  <div className="absolute top-3 left-3 bg-brand-purple text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg z-10">
                    Bônus {i + 1}
                  </div>
                </div>
                <div className="p-4 flex flex-col items-center justify-center bg-slate-900">
                  <div className="flex flex-col items-center justify-center gap-1">
                    <span className="text-sm text-slate-400 line-through decoration-red-500/50">De R$ {bonus.oldPrice}</span>
                    <span className="text-emerald-400 font-black text-lg uppercase tracking-wide">Por Grátis</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEÇÃO DE DEPOIMENTOS */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="container mx-auto px-4 mb-12">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">O que estão dizendo</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Veja o impacto que o material está causando em outras células.</p>
          </div>
        </div>
        
        {/* Marquee Container */}
        <div className="relative flex overflow-x-hidden group gap-6">
          <div className="animate-marquee flex shrink-0 gap-6 w-max group-hover:[animation-play-state:paused]">
            {[
              "https://i.imgur.com/G2N7Obn.webp",
              "https://i.imgur.com/0BpEt95.webp",
              "https://i.imgur.com/kCw4DTm.webp",
              "https://i.imgur.com/dqfCDDD.webp",
              "https://i.imgur.com/G2N7Obn.webp",
              "https://i.imgur.com/0BpEt95.webp",
              "https://i.imgur.com/kCw4DTm.webp",
              "https://i.imgur.com/dqfCDDD.webp"
            ].map((imgUrl, i) => (
              <div key={i} className="w-[280px] sm:w-[320px] md:w-[400px] shrink-0 rounded-2xl overflow-hidden shadow-lg border border-slate-100">
                <img 
                  src={imgUrl} 
                  alt={`Depoimento ${i + 1}`} 
                  className="w-full h-auto object-cover"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  width="400"
                  height="800"
                />
              </div>
            ))}
          </div>
          <div className="animate-marquee flex shrink-0 gap-6 w-max group-hover:[animation-play-state:paused]" aria-hidden="true">
            {[
              "https://i.imgur.com/G2N7Obn.webp",
              "https://i.imgur.com/0BpEt95.webp",
              "https://i.imgur.com/kCw4DTm.webp",
              "https://i.imgur.com/dqfCDDD.webp",
              "https://i.imgur.com/G2N7Obn.webp",
              "https://i.imgur.com/0BpEt95.webp",
              "https://i.imgur.com/kCw4DTm.webp",
              "https://i.imgur.com/dqfCDDD.webp"
            ].map((imgUrl, i) => (
              <div key={i} className="w-[280px] sm:w-[320px] md:w-[400px] shrink-0 rounded-2xl overflow-hidden shadow-lg border border-slate-100">
                <img 
                  src={imgUrl} 
                  alt={`Depoimento ${i + 1}`} 
                  className="w-full h-auto object-cover"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  width="400"
                  height="800"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. SEÇÃO DE PLANOS */}
      <section id="planos" className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Escolha o melhor plano</h2>
            <p className="text-slate-600">Pagamento único. Acesso vitalício.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto items-center">
            
            {/* Plano Simples */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col h-full">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-slate-900">Plano Simples</h3>
                <div className="mt-4 flex items-baseline text-4xl font-extrabold text-slate-900">
                  <span className="text-2xl font-medium text-slate-500 mr-1">R$</span>12,90
                </div>
              </div>
              
              <ul className="space-y-4 mb-8 flex-1">
                {[
                  "100 dinâmicas bíblicas",
                  "Acesso imediato",
                  "PDF organizado"
                ].map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-600">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button 
                onClick={() => setIsUpsellModalOpen(true)}
                className="w-full py-3.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold rounded-xl transition-colors"
              >
                QUERO O PLANO SIMPLES
              </button>
            </div>

            {/* Plano Completo */}
            <div className="bg-white p-8 rounded-3xl border-4 border-brand-purple shadow-2xl shadow-brand-purple/30 flex flex-col h-full relative transform md:-translate-y-4 hover:scale-105 transition-all duration-300 z-10">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-purple text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                Mais Escolhido
              </div>
              
              <div className="mb-6">
                <h3 className="text-xl font-bold text-slate-900">Plano Completo</h3>
                <div className="mt-4 flex items-baseline text-4xl font-extrabold text-brand-purple">
                  <span className="text-2xl font-medium text-slate-500 mr-1">R$</span>27,90
                </div>
              </div>
              
              <ul className="space-y-4 mb-8 flex-1">
                {[
                  "100 dinâmicas bíblicas",
                  <span key="bonus" className="font-semibold text-slate-900">Todos os bônus</span>,
                  "Atualizações futuras",
                  "Material extra",
                  "Suporte prioritário via WhatsApp"
                ].map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-600">
                    <CheckCircle2 className="w-5 h-5 text-brand-purple shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <a href="https://pay.lowify.com.br/checkout?product_id=JkELbb" className="w-full py-3.5 px-4 bg-brand-purple hover:bg-brand-purple-dark text-white font-bold rounded-xl transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 text-center inline-block">
                QUERO O PLANO COMPLETO
              </a>
            </div>

          </div>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-sm md:text-base text-slate-600 font-medium text-center">
            <div className="flex items-center justify-center gap-2">
              <span className="text-lg">✅</span> Acesso imediato do Drive após a compra
            </div>
            <div className="flex items-center justify-center gap-2">
              <span className="text-lg">🔒</span> Pagamento 100% seguro
            </div>
          </div>
        </div>
      </section>

      {/* 7. GARANTIA */}
      <section className="py-16 bg-white border-y border-slate-100">
        <div className="container mx-auto px-4 max-w-2xl text-center">
          <img 
            src="https://i.imgur.com/MeA4A3f.webp" 
            alt="Selo de Garantia de 7 Dias" 
            className="w-32 md:w-40 h-auto mx-auto mb-6 drop-shadow-md hover:scale-105 transition-transform"
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            width="160"
            height="160"
          />
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">Teste por 7 dias sem risco</h2>
          <p className="text-slate-600 text-lg">Se você não gostar do material ou achar que não serve para a sua célula, devolvemos 100% do seu valor. Sem perguntas.</p>
        </div>
      </section>

      {/* 8. FAQ */}
      <section className="py-20 bg-slate-800 relative overflow-hidden">
        <CrossIcon className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30rem] h-[30rem] md:w-[40rem] md:h-[40rem] text-slate-700/30 pointer-events-none" />
        <div className="container mx-auto px-4 max-w-3xl relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Perguntas Frequentes</h2>
          </div>

          <div className="space-y-4">
            {[
              { q: "Como recebo o material?", a: "Imediatamente após a confirmação do pagamento, você receberá um e-mail com o link para baixar o PDF completo e os bônus." },
              { q: "Funciona para qualquer igreja?", a: "Sim! As dinâmicas são baseadas em princípios cristãos universais e podem ser adaptadas para qualquer denominação ou grupo de jovens." },
              { q: "Preciso imprimir?", a: "Não é obrigatório. O material é otimizado para leitura no celular ou tablet, mas você pode imprimir se preferir." },
              { q: "Posso usar toda semana?", a: "Com certeza. Com 100 dinâmicas bíblicas, você tem material suficiente para quase 2 anos de encontros semanais sem repetir." },
              { q: "Como funciona a garantia?", a: "Você tem 7 dias para avaliar o material. Se não estiver satisfeito, basta enviar um e-mail para nosso suporte e reembolsaremos o valor integral." }
            ].map((faq, i) => (
              <FAQItem key={i} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* 9. CTA FINAL */}
      <section className="py-24 bg-white text-center relative overflow-hidden">
        <DoveIcon className="absolute top-10 left-10 w-24 h-24 text-brand-blue/5 -rotate-12 pointer-events-none" />
        <CrossIcon className="absolute bottom-10 right-10 w-32 h-32 text-brand-purple/5 rotate-12 pointer-events-none" />
        <div className="container mx-auto px-4 max-w-3xl relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Pare de perder tempo pensando no que fazer na célula.</h2>
          <p className="text-xl text-slate-600 mb-10">Tenha um arsenal de dinâmicas prontas na palma da sua mão e foque no que realmente importa: pastorear seus jovens.</p>
          
          <a href="#planos" className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-10 py-5 bg-brand-blue hover:bg-brand-blue-dark text-white rounded-xl font-bold text-xl transition-all shadow-lg shadow-brand-blue/30 hover:shadow-xl hover:shadow-brand-blue/40 hover:-translate-y-1">
            ACESSAR AS DINÂMICAS AGORA
            <ArrowRight className="w-6 h-6" />
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 bg-slate-900 text-slate-400 text-center text-sm">
        <div className="container mx-auto px-4">
          <p>© {new Date().getFullYear()} 100 Dinâmicas para Célula. Todos os direitos reservados.</p>
        </div>
      </footer>

      {/* UPSELL MODAL */}
      {isUpsellModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-6 relative animate-in fade-in zoom-in duration-200">
            <button 
              onClick={() => setIsUpsellModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="text-center mb-5 mt-1">
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-brand-purple/10 text-brand-purple mb-3">
                <Gift className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-1.5">Espere! Não perca essa oportunidade.</h3>
              <p className="text-sm text-slate-600">
                Leve o <strong className="text-slate-900">Plano Completo</strong> com todos os bônus exclusivos por apenas:
              </p>
              <div className="text-3xl font-extrabold text-brand-purple mt-3 mb-1">
                R$ 19,90
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl p-4 mb-5 border border-slate-100">
              <ul className="space-y-2.5">
                <li className="flex items-start gap-2.5 text-sm text-slate-700 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>Tudo do plano simples (100 dinâmicas bíblicas)</span>
                </li>
                <li className="flex items-start gap-2.5 text-sm text-slate-700 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>+ 3 Bônus Exclusivos Premium</span>
                </li>
                <li className="flex items-start gap-2.5 text-sm text-slate-700 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>Acesso vitalício com atualizações</span>
                </li>
                <li className="flex items-start gap-2.5 text-sm text-slate-700 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>Suporte prioritário via WhatsApp</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-2">
              <a href="https://pay.lowify.com.br/checkout?product_id=6a8Bup" className="w-full py-3.5 px-4 bg-brand-purple hover:bg-brand-purple-dark text-white font-bold rounded-xl transition-all shadow-md shadow-brand-purple/20 hover:shadow-lg hover:-translate-y-0.5 text-center inline-block">
                SIM! QUERO O PLANO COMPLETO
              </a>
              <a 
                href="https://pay.lowify.com.br/checkout?product_id=DxOIFT"
                className="w-full py-2 px-4 text-slate-500 hover:text-slate-700 font-medium text-sm transition-colors underline decoration-slate-300 underline-offset-4 block text-center"
              >
                Não, obrigado. Quero apenas o plano simples.
              </a>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

function FAQItem({ question, answer }: { question: string, answer: string, key?: number | string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden transition-all duration-200">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
      >
        <span className="font-semibold text-slate-900 pr-4">{question}</span>
        <ChevronDown className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <div 
        className={`px-5 overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-40 pb-5 opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <p className="text-slate-600">{answer}</p>
      </div>
    </div>
  );
}
