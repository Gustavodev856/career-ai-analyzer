// src/lib/mockAI.ts
export const runMockAnalysis = (goal: string) => {
  return {
    score: Math.floor(Math.random() * (90 - 65 + 1)) + 65,
    strengths: [
      "Arquitetura de componentes limpa e modular",
      "Uso de tecnologias modernas (React + TypeScript)",
      "Presença ativa no ecossistema de desenvolvimento",
      "Clareza na exposição de experiências passadas"
    ],
    gaps: [
      `Falta de projetos de larga escala com ${goal}`,
      "Pouca evidência de testes automatizados nos repositórios",
      "Headline do LinkedIn não contém palavras-chave buscadas por recrutadores",
      "Ausência de artigos ou posts técnicos sobre a área"
    ],
    roadmap: [
      { step: "Fase 1", task: `Refatorar um projeto antigo aplicando SOLID e Design Patterns para ${goal}.` },
      { step: "Fase 2", task: "Otimizar o SEO do LinkedIn: Ajustar o 'Sobre' e adicionar Competências técnicas." },
      { step: "Fase 3", task: "Contribuir em um projeto Open Source ou criar um Case de Estudo detalhado." },
      { step: "Fase 4", task: "Simular entrevistas técnicas focadas em live coding e System Design." }
    ]
  };
};