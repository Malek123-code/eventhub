
import { Component, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Evenement } from '../../modeles/evenement';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-carte-evenement',
  standalone: true,
  imports: [DatePipe, RouterLink],
  templateUrl: './carte-evenement.html',
  styleUrl: './carte-evenement.css'
})
export class CarteEvenement {

  evenement = input.required<Evenement>();

  ajouterFavori = output<number>();

  estTermine(): boolean {
    return this.evenement().date < new Date();
  }

  ajouterAuxFavoris(): void {
    this.ajouterFavori.emit(this.evenement().id);
  }
}
