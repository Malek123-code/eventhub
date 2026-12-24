
import { Evenement } from '../modeles/evenement';

export const EVENEMENTS_INITIAUX: Evenement[] = [

  {
    id: 1,
    titre: 'Atelier Arduino et Robotique',
    description: 'Initiation à la programmation Arduino et à la création de robots.',
    categorie: 'atelier',
    club: 'Club Robotique',
    date: new Date('2027-01-15T14:00:00'),
    lieu: 'ISET Radès',
    capacite: 30,
    placesReservees: 15,
    gratuit: true
  },

  {
    id: 2,
    titre: 'Conférence sur la cybersécurité',
    description: 'Découverte des menaces informatiques et des méthodes de protection.',
    categorie: 'conference',
    club: 'Club Informatique',
    date: new Date('2027-01-20T10:00:00'),
    lieu: 'Amphithéâtre ISET Radès',
    capacite: 100,
    placesReservees: 100,
    gratuit: true
  },

  {
    id: 3,
    titre: 'Compétition de programmation',
    description: 'Un concours de programmation entre les étudiants.',
    categorie: 'competition',
    club: 'Club Informatique',
    date: new Date('2027-02-05T09:00:00'),
    lieu: 'Salle informatique',
    capacite: 40,
    placesReservees: 39,
    gratuit: true
  },

  {
    id: 4,
    titre: 'Sortie universitaire à Sidi Bou Saïd',
    description: 'Une journée de découverte et de partage entre étudiants.',
    categorie: 'sortie',
    club: 'Club Culturel',
    date: new Date('2027-02-12T08:00:00'),
    lieu: 'Sidi Bou Saïd',
    capacite: 35,
    placesReservees: 20,
    gratuit: false
  },

  {
    id: 5,
    titre: 'Atelier Développement Web',
    description: 'Apprentissage des bases du développement web avec Angular.',
    categorie: 'atelier',
    club: 'Club Développement',
    date: new Date('2027-02-18T13:00:00'),
    lieu: 'Laboratoire informatique',
    capacite: 25,
    placesReservees: 10,
    gratuit: true
  },

  {
    id: 6,
    titre: 'Conférence Intelligence Artificielle',
    description: 'Présentation des applications de l’intelligence artificielle.',
    categorie: 'conference',
    club: 'Club Innovation',
    date: new Date('2027-03-01T11:00:00'),
    lieu: 'Salle des conférences',
    capacite: 80,
    placesReservees: 45,
    gratuit: false
  },

  {
    id: 7,
    titre: 'Tournoi de jeux vidéo',
    description: 'Compétition amicale entre les étudiants.',
    categorie: 'competition',
    club: 'Club Gaming',
    date: new Date('2026-11-15T14:00:00'),
    lieu: 'ISET Radès',
    capacite: 50,
    placesReservees: 32,
    gratuit: true
  },

  {
    id: 8,
    titre: 'Sortie découverte de Tunis',
    description: 'Visite culturelle des lieux historiques de Tunis.',
    categorie: 'sortie',
    club: 'Club Culturel',
    date: new Date('2027-03-10T08:00:00'),
    lieu: 'Centre-ville de Tunis',
    capacite: 30,
    placesReservees: 12,
    gratuit: false
  }

];
