// -------- GÊNERO --------
export const GENERO_OPTIONS = [
  'Feminino',
  'Masculino',
  'Outro',
  'Prefiro não responder',
] as const;

export type Genero = (typeof GENERO_OPTIONS)[number];
// equivale a: 'Feminino' | 'Masculino' | 'Outro' | 'Prefiro não responder'
