import api from "./api";

const detectLanguage = async (sessionId: number) => {
  const response = await api.post(`/sessions/${sessionId}/classify`);

  return response.data as any[];
};

const transcribeSession = async (sessionId: number) => {
  const response = await api.post(`/sessions/${sessionId}/transcribe`);

  return response.data as any[];
};

export { detectLanguage, transcribeSession };
