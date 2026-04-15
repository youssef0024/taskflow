

---

## 🧭 1. Navigation & Routage (React Router)

**Q1 : Usage de `<Navigate />` vs `Maps()`**
* **Réponse :** On utilise le composant **`<Navigate />`** lorsqu'on souhaite déclencher une redirection de manière **déclarative** directement dans le cycle de rendu JSX (par exemple, pour protéger une route si l'utilisateur n'est pas connecté). Le hook `Maps()` est utilisé de manière **impérative** dans des fonctions (gestionnaires d'événements ou `useEffect`).

**Q2 : `Maps(from)` vs `Maps(from, { replace: true })`**
* **Réponse :**
    * **`Maps(from)`** : Ajoute une nouvelle destination à la pile d'historique. L'utilisateur peut revenir à la page précédente via le bouton "Précédent" du navigateur.
    * **`replace: true`** : Remplace l'URL actuelle dans l'historique par la nouvelle. C'est essentiel après une connexion ou une déconnexion pour éviter que l'utilisateur ne revienne par erreur sur les formulaires d'authentification.



**Q5 : `<Link>` vs `<NavLink>`**
* **Réponse :** Bien que les deux permettent de naviguer sans recharger la page, **`<NavLink>`** est spécifiquement conçu pour les menus de navigation. Il injecte automatiquement une classe ou un état `isActive` au lien si son URL correspond à l'adresse actuelle, permettant d'appliquer un style visuel distinct au lien actif.

---

## 📋 2. Gestion des Projets (CRUD & State)

**Q3 : Mise à jour locale (State) vs Re-fetch (API)**
* **Réponse :** On privilégie `setProjects(prev => [...prev, data])` pour :
    * **L'UI Optimiste** : L'interface se met à jour instantanément, offrant une sensation de fluidité (pas de spinner d'attente).
    * **L'économie de ressources** : On évite une requête HTTP `GET` supplémentaire, réduisant la charge réseau et serveur.
    * **L'intégrité** : L'objet `data` renvoyé par le `POST` contient déjà l'ID et les données finales validées par le serveur.

**Q4 : Correction des bugs dans `ProjectDetail.tsx`**
* **Réponse :**
    1.  **Dépendances du `useEffect`** : Il faut passer `[id]` en dépendance pour que le composant recharge les données dès que l'ID dans l'URL change.
    2.  **Sécurité du rendu** : L'accès à `authState.user.name` doit être protégé par un **chaînage optionnel** (`?.`) pour éviter un crash ("undefined error") si l'état de l'utilisateur n'est pas encore chargé.

**Q6 : Composant de formulaire générique (POST/PUT)**
* **Réponse :** Le composant est piloté par ses **props**. En mode **POST**, il reçoit des valeurs vides et une fonction de création. En mode **PUT**, il reçoit les données existantes pour les pré-remplir (Hydratation) et une fonction de mise à jour. Cela respecte le principe **DRY** (Don't Repeat Yourself).

---

## 🌐 3. Communication API (Axios)

**Q7 : Gestion des erreurs réseau**
* **Réponse :** Si le serveur est hors ligne, Axios lève une exception capturée par le bloc `catch`. Grâce à `axios.isAxiosError(err)`, on peut identifier précisément qu'il s'agit d'un problème de connexion et afficher un message d'alerte utilisateur pertinent (ex: "Serveur injoignable").

**Q8 : Axios vs Fetch (Codes d'état HTTP)**
* **Réponse :** C'est une différence majeure :
    * **`fetch`** : Ne considère pas les erreurs 404 ou 500 comme des rejets de promesse (il faut vérifier `res.ok`).
    * **Axios** : Rejette automatiquement la promesse pour tout code de statut hors de la plage **2xx**. Cela simplifie la gestion d'erreur, car toutes les anomalies (réseau ou HTTP) arrivent directement dans le `catch`.