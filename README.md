
## 🎯 Objectif

Ce projet est un **exercice personnel** visant à approfondir ma maîtrise de mes stacks (Django, NestJS, Angular, PostgreSQL).  
Chaque nouveau projet contient des améliorations de ce qui n'allait pas sur le précédent.

Il ne s'agit pas d'un produit fini, mais d'un **terrain d'expérimentation** pour tester des idées, des architectures, et des patterns.
## 📖 Contexte

Ce projet est le **corollaire** d'une architecture hybride plus large, dont le projet phare est un site vitrine pour un dépanneur informatique.  
https://github.com/lucianorakotoarivony-netizen/Haja-dep-pc-API
https://github.com/lucianorakotoarivony-netizen/Haja-dep-pc-admin
https://github.com/lucianorakotoarivony-netizen/Haja-dep-pc-front

L'objectif initial était de faire cohabiter **Django Admin** et **NestJS** sur une base de données unique, sans conflit.

Après avoir prouvé la viabilité de cette approche sur un site public, ce prototype explore la même architecture sur un outil interne plus complexe : un gestionnaire de tickets avec workflow d'état et permissions RBAC.

Ce prototype explore une architecture où **Django** et **NestJS** cohabitent sur une base de données unique, sans jamais entrer en conflit.  
Chaque framework a un rôle strict :

- **Django** : Gestion des utilisateurs, authentification (JWT), back-office d'administration.
- **NestJS** : API métier, logique de workflow, permissions.
- **Angular** : Interface utilisateur, dashboard, tableau de bord.
- **PostgreSQL** : Source unique de vérité, avec contraintes et politiques d'accès.

## 🧱 Stack Technique

| Composant | Technologie |
|-----------|-------------|
| **Backend Admin** | Django + Django REST Framework |
| **Backend API** | NestJS + Prisma |
| **Frontend** | Angular 19+ |
| **Base de données** | PostgreSQL |
| **Conteneurisation** | Docker + Docker Compose |
| **Authentification** | JWT (RS256) — Django signe, NestJS vérifie |

