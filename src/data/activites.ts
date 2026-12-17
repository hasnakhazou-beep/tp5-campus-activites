export type Activite = {
  id: string;
  titre: string;
  categorie: string;
  lieu: string;
  description: string;
  capacite: number;
  inscrits: number;
};

export const activites: Activite[] = [
  {
    id: 'a1',
    titre: 'Atelier Expo',
    categorie: 'Atelier',
    lieu: 'Salle 1',
    description: 'Découverte de Expo et React Native.',
    capacite: 12,
    inscrits: 9,
  },
  {
    id: 'a2',
    titre: 'Initiation Git',
    categorie: 'Atelier',
    lieu: 'Salle 2',
    description: 'Introduction à Git et GitHub.',
    capacite: 18,
    inscrits: 18,
  },
  {
    id: 'a3',
    titre: 'Conférence IA',
    categorie: 'Conférence',
    lieu: 'Amphithéâtre',
    description: 'Présentation des applications de l’intelligence artificielle.',
    capacite: 60,
    inscrits: 45,
  },
  {
    id: 'a4',
    titre: 'Visite laboratoire',
    categorie: 'Visite',
    lieu: 'Laboratoire',
    description: 'Découverte des équipements du laboratoire.',
    capacite: 15,
    inscrits: 12,
  },
  {
    id: 'a5',
    titre: 'UX mobile',
    categorie: 'Atelier',
    lieu: 'Salle 3',
    description: 'Initiation à la conception UX mobile.',
    capacite: 20,
    inscrits: 11,
  },
  {
    id: 'a6',
    titre: 'Forum stages',
    categorie: 'Forum',
    lieu: 'Hall principal',
    description: 'Rencontre avec des entreprises pour les stages.',
    capacite: 80,
    inscrits: 70,
  },
];