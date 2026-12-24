
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Session } from '../../services/session';

@Component({
  selector: 'app-en-tete',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './en-tete.html',
  styleUrl: './en-tete.css',
})
export class EnTete {
  session = inject(Session);
}
