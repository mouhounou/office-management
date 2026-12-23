# Mode démo

Faux utilisateurs, faux cours, fausses demandes et faux super admin, pour parcourir tout le
design sans API ni MongoDB.

```bash
cd user  && npm install && npm run dev:demo    # site : http://localhost:8080
cd admin && npm install && npm run dev:demo    # back-office : http://localhost:5173
```

Le bandeau en bas de l'écran ouvre un compte fictif en un clic. On peut aussi passer par
l'écran de connexion, avec n'importe quel mot de passe :

| Où | Email | Compte |
| --- | --- | --- |
| Back-office | `superadmin@demo.example` | Super admin (rôle Administrateur, tous les droits) |
| Back-office | `editeur@demo.example` | Éditeur |
| Back-office | `lecteur@demo.example` | Lecteur |
| Espace client | `candidat@demo.example` | Candidat |
| Espace client | `entreprise@demo.example` | Entreprise |

- Les modifications restent en mémoire et disparaissent au rechargement ; le site et le
  back-office ne partagent pas leurs modifications.
- Ces comptes n'existent que dans cette fausse API : ils ne sont ni en base, ni connus de
  `backend/`. `npm run dev` et `npm run build` n'embarquent pas ce code.
- Ne mettez jamais en ligne un build fait avec `--mode demo`.

`content.ts` : cours, articles, offres. `people.ts` : personnes et dossiers. `api.ts` : réponses.
