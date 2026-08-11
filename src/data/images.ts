// Banco de imagens do Unsplash usadas no site, organizado por tema.
// Formato: https://images.unsplash.com/photo-{id}
// O componente <UnsplashImage> (src/components/ui/UnsplashImage.tsx) faz fallback
// automático para um placeholder caso alguma foto não possa ser carregada —
// troque estes IDs por fotos reais da obra/equipe do cliente quando disponíveis.
export const UNSPLASH = {
  heroConstruction: "1541888946425-d81bb19240f5",
  craneConstruction: "1486406146926-c627a92ad1ab",
  buildingFacade: "1504307651254-35680f356dfd",
  blueprintsTable: "1503387762-592deb58ef4e",
  officeMeeting: "1523217582562-09d0def993a6",
  teamMeetingHands: "1454165804606-c3d57bc86b40",
  teamLaptops: "1521737604893-d14cc237f11d",
  workspaceOverhead: "1521791136064-7986c2920216",
  desklaptop: "1504328345606-18bbc8c9d7d1",
  steelStructure: "1590959651373-a3db0f38a961",
  hardHatWorker: "1541123437800-1bb1317badc2",
  industrialPlant: "1587293852726-70cdb56c2866",
  warehouseInterior: "1553413077-190083d8ee9c",
  residentialBuilding: "1560518883-ce09059eeffa",
  ruralStructure: "1500937386664-56d1dfef3854",
  cityAerial: "1477959858617-67f85cf4f1df",
  engineerOnSite: "1581092160607-ee22621dd758",
  concreteStructure: "1512917774080-9991f1c4c750",
  officeTower: "1497366754035-f200968a6e72",
  drafting: "1581092334651-ddf26d9a09d0",
  handshake: "1521791055366-0d553872125f",
  portraitMale1: "1560250097-0b93528c311a",
  portraitFemale1: "1580489944761-15a19d654956",
  portraitMale2: "1500648767791-00dcc994a43e",
  portraitFemale2: "1544005313-94ddf0286df2",
} as const;

export type UnsplashKey = keyof typeof UNSPLASH;

export function unsplashUrl(key: UnsplashKey, width = 1600, quality = 80) {
  return `https://images.unsplash.com/photo-${UNSPLASH[key]}?w=${width}&auto=format&fit=crop&q=${quality}`;
}
