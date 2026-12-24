
import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';

@Pipe({
  name: 'triEvenements',
  standalone: true,
  pure: true
})
export class TriEvenementsPipe implements PipeTransform {

  transform(
    evenements: Evenement[],
    critere: 'date' | 'places' = 'date',
    ordre: 'asc' | 'desc' = 'asc'
  ): Evenement[] {

    return [...evenements].sort((a, b) => {

      let comparaison: number;

      if (critere === 'date') {
        comparaison =
          new Date(a.date).getTime() -
          new Date(b.date).getTime();
      } else {
        const placesA = a.capacite - a.placesReservees;
        const placesB = b.capacite - b.placesReservees;
        comparaison = placesA - placesB;
      }

      return ordre === 'asc' ? comparaison : -comparaison;
    });
  }
}
