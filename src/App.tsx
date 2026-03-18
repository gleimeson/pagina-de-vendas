/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Newspaper, 
  Clock, 
  CheckCircle2, 
  Star, 
  AlertTriangle, 
  Zap, 
  ShieldCheck, 
  ArrowRight,
  Menu,
  Search,
  User,
  Share2,
  MessageSquare,
  ThumbsUp,
  ChevronRight
} from 'lucide-react';
import { motion } from 'motion/react';

// --- Components ---

const Header = () => {
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    const options: Intl.DateTimeFormatOptions = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    setCurrentDate(new Intl.DateTimeFormat('pt-BR', options).format(new Date()));
  }, []);

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Bar */}
        <div className="flex justify-between items-center py-3 border-b border-gray-100 text-xs text-gray-500 uppercase tracking-widest font-semibold">
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline">Brasil</span>
            <span className="hidden sm:inline">Tecnologia</span>
            <span className="text-red-600 font-bold">Culinária</span>
          </div>
          <div className="flex items-center gap-4">
            <Search size={16} className="cursor-pointer hover:text-gray-800" />
            <User size={16} className="cursor-pointer hover:text-gray-800" />
            <Menu size={16} className="sm:hidden cursor-pointer" />
          </div>
        </div>

        {/* Logo Section */}
        <div className="py-6 flex flex-col items-center text-center">
          <div className="flex items-center gap-2 mb-2">
            <Newspaper className="text-red-600" size={32} />
            <h1 className="text-3xl sm:text-4xl font-black tracking-tighter text-gray-900 font-serif italic">
              PORTAL<span className="text-red-600">NOTÍCIAS</span>
            </h1>
          </div>
          <p className="text-sm text-gray-500 font-medium uppercase tracking-widest">
            {currentDate}
          </p>
        </div>
      </div>
    </header>
  );
};

const Headline = () => (
  <section className="bg-white pt-8 pb-4">
    <div className="max-w-4xl mx-auto px-4 text-center">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-6"
      >
        “Testamos o Amolador Elétrico que Está Viralizando nas Cozinhas do Brasil — Veja o Resultado”
      </motion.h2>
      <p className="text-xl sm:text-2xl text-gray-600 font-medium leading-relaxed">
        Pequeno aparelho promete recuperar o fio das facas em poucos segundos.
      </p>
      <div className="mt-8 flex items-center justify-center gap-4 text-sm text-gray-500 border-y border-gray-100 py-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-400">
            <User size={16} />
          </div>
          <span>Por <span className="font-bold text-gray-900">Redação Portal Notícias</span></span>
        </div>
        <div className="flex items-center gap-1">
          <Clock size={14} />
          <span>Leitura: 4 min</span>
        </div>
        <div className="hidden sm:flex items-center gap-1 text-red-600 font-bold">
          <Zap size={14} />
          <span>EXCLUSIVO</span>
        </div>
      </div>
    </div>
  </section>
);

const Introduction = () => (
  <section className="bg-white py-12">
    <div className="max-w-3xl mx-auto px-4 prose prose-lg prose-slate">
      <p className="text-xl leading-relaxed text-gray-700 mb-8">
        Quem nunca passou pela frustração de tentar cortar um tomate e acabar esmagando o alimento? Ou sentiu aquele frio na barriga ao notar que a faca está deslizando perigosamente sobre a carne em vez de cortá-la?
      </p>
      <div className="relative rounded-2xl overflow-hidden mb-10 shadow-xl">
        <img 
          src="https://picsum.photos/seed/dull-knife/800/500" 
          alt="Faca cega tentando cortar tomate" 
          className="w-full h-auto"
          referrerPolicy="no-referrer"
        />
        <div className="absolute bottom-0 left-0 right-0 bg-black/60 backdrop-blur-sm p-4 text-white text-sm italic">
          O perigo das facas cegas: estatísticas mostram que facas sem fio causam mais acidentes domésticos do que facas afiadas.
        </div>
      </div>
      <p className="text-lg text-gray-700 mb-6">
        Cozinhar deveria ser um prazer, mas para muitos brasileiros, tornou-se uma tarefa cansativa e perigosa devido a utensílios mal conservados. Afiar facas manualmente exige técnica, tempo e, muitas vezes, o resultado ainda não é o esperado.
      </p>
    </div>
  </section>
);

const ProductPresentation = () => (
  <section className="bg-gray-50 py-16">
    <div className="max-w-4xl mx-auto px-4">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-block bg-red-100 text-red-700 text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-wider">
            A Descoberta
          </span>
          <h3 className="text-3xl font-bold text-gray-900 mb-6">
            O que é o Amolador Elétrico Pro-Sharp?
          </h3>
          <p className="text-gray-700 leading-relaxed mb-6">
            Recentemente, um pequeno dispositivo começou a dominar as redes sociais. Prometendo o "fio de navalha" em menos de 10 segundos, o Amolador Elétrico Pro-Sharp tornou-se o item mais desejado por chefs amadores e profissionais.
          </p>
          <ul className="space-y-4">
            {[
              "Tecnologia de discos de tungstênio",
              "Sistema de afiação em dois estágios",
              "Design compacto e portátil",
              "Segurança reforçada para as mãos"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-gray-700">
                <CheckCircle2 className="text-green-500 flex-shrink-0" size={20} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative">
          <img 
            src="https://picsum.photos/seed/sharpener/600/600" 
            alt="Amolador Elétrico" 
            className="rounded-3xl shadow-2xl border-8 border-white"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl hidden sm:block">
            <div className="flex items-center gap-1 text-orange-400 mb-1">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
            </div>
            <p className="text-sm font-bold text-gray-900">Viral no TikTok</p>
            <p className="text-xs text-gray-500">+1.2M visualizações</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const TestDemonstration = () => (
  <section className="bg-white py-20">
    <div className="max-w-4xl mx-auto px-4 text-center">
      <h3 className="text-3xl font-bold text-gray-900 mb-12">Colocamos à Prova: O Teste Real</h3>
      
      <div className="grid sm:grid-cols-3 gap-8 mb-12">
        <div className="space-y-4">
          <div className="aspect-square rounded-2xl bg-gray-100 overflow-hidden">
            <img src="https://picsum.photos/seed/test1/400/400" alt="Antes" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <p className="font-bold text-red-600 uppercase text-sm tracking-widest">Passo 1: Antes</p>
          <p className="text-sm text-gray-600">Faca de churrasco completamente cega, sem conseguir cortar papel.</p>
        </div>
        <div className="space-y-4">
          <div className="aspect-square rounded-2xl bg-gray-100 overflow-hidden relative">
            <img src="https://picsum.photos/seed/test2/400/400" alt="Durante" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 flex items-center justify-center bg-black/20">
              <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center shadow-lg cursor-pointer hover:scale-110 transition-transform">
                <Zap className="text-red-600" fill="currentColor" />
              </div>
            </div>
          </div>
          <p className="font-bold text-orange-600 uppercase text-sm tracking-widest">Passo 2: O Processo</p>
          <p className="text-sm text-gray-600">Apenas 3 passagens suaves por cada fenda do amolador.</p>
        </div>
        <div className="space-y-4">
          <div className="aspect-square rounded-2xl bg-gray-100 overflow-hidden">
            <img src="https://picsum.photos/seed/test3/400/400" alt="Depois" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <p className="font-bold text-green-600 uppercase text-sm tracking-widest">Passo 3: Resultado</p>
          <p className="text-sm text-gray-600">Fio restaurado. A faca agora corta como se fosse nova.</p>
        </div>
      </div>
    </div>
  </section>
);

const TestResults = () => (
  <section className="bg-gray-900 py-20 text-white overflow-hidden">
    <div className="max-w-6xl mx-auto px-4">
      <div className="text-center mb-16">
        <h3 className="text-4xl font-bold mb-4">Resultados Impressionantes</h3>
        <p className="text-gray-400 max-w-2xl mx-auto">Nossa equipe testou o amolador em diferentes superfícies e alimentos. O resultado foi unânime.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {[
          { title: "Corte de Tomate", desc: "Desliza sem esforço, preservando o suco e a estrutura.", img: "https://picsum.photos/seed/tomato/400/300" },
          { title: "Corte de Carne", desc: "Fatias perfeitas e uniformes, mesmo em cortes fibrosos.", img: "https://picsum.photos/seed/meat/400/300" },
          { title: "Corte de Papel", desc: "O teste definitivo de afiação: corte limpo e contínuo.", img: "https://picsum.photos/seed/paper/400/300" }
        ].map((item, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -10 }}
            className="bg-white/5 rounded-3xl p-6 border border-white/10"
          >
            <img src={item.img} alt={item.title} className="w-full h-48 object-cover rounded-2xl mb-6" referrerPolicy="no-referrer" />
            <h4 className="text-xl font-bold mb-2">{item.title}</h4>
            <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Benefits = () => (
  <section className="bg-white py-20">
    <div className="max-w-4xl mx-auto px-4">
      <div className="flex flex-col md:flex-row gap-12 items-center">
        <div className="flex-1">
          <h3 className="text-3xl font-bold text-gray-900 mb-8">Por que ele é diferente?</h3>
          <div className="space-y-6">
            {[
              { title: "Fácil de Usar", desc: "Não requer força ou experiência prévia.", icon: <Zap className="text-orange-500" /> },
              { title: "Portátil e Compacto", desc: "Cabe em qualquer gaveta ou armário.", icon: <ArrowRight className="text-orange-500" /> },
              { title: "Multifuncional", desc: "Funciona perfeitamente com facas e tesouras.", icon: <CheckCircle2 className="text-orange-500" /> },
              { title: "Segurança Total", desc: "Base antiderrapante e proteção para os dedos.", icon: <ShieldCheck className="text-orange-500" /> }
            ].map((benefit, i) => (
              <div key={i} className="flex gap-4">
                <div className="mt-1">{benefit.icon}</div>
                <div>
                  <h4 className="font-bold text-gray-900">{benefit.title}</h4>
                  <p className="text-gray-600 text-sm">{benefit.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex-1 bg-orange-50 p-8 rounded-3xl border border-orange-100">
          <div className="flex items-center gap-2 mb-4 text-orange-700 font-bold uppercase text-xs tracking-widest">
            <AlertTriangle size={16} />
            <span>Ponto de Atenção</span>
          </div>
          <p className="text-orange-900 leading-relaxed mb-4">
            Apesar de ser extremamente eficiente para o dia a dia, é importante notar que este aparelho foi projetado para <strong>uso doméstico</strong>.
          </p>
          <p className="text-orange-800 text-sm">
            Ele não substitui o trabalho de um cuteleiro profissional para facas artesanais de altíssimo valor, mas é a solução definitiva para 99% das necessidades de uma cozinha comum.
          </p>
        </div>
      </div>
    </div>
  </section>
);

const SocialProof = () => (
  <section className="bg-gray-50 py-20">
    <div className="max-w-4xl mx-auto px-4">
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-1 text-orange-400 mb-2">
          {[...Array(5)].map((_, i) => <Star key={i} size={24} fill="currentColor" />)}
        </div>
        <h3 className="text-3xl font-bold text-gray-900">⭐ 4.7/5 baseado em 1.200 avaliações</h3>
        <p className="text-gray-500 mt-2">O que nossos leitores estão dizendo:</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        {[
          { name: "Maria Silva", text: "Minhas facas estavam jogadas no fundo da gaveta. Em 5 minutos recuperei todas. Vale cada centavo!", date: "Há 2 dias" },
          { name: "João Pereira", text: "Impressionante como é fácil de usar. Minha esposa adorou a segurança que ele passa.", date: "Há 1 semana" },
          { name: "Cláudia M.", text: "O corte do tomate ficou perfeito. Recomendo muito para quem gosta de cozinhar.", date: "Há 3 dias" },
          { name: "Ricardo T.", text: "Chegou rápido e funciona exatamente como no vídeo. Nota 10.", date: "Há 2 semanas" }
        ].map((review, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-start mb-4">
              <div className="font-bold text-gray-900">{review.name}</div>
              <div className="text-xs text-gray-400">{review.date}</div>
            </div>
            <p className="text-gray-600 text-sm italic">"{review.text}"</p>
            <div className="mt-4 flex gap-1 text-orange-400">
              {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const CTA = () => (
  <section className="bg-white py-20">
    <div className="max-w-3xl mx-auto px-4 text-center">
      <div className="bg-red-600 rounded-[2rem] p-10 text-white shadow-2xl relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-black/10 rounded-full -ml-16 -mb-16 blur-2xl"></div>
        
        <h3 className="text-3xl sm:text-4xl font-black mb-6 relative z-10">
          OFERTA EXCLUSIVA PARA LEITORES
        </h3>
        <p className="text-xl mb-8 text-red-50 relative z-10">
          Conseguimos um desconto especial de 40% para os primeiros 100 pedidos realizados hoje.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-red-600 font-black text-lg px-8 py-5 rounded-2xl shadow-xl flex items-center justify-center gap-2 uppercase tracking-tighter"
          >
            VER PREÇO COM DESCONTO
            <ChevronRight size={20} />
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-red-700/50 backdrop-blur-sm text-white font-bold text-lg px-8 py-5 rounded-2xl border border-white/20 flex items-center justify-center gap-2 uppercase tracking-tighter"
          >
            VER DISPONIBILIDADE
          </motion.button>
        </div>
        
        <div className="mt-8 flex items-center justify-center gap-6 text-xs font-bold uppercase tracking-widest text-red-200">
          <div className="flex items-center gap-1">
            <ShieldCheck size={14} />
            <span>Compra Segura</span>
          </div>
          <div className="flex items-center gap-1">
            <ThumbsUp size={14} />
            <span>Garantia de 30 Dias</span>
          </div>
        </div>
      </div>
      
      <p className="mt-8 text-gray-400 text-sm">
        * Promoção válida enquanto durarem os estoques. Restam apenas 14 unidades com desconto.
      </p>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-gray-100 py-12 border-t border-gray-200">
    <div className="max-w-7xl mx-auto px-4 text-center">
      <div className="flex items-center justify-center gap-2 mb-6 opacity-50 grayscale">
        <Newspaper size={24} />
        <h2 className="text-xl font-black tracking-tighter text-gray-900 font-serif italic">
          PORTAL<span className="text-red-600">NOTÍCIAS</span>
        </h2>
      </div>
      <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-500 mb-8">
        <a href="#" className="hover:text-gray-900">Sobre Nós</a>
        <a href="#" className="hover:text-gray-900">Termos de Uso</a>
        <a href="#" className="hover:text-gray-900">Privacidade</a>
        <a href="#" className="hover:text-gray-900">Contato</a>
        <a href="#" className="hover:text-gray-900">Anuncie</a>
      </div>
      <p className="text-xs text-gray-400 max-w-2xl mx-auto leading-relaxed">
        © 2026 Portal Notícias Brasil. Todos os direitos reservados. O conteúdo desta página é de caráter informativo e publicitário. Os resultados podem variar de acordo com o uso e conservação dos utensílios.
      </p>
    </div>
  </footer>
);

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-red-100 selection:text-red-900">
      <Header />
      <main>
        <Headline />
        <Introduction />
        <ProductPresentation />
        <TestDemonstration />
        <TestResults />
        <Benefits />
        <SocialProof />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
