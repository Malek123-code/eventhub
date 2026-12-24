
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Session } from '../services/session';

export const organisateurGuard: CanActivateFn = () => {

  const session = inject(Session);
  const router = inject(Router);

  if (session.estOrganisateur()) {
    return true;
  }

  if (!session.estConnecte()) {
    return router.createUrlTree(['/connexion'], {
      queryParams: {
        retour: '/organisateur/nouveau'
      }
    });
  }

  return router.createUrlTree(['/liste']);
};
