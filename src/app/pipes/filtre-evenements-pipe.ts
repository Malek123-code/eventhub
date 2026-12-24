
import { Pipe, PipeTransform } from '@angular/core';
import { Evenement, Categorie } from '../modeles/evenement';

@Pipe({
  name: 'filtreEvenements',
  standalone: true
})
export class FiltreEvenementsPipe implements PipeTransform {

  transform(
    evenements: Evenement[],
    recherche: string = '',
    categorie: Categorie | 'toutes' = 'toutes'
  ): Evenement[] {

    const texte = recherche.trim().toLowerCase();

    return evenements.filter(e => {

      const correspondRecherche =
        e.titre.toLowerCase().includes(texte) ||
        e.club.toLowerCase().includes(texte);

      const correspondCategorie =
        categorie === 'toutes' || e.categorie === categorie;

      return correspondRecherche && correspondCategorie;
    });
  }
}
