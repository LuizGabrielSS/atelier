import React, { useState, useEffect, FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { Sparkles, Calendar, Palette, Plus, X, ArrowRight, Ban } from "lucide-react";
import { useAppContext } from "../context";
import { generateLooks, healthCheck } from "../services/api";
import { cn } from "../lib/utils";

export default function HomeScreen() {
  const { setLooks, setIsOnline, isOnline } = useAppContext();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    OCCASION: "",
    STYLE: "",
    FAVORITE_COLORS: [] as string[],
    AVOID_COLORS: [] as string[],
    FORMALITY: "50",
    OWNED_PIECES: [] as string[],
  });

  const [newItem, setNewItem] = useState("");
  const [tempFavColor, setTempFavColor] = useState("#6F78F5");
  const [tempAvoidColor, setTempAvoidColor] = useState("#F52005");

  useEffect(() => {
    const checkHealth = async () => {
      try {
        await healthCheck();
        setIsOnline(true);
      } catch (error) {
        setIsOnline(false);
      }
    };
    checkHealth();
  }, [setIsOnline]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!isOnline) {
      alert("A API está offline no momento. Por favor, tente mais tarde.");
      return;
    }
    setLoading(true);
    try {
      const response = await generateLooks({
        ...formData,
        FAVORITE_COLORS: formData.FAVORITE_COLORS.join(", "),
        AVOID_COLORS: formData.AVOID_COLORS.join(", "),
        OWNED_PIECES: formData.OWNED_PIECES.join(", "),
      });
      setLooks(response.looks);
      navigate("/suggestions");
    } catch (error) {
      console.error("Error generating looks:", error);
      alert("Erro ao gerar looks. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  const addItem = () => {
    if (newItem.trim()) {
      setFormData({ ...formData, OWNED_PIECES: [...formData.OWNED_PIECES, newItem] });
      setNewItem("");
    }
  };

  const removeItem = (index: number) => {
    setFormData({
      ...formData,
      OWNED_PIECES: formData.OWNED_PIECES.filter((_, i) => i !== index),
    });
  };

  const toggleColor = (color: string, type: "FAVORITE_COLORS" | "AVOID_COLORS") => {
    const current = formData[type];
    if (current.includes(color)) {
      setFormData({ ...formData, [type]: current.filter((c) => c !== color) });
    } else {
      setFormData({ ...formData, [type]: [...current, color] });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-12 flex flex-col lg:flex-row gap-16 items-start">
      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="lg:w-1/2 lg:sticky lg:top-32"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-purple/20 border border-brand-purple/30 rounded-full mb-8">
          <Sparkles className="w-4 h-4 text-brand-purple" />
          <span className="font-mono text-[11px] text-brand-purple uppercase tracking-widest font-semibold">
            AI-Powered Fashion Engine
          </span>
        </div>
        <h1 className="font-serif text-[48px] md:text-[64px] text-on-surface mb-8 leading-tight">
          Seu Estilo, <br />
          <span className="text-brand-purple italic font-medium">Refinado por IA</span>
        </h1>
        <p className="font-sans text-[18px] text-on-surface-variant max-w-lg mb-12 leading-relaxed opacity-80">
          Transformamos sua visão em realidade editorial. Defina sua ocasião, preferências e essência para que nosso motor de design crie composições exclusivas e de alta-costura digital.
        </p>
      </motion.div>

      {/* Form Section */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="lg:w-1/2 w-full"
      >
        <div className="glass-card rounded-2xl p-8 md:p-12 shadow-premium relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-brand-purple/20 blur-[100px] pointer-events-none" />
          
          <div className="mb-12 border-b border-white/10 pb-6 flex justify-between items-end">
            <h2 className="font-serif text-[28px] text-on-surface">Configurador de Estilo</h2>
            <span className="font-mono text-[11px] text-brand-purple tracking-widest">STEP 01 / 01</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-10 relative">
            {/* Occasion */}
            <div className="space-y-4">
              <label className="font-sans text-[11px] text-on-surface-variant block uppercase tracking-widest">Ocasião</label>
              <div className="relative group">
                <input 
                  required
                  className="w-full bg-surface-variant/40 border border-white/10 rounded-lg py-4 px-5 text-on-surface transition-all outline-none focus:border-brand-purple/50 focus:ring-1 focus:ring-brand-purple/30"
                  placeholder="Ex: Jantar de gala, Reunião de negócios..."
                  value={formData.OCCASION}
                  onChange={(e) => setFormData({ ...formData, OCCASION: e.target.value })}
                />
                <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant/50 group-focus-within:text-brand-purple transition-colors" />
              </div>
            </div>

            {/* Style */}
            <div className="space-y-4">
              <label className="font-sans text-[11px] text-on-surface-variant block uppercase tracking-widest">Estilo Desejado</label>
              <div className="relative group">
                <input 
                  required
                  className="w-full bg-surface-variant/40 border border-white/10 rounded-lg py-4 px-5 text-on-surface transition-all outline-none focus:border-brand-purple/50 focus:ring-1 focus:ring-brand-purple/30"
                  placeholder="Ex: Minimalista Chic, Grunge Moderno..."
                  value={formData.STYLE}
                  onChange={(e) => setFormData({ ...formData, STYLE: e.target.value })}
                />
                <Palette className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant/50 group-focus-within:text-brand-purple transition-colors" />
              </div>
            </div>

            {/* Colors */}
            <div className="grid md:grid-cols-2 gap-10">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="font-sans text-[11px] text-on-surface-variant uppercase tracking-widest">Cores Favoritas</label>
                  {formData.FAVORITE_COLORS.length > 0 && (
                    <button 
                      type="button" 
                      onClick={() => setFormData({ ...formData, FAVORITE_COLORS: [] })}
                      className="text-[10px] text-brand-purple hover:text-white transition-colors uppercase tracking-tighter"
                    >
                      Limpar
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap gap-3">
                  {formData.FAVORITE_COLORS.map((color) => (
                    <div 
                      key={color} 
                      className="w-8 h-8 rounded-full border border-white/20 relative group cursor-pointer"
                      style={{ backgroundColor: color }}
                      onClick={() => toggleColor(color, "FAVORITE_COLORS")}
                    >
                      <X className="absolute inset-0 m-auto w-3 h-3 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  ))}
                  <div className="flex items-center gap-3">
                    <div 
                      className="relative w-10 h-10 rounded-full border border-white/20 flex items-center justify-center cursor-pointer hover:bg-white/5 transition-colors overflow-hidden"
                      style={{ backgroundColor: tempFavColor }}
                    >
                      <input 
                        type="color" 
                        className="absolute inset-0 opacity-0 cursor-pointer scale-[5]"
                        value={tempFavColor}
                        onChange={(e) => setTempFavColor(e.target.value)}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleColor(tempFavColor, "FAVORITE_COLORS")}
                      className="w-10 h-10 rounded-full bg-brand-purple/20 border border-brand-purple/30 flex items-center justify-center text-brand-purple hover:bg-brand-purple hover:text-white transition-all active:scale-95"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="font-sans text-[11px] text-on-surface-variant uppercase tracking-widest">Evitar Cores</label>
                  {formData.AVOID_COLORS.length > 0 && (
                    <button 
                      type="button" 
                      onClick={() => setFormData({ ...formData, AVOID_COLORS: [] })}
                      className="text-[10px] text-brand-red hover:text-white transition-colors uppercase tracking-tighter"
                    >
                      Limpar
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap gap-3">
                  {formData.AVOID_COLORS.map((color) => (
                    <div 
                      key={color} 
                      className="w-8 h-8 rounded-full border border-white/20 relative group cursor-pointer"
                      style={{ backgroundColor: color }}
                      onClick={() => toggleColor(color, "AVOID_COLORS")}
                    >
                      <X className="absolute inset-0 m-auto w-3 h-3 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  ))}
                  <div className="flex items-center gap-3">
                    <div 
                      className="relative w-10 h-10 rounded-full border border-white/20 flex items-center justify-center cursor-pointer hover:bg-white/5 transition-colors overflow-hidden"
                      style={{ backgroundColor: tempAvoidColor }}
                    >
                      <input 
                        type="color" 
                        className="absolute inset-0 opacity-0 cursor-pointer scale-[5]"
                        value={tempAvoidColor}
                        onChange={(e) => setTempAvoidColor(e.target.value)}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleColor(tempAvoidColor, "AVOID_COLORS")}
                      className="w-10 h-10 rounded-full bg-brand-red/20 border border-brand-red/30 flex items-center justify-center text-brand-red hover:bg-brand-red hover:text-white transition-all active:scale-95"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Formality */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="font-sans text-[11px] text-on-surface-variant uppercase tracking-widest">Nível de Formalidade</label>
                <span className="font-mono text-[12px] text-brand-purple font-semibold">
                  {parseInt(formData.FORMALITY) > 75 ? "ALTA" : parseInt(formData.FORMALITY) < 25 ? "BAIXA" : "BALANCED"}
                </span>
              </div>
              <input 
                type="range"
                className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-brand-purple"
                min="0"
                max="100"
                value={formData.FORMALITY}
                onChange={(e) => setFormData({ ...formData, FORMALITY: e.target.value })}
              />
              <div className="flex justify-between font-mono text-[10px] text-on-surface-variant/40 tracking-tighter uppercase">
                <span>Low-Key</span>
                <span>Editorial</span>
              </div>
            </div>

            {/* Owned Items */}
            <div className="space-y-4">
              <label className="font-sans text-[11px] text-on-surface-variant block uppercase tracking-widest">Peças que você possui</label>
              <div className="p-4 bg-surface-variant/40 border border-white/10 rounded-lg min-h-[100px] flex flex-wrap gap-2 items-start">
                {formData.OWNED_PIECES.map((item, idx) => (
                  <span key={idx} className="bg-white/10 text-on-surface border border-white/5 px-3 py-1 rounded-full text-[13px] flex items-center gap-2">
                    {item}
                    <X className="w-3 h-3 cursor-pointer hover:text-brand-red transition-colors" onClick={() => removeItem(idx)} />
                  </span>
                ))}
                <div className="flex-grow flex items-center gap-2">
                  <input 
                    className="bg-transparent border-none focus:ring-0 text-on-surface text-[13px] py-1 placeholder:text-on-surface-variant/30 flex-grow"
                    placeholder="Adicionar item..."
                    value={newItem}
                    onChange={(e) => setNewItem(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addItem())}
                  />
                  <Plus className="w-4 h-4 text-brand-purple cursor-pointer" onClick={addItem} />
                </div>
              </div>
            </div>

            <button 
              disabled={loading || !isOnline}
              className="w-full bg-brand-purple text-brand-light py-5 rounded-full font-serif text-[16px] tracking-widest flex items-center justify-center gap-3 hover:brightness-110 shadow-glow transition-all active:scale-[0.98] mt-8 disabled:opacity-50 disabled:cursor-not-allowed group"
            >
              {loading ? (
                <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  GERAR OUTFIT AI
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
