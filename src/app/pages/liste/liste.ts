
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Evenements } from '../../services/evenements';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';

import { FiltreEvenementsPipe } from '../../pipes/filtre-evenements-pipe';
import { TriEvenementsPipe } from '../../pipes/tri-evenements-pipe';

import { Categorie } from '../../modeles/evenement';

@Component({
  selector: 'app-liste',
  standalone: true,
  imports: [
    FormsModule,
    CarteEvenement,
    FiltreEvenementsPipe,
    TriEvenementsPipe
  ],
  templateUrl: './liste.html',
  styleUrl: './liste.css'
})
export class Liste {

  private serviceEvenements = inject(Evenements);

  evenements = this.serviceEvenements.evenements;

  favoris = signal<number[]>([]);

  recherche = '';

  categorie: Categorie | 'toutes' = 'toutes';

  critereTri: 'date' | 'places' = 'date';

  ordreTri: 'asc' | 'desc' = 'asc';

  ajouterFavori(id: number): void {
    if (!this.favoris().includes(id)) {
      this.favoris.update(liste => [...liste, id]);
    }
  }
}
