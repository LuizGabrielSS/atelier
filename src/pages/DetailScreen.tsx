import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, Sparkles, Info } from "lucide-react";
import { useAppContext } from "../context";
import { generatePieceImage, LookPiece } from "../services/api";
import { cn } from "../lib/utils";

interface PieceItemProps {
  piece: {
    tipo: string;
    descricao: string;
    motivo: string;
    cor?: string;
  };
  index: number;
}

const PieceItem: React.FC<PieceItemProps> = ({ piece, index }) => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const fetchImage = async () => {
      try {
        const url = await generatePieceImage(piece.descricao);
        if (isMounted) {
          setImageUrl(url);
          setLoading(false);
        }
      } catch (err) {
        console.error("Error fetching piece image:", err);
        if (isMounted) {
          setError(true);
          setLoading(false);
        }
      }
    };
    fetchImage();
    return () => { isMounted = false; };
  }, [piece.descricao]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-card group hover:bg-surface-variant/20 transition-all duration-500 overflow-hidden flex flex-col md:flex-row p-6 gap-8 border border-white/5"
    >
      <div className="w-full md:w-48 aspect-[3/4] rounded-xl bg-surface-variant/40 overflow-hidden border border-white/5 relative group-hover:scale-[1.02] transition-transform duration-700">
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div 
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-4 text-center"
            >
              <div className="w-8 h-8 border-2 border-brand-purple/20 border-t-brand-purple rounded-full animate-spin" />
              <span className="text-[10px] uppercase tracking-widest text-brand-purple/60">Geração de IA...</span>
            </motion.div>
          ) : error ? (
            <div className="absolute inset-0 flex items-center justify-center text-on-surface-variant opacity-50">
              <span className="text-[10px] uppercase tracking-widest">Erro na imagem</span>
            </div>
          ) : (
            <motion.img 
              key="image"
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-1000"
              src={imageUrl || ""}
              alt={piece.descricao}
            />
          )}
        </AnimatePresence>
      </div>

      <div className="flex-grow flex flex-col justify-between py-2">
        <div className="space-y-4">
          <div className="flex justify-between items-start">
            <span className="font-sans text-[10px] text-brand-purple uppercase tracking-[0.2em] font-bold">
              {piece.tipo}
            </span>
            {piece.cor && (
              <div 
                className="w-4 h-4 rounded-full border border-white/10" 
                title={piece.cor} 
                style={{ backgroundColor: piece.cor.includes('#') ? piece.cor : undefined }} 
              />
            )}
          </div>
          <h3 className="font-serif text-[24px] text-on-surface leading-tight">{piece.descricao}</h3>
          <div className="flex gap-2 items-start opacity-70">
            <Info className="w-4 h-4 text-brand-purple shrink-0 mt-1" />
            <p className="font-sans text-[14px] text-on-surface-variant leading-relaxed">
              {piece.motivo}
            </p>
          </div>
        </div>
        
        <div className="mt-8 flex gap-3">
          <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] text-on-surface-variant uppercase tracking-widest">
            Premium Selection
          </span>
          {index === 0 && (
            <span className="px-3 py-1 bg-brand-purple/20 border border-brand-purple/30 rounded-full text-[10px] text-brand-purple uppercase tracking-widest font-bold">
              Key Piece
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function DetailScreen() {
  const { selectedLook } = useAppContext();
  const navigate = useNavigate();

  if (!selectedLook) {
    useEffect(() => {
      navigate("/suggestions");
    }, [navigate]);
    return null;
  }

  // Combine pieces, footware and accessories for mapping
  const allItems: { tipo: string; descricao: string; motivo: string; cor?: string }[] = [
    ...selectedLook.pecas,
    { tipo: "Calçado", descricao: selectedLook.calcado.descricao, motivo: selectedLook.calcado.motivo },
    ...(selectedLook.acessorios || []).map(a => ({ tipo: "Acessório", ...a }))
  ];

  return (
    <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-12 pb-24">
      <header className="mb-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
        <div className="space-y-4">
          <button 
            onClick={() => navigate("/suggestions")}
            className="flex items-center gap-2 font-sans text-[11px] text-on-surface-variant hover:text-brand-purple transition-all uppercase tracking-widest group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Voltar Sugestões
          </button>
          <div className="flex items-center gap-3">
            <span className="font-sans text-[12px] text-brand-purple uppercase tracking-[0.3em] font-bold">Look Detail</span>
            <div className="h-px w-24 bg-brand-purple/20 hidden md:block" />
          </div>
          <h1 className="font-serif text-[48px] md:text-[64px] text-on-surface leading-tight italic">
            {selectedLook.nome}
          </h1>
        </div>
      </header>

      <div className="flex flex-col lg:flex-row gap-16">
        {/* Pieces Grid */}
        <div className="flex-grow space-y-12">
          {allItems.map((item, i) => (
            <PieceItem key={i} piece={item} index={i} />
          ))}
        </div>

        {/* Summary Sidebar */}
        <aside className="w-full lg:w-96 space-y-8">
          <div className="glass-card p-8 space-y-8 border-l-4 border-brand-purple sticky top-32">
            <div>
              <h3 className="font-sans text-[11px] text-brand-purple uppercase tracking-widest mb-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Editorial Note
              </h3>
              <p className="font-sans text-[16px] text-on-surface leading-relaxed opacity-90 italic">
                "{selectedLook.observacoes}"
              </p>
            </div>

            <div className="space-y-4 pt-8 border-t border-white/10">
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-on-surface-variant uppercase tracking-widest">Estilo</span>
                <span className="text-[13px] text-on-surface font-medium">{selectedLook.estilo}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-on-surface-variant uppercase tracking-widest">Contexto</span>
                <span className="text-[13px] text-on-surface font-medium">{selectedLook.ocasiao}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-on-surface-variant uppercase tracking-widest">Formalidade</span>
                <span className="text-[13px] text-on-surface font-medium capitalize">{selectedLook.nivel_formalidade}</span>
              </div>
            </div>

            <div className="pt-8 border-t border-white/10">
              <span className="text-[10px] text-on-surface-variant uppercase tracking-widest block mb-4">Color Story</span>
              <div className="flex flex-wrap gap-3">
                {selectedLook.paleta.map((color, i) => (
                  <div key={i} className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/10 bg-white/5">
                    <div className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: color.includes('#') ? color : undefined }} />
                    <span className="text-[11px] text-on-surface whitespace-nowrap">{color}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
