

---

## 🛑 Partie 1 : Sécurité XSS et Injection
**Q1 : Comportement de React face aux chaînes de caractères.**
Le script ne s'exécute pas. Par défaut, React applique un **échappement automatique** des données. Il traite le contenu comme du texte brut (string) et non comme du code HTML, ce qui neutralise les balises `<script>` et prévient les injections XSS.

**Q2 : Impact de `dangerouslySetInnerHTML`.**
Le script s'exécute et l'alerte apparaît. Cet attribut désactive la protection native de React en forçant l'injection de HTML brut dans le DOM. C'est une faille de sécurité majeure si la source de la donnée n'est pas rigoureusement nettoyée.

---

## 🔑 Partie 2 : Authentification JWT
**Q3 : Vérification du Header d'autorisation.**
Dans l'onglet **Network**, on observe bien le header `Authorization: Bearer [TOKEN]`. Cela confirme que l'intercepteur Axios injecte dynamiquement le jeton stocké dans le state pour chaque requête sortante vers l'API.

**Q4 : Sécurité du stockage (State vs LocalStorage).**
Stocker le token en mémoire (State) est plus sûr : le `localStorage` est persistant et accessible par n'importe quel script JavaScript malveillant (XSS). En mémoire, le token disparaît au rafraîchissement de la page, limitant ainsi la fenêtre d'exposition.

---

## ⚙️ Partie 3 : Redux Toolkit (RTK)
**Q5 : Évolution vers `createSlice`.**
Le code est plus concis et lisible. RTK élimine le besoin de définir manuellement des constantes d'actions et des structures `switch/case`. L'utilisation d'**Immer.js** en interne permet de modifier le state de manière "pseudo-mutable" (ex: `state.value = x`), tout en garantissant l'immuabilité réelle en arrière-plan.

---

## ⚡ Partie 4 : Optimisation des Performances
**Q6 : Analyse des rendus inutiles.**
Initialement, le basculement de la sidebar provoque le re-rendu de l'intégralité du Dashboard. Le composant `MainContent` (qui affiche les projets) ne devrait pas se re-rendre, car les données qu'il traite sont indépendantes de l'état "ouvert/fermé" de la barre latérale.

**Q7 : Fonctionnement de `React.memo`.**
`MainContent` ne se re-rend plus car `React.memo` mémorise le dernier rendu. Il effectue une **comparaison superficielle** (*shallow comparison*) des props : si celles-ci n'ont pas changé d'une itération à l'autre, React réutilise le rendu précédent au lieu d'en générer un nouveau.

**Q8 : `useMemo` vs `useCallback`.**
* **`useMemo`** : Conserve le **résultat** d'un calcul coûteux pour éviter de le recalculer à chaque rendu.
* **`useCallback`** : Conserve la **référence** d'une fonction. On l'utilise pour éviter que des composants enfants (mémorisés avec `React.memo`) ne se re-rendent inutilement parce qu'une fonction a été recréée en mémoire.

---

## 📊 Partie 6 : Analyse avec React Profiler
**Q10 : Diagnostic de performance.**
Grâce au Profiler, on constate une nette amélioration :
* **Ciblage** : Seuls les composants liés à l'état modifié (ex: `Sidebar`) apparaissent en couleur dans le graphe de rendu.
* **Vitesse** : Les temps de rendu tombent sous le seuil de **1ms**.
* **Efficacité** : Les composants optimisés sont marqués comme "Did not render", prouvant que les optimisations (`memo`, `useCallback`) bloquent efficacement les cycles de rendu superflus.