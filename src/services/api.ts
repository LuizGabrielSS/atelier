import axios from "axios";

// The production API base URL.
const API_BASE_URL = "https://create-look-backend.onrender.com"; 

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export interface LookPiece {
  tipo: string;
  descricao: string;
  cor: string;
  motivo: string;
}

export interface Look {
  nome: string;
  estilo: string;
  ocasiao: string;
  pecas: LookPiece[];
  calcado: {
    descricao: string;
    motivo: string;
  };
  acessorios?: {
    descricao: string;
    motivo: string;
  }[];
  paleta: string[];
  nivel_formalidade: string;
  observacoes: string;
}

export interface AnalizeResponse {
  looks: Look[];
}

export const healthCheck = async () => {
  const response = await api.get("/healthy");
  return response.data;
};

export const generateLooks = async (data: {
  OCCASION: string;
  STYLE: string;
  FAVORITE_COLORS: string;
  AVOID_COLORS: string;
  FORMALITY: string;
  OWNED_PIECES: string;
}) => {
  const response = await api.post<AnalizeResponse>("/analize", data);
  return response.data;
};

export const generatePieceImage = async (description: string): Promise<string> => {
  const response = await api.post("/look", { description }, { responseType: "blob" });
  return URL.createObjectURL(response.data);
};

export default api;
