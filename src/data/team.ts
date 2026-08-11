import type { UnsplashKey } from "./images";

export const TEAM = [
  {
    name: "Eng. Civil [Nome do Fundador]",
    title: "Diretor Técnico · CREA-RS nº 000000",
    specialty: "Estruturas e Fundações",
    photo: "portraitMale1" as UnsplashKey,
  },
  {
    name: "Eng.ª Civil [Nome]",
    title: "Gerente de Projetos · CREA-RS nº 000000",
    specialty: "Projetos Complementares",
    photo: "portraitFemale1" as UnsplashKey,
  },
  {
    name: "Eng. de Segurança [Nome]",
    title: "Consultoria e Laudos · CREA-RS nº 000000",
    specialty: "Laudos e Perícias",
    photo: "portraitMale2" as UnsplashKey,
  },
  {
    name: "Eng.ª Civil [Nome]",
    title: "Gerenciamento de Obras · CREA-RS nº 000000",
    specialty: "Planejamento e Fiscalização",
    photo: "portraitFemale2" as UnsplashKey,
  },
] as const;
