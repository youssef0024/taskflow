

---

## ⚡ Présentation du Template
Ce template propose une configuration minimale et performante pour React avec **Vite**, incluant le support du **HMR** (Hot Module Replacement) et des règles de qualité de code via **ESLint**.

### **Plugins React disponibles**
Deux options s'offrent à vous pour gérer le rafraîchissement rapide (Fast Refresh) :
* **Babel** : Configuré via `@vitejs/plugin-react`.
* **SWC** : Configuré via `@vitejs/plugin-react-swc`. C'est une alternative ultra-rapide écrite en Rust.

> **Note sur le React Compiler** : Par souci de performance lors du développement et du build, le nouveau compilateur de React n'est pas activé par défaut.

---

## 🛠️ Optimisation de la configuration ESLint
Pour un projet destiné à la **production**, il est recommandé de renforcer l'analyse statique en activant les règles tenant compte des types (Type-aware linting).

### **1. Activation de l'analyse typée**
Modifiez votre fichier de configuration pour remplacer les règles recommandées de base par des versions plus strictes :

```javascript
// eslint.config.js
export default defineConfig([
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      tseslint.configs.recommendedTypeChecked, // Recommandé
      // tseslint.configs.strictTypeChecked,    // Pour plus de rigueur
      // tseslint.configs.stylisticTypeChecked, // Pour le style de code
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
])
```

### **2. Plugins spécifiques à React**
Pour une détection optimale des erreurs liées à l'écosystème React (Hooks, accessibilité, DOM), vous pouvez intégrer les plugins suivants :

* **`eslint-plugin-react-x`** : Analyse la logique React.
* **`eslint-plugin-react-dom`** : Analyse les interactions avec le DOM.

**Installation & Configuration :**
```javascript
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      reactX.configs['recommended-typescript'],
      reactDom.configs.recommended,
    ],
    // ... languageOptions identiques
  },
])
```

---

### 💡 Pourquoi faire ces modifications ?
1.  **Sécurité** : L'analyse typée (`Type-aware`) permet à ESLint de comprendre les types TypeScript pour détecter des bugs impossibles à voir avec un linter standard.
2.  **Productivité** : Les plugins React spécifiques vous alertent immédiatement en cas de mauvaise utilisation des APIs (ex: dépendances de `useEffect` manquantes).