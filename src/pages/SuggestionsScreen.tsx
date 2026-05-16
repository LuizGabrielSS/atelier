import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, Sparkles, TrendingUp } from "lucide-react";
import { useAppContext } from "../context";
import { Look } from "../services/api";

export default function SuggestionsScreen() {
  const { looks, setSelectedLook } = useAppContext();
  const navigate = useNavigate();

  const handleSelect = (look: Look) => {
    setSelectedLook(look);
    navigate("/detail");
  };

  if (!looks || looks.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-24 text-center">
        <h2 className="font-serif text-[32px] text-on-surface mb-4">Nenhum look encontrado</h2>
        <p className="text-on-surface-variant mb-8">Volte e tente configurar seu estilo novamente.</p>
        <button 
          onClick={() => navigate("/")}
          className="bg-brand-purple text-brand-light px-8 py-3 rounded-full font-sans font-bold text-[12px] uppercase tracking-widest"
        >
          Voltar para Início
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-12">
      <header className="mb-16 border-l border-brand-purple/20 pl-8">
        <p className="font-sans text-[12px] text-brand-purple uppercase tracking-[0.2em] mb-2">Curadoria de IA</p>
        <h1 className="font-serif text-[48px] md:text-[64px] text-on-surface mb-6 leading-tight">Sugestões de Looks</h1>
        <p className="font-sans text-[18px] text-on-surface-variant max-w-2xl leading-relaxed opacity-80">
          Baseado no seu perfil de estilo e contexto atual, nossa rede neural arquitetou as seguintes direções estéticas. Explore a narrativa por trás de cada composição antes de materializar o visual.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Main Result */}
        <motion.article 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="md:col-span-8 bg-surface-variant/20 glass-card p-12 flex flex-col justify-between group hover:border-brand-purple/30 transition-all duration-500 shadow-premium"
        >
          <div>
            <div className="flex justify-between items-start mb-8">
              <div className="flex gap-2">
                <span className="bg-brand-purple/20 text-brand-purple font-sans text-[10px] px-3 py-1 rounded-full uppercase tracking-widest border border-brand-purple/20">
                  {looks[0].nivel_formalidade}
                </span>
                <span className="bg-white/5 text-on-surface-variant font-sans text-[10px] px-3 py-1 rounded-full uppercase tracking-widest border border-white/10">
                  {looks[0].ocasiao}
                </span>
              </div>
              <span className="font-mono text-[12px] text-on-surface-variant/40">01 / {looks.length.toString().padStart(2, '0')}</span>
            </div>
            
            <h2 className="font-serif text-[40px] text-brand-purple mb-8 group-hover:text-brand-blue transition-colors italic">
              {looks[0].nome}
            </h2>
            
            <div className="space-y-6 max-w-xl">
              <p className="font-sans text-[18px] text-on-surface leading-relaxed italic opacity-90">
                "{looks[0].observacoes}"
              </p>
              
              <div className="space-y-4 pt-6 border-t border-white/10">
                <div className="font-sans text-[10px] text-brand-purple uppercase tracking-widest font-bold">Composição</div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    {looks[0].pecas.map((p, i) => (
                      <div key={i} className="text-[13px] text-on-surface-variant flex items-center gap-2">
                        <div className="w-1 h-1 rounded-full bg-brand-purple" />
                        {p.descricao}
                      </div>
                    ))}
                    <div className="text-[13px] text-on-surface-variant flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full bg-brand-purple" />
                      {looks[0].calcado.descricao}
                    </div>
                  </div>
                  <div className="space-y-2">
                    {looks[0].acessorios?.map((a, i) => (
                      <div key={i} className="text-[13px] text-on-surface-variant flex items-center gap-2">
                        <div className="w-1 h-1 rounded-full bg-brand-blue" />
                        {a.descricao}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-4 items-center py-4">
                <div className="font-sans text-[10px] text-on-surface-variant uppercase tracking-widest">Paleta</div>
                <div className="flex gap-2">
                  {looks[0].paleta.map((color, i) => (
                    <div 
                      key={i} 
                      className="w-4 h-4 rounded-full border border-white/10 shadow-sm"
                      title={color}
                      style={{ backgroundColor: color.includes('#') ? color : undefined }} 
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-6">
            <button 
              onClick={() => handleSelect(looks[0])}
              className="bg-brand-purple text-brand-light px-10 py-5 font-sans text-[12px] font-bold uppercase tracking-widest hover:brightness-110 transition-all flex items-center gap-2 group/btn active:scale-95 shadow-glow"
            >
              Visualizar Look Completo
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </motion.article>

        {/* Info Sidebar */}
        <motion.aside 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="md:col-span-4 flex flex-col gap-8"
        >
          <div className="bg-surface-variant/30 p-8 border-l-4 border-brand-purple glass-card">
            <h3 className="font-sans text-[12px] text-brand-purple uppercase tracking-widest mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Análise de Estilo
            </h3>
            <p className="font-sans text-[16px] text-on-surface leading-relaxed">
              Baseado nas suas preferências de <span className="text-brand-purple font-medium italic">{looks[0].estilo}</span>, estas sugestões reforçarão sua identidade visual com precisão editorial.
            </p>
          </div>

          <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/5 shadow-premium group">
            <img 
              alt="Editorial" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 group-hover:scale-105" 
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=2070" 
            />
            <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-surface to-transparent">
              <p className="text-[10px] text-brand-purple uppercase tracking-widest mb-1">Vantage Collection</p>
              <h4 className="font-serif text-lg text-on-surface">Curadoria Digital</h4>
            </div>
          </div>
        </motion.aside>

        {/* Other Results Grid */}
        {looks.slice(1).map((look, index) => (
          <motion.article 
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="md:col-span-6 bg-surface-variant/20 glass-card p-8 border border-white/5 hover:border-brand-purple/30 transition-all duration-500 flex flex-col justify-between"
          >
            <div>
              <div className="mb-6">
                <span className="text-brand-purple font-sans text-[10px] uppercase tracking-widest border-b border-brand-purple/30 pb-1">
                  {look.estilo}
                </span>
                <h2 className="font-serif text-[28px] text-on-surface mt-4 leading-tight">{look.nome}</h2>
              </div>
              
              <div className="mb-6 space-y-2">
                <div className="text-[11px] text-brand-purple uppercase tracking-widest font-bold mb-2">Peças Chave</div>
                {look.pecas.slice(0, 2).map((p, i) => (
                  <div key={i} className="text-[13px] text-on-surface-variant flex items-center gap-2 truncate">
                    <div className="w-1 h-1 rounded-full bg-brand-purple" />
                    {p.descricao}
                  </div>
                ))}
                <div className="text-[13px] text-on-surface-variant flex items-center gap-2 truncate">
                  <div className="w-1 h-1 rounded-full bg-brand-purple" />
                  {look.calcado.descricao}
                </div>
              </div>

              <p className="font-sans text-[14px] text-on-surface-variant mb-8 line-clamp-2 leading-relaxed italic opacity-70">
                {look.observacoes}
              </p>
            </div>
            
            <button 
              onClick={() => handleSelect(look)}
              className="w-full py-4 border border-brand-purple/50 text-brand-purple font-sans text-[11px] font-bold uppercase tracking-widest hover:bg-brand-purple hover:text-brand-light transition-all active:scale-[0.98]"
            >
              Ver Look Completo
            </button>
          </motion.article>
        ))}

        {/* CTA Banner */}
        <article className="md:col-span-12 glass-card p-10 flex flex-col md:flex-row justify-between items-center gap-8 border border-brand-purple/10">
          <div className="flex-1">
            <div className="flex items-center gap-4 mb-3">
              <TrendingUp className="w-5 h-5 text-brand-purple" />
              <h2 className="font-serif text-[24px] text-on-surface">Tendências do Atelier</h2>
            </div>
            <p className="font-sans text-[14px] text-on-surface-variant">Novas composições e peças são adicionadas conforme as estações mudam.</p>
          </div>
          <button className="text-brand-purple hover:text-brand-light hover:bg-brand-purple px-6 py-3 border border-brand-purple rounded-full font-sans text-[11px] font-bold uppercase tracking-widest transition-all">
            Ver Editorial Completo
          </button>
        </article>
      </div>
    </div>
  );
}
