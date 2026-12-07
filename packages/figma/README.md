# Package Figma

Ce package centralise les fichiers de tokens Figma et les scripts permettant de récupérer les données depuis l’API Figma afin de les réutiliser ou de les uploader dans le dépôt.

## Récupérer les données Figma

Le script `fetch` télécharge le fichier Figma et ses variables locales. Il reconstruit les fichiers JSON attendus par le package : `primitives.json`, `Light.tokens.json`, `Dark.tokens.json`, `Dimensions.tokens.json` et `Fonts.tokens.json`.

Le script charge automatiquement le fichier `.env` à la racine du dépôt. Configurez-y `FIGMA_API_KEY` (ou `FIGMA_ACCESS_TOKEN`) et, si souhaité, `FIGMA_FILE_KEY`. Les variables déjà présentes dans le shell sont prioritaires.

```sh
npm run figma:fetch
```

Une clé peut également être fournie directement :

```sh
npm run figma:fetch -- --file-key <figma-file-key>
```

Les réponses brutes de l’API sont conservées dans `packages/figma/.cache/`, un dossier ignoré par Git. `--output-dir <path>` permet de choisir un autre dossier pour ces réponses. Ajoutez `--no-variables` pour ne télécharger que le document Figma.

Les fichiers de tokens dans `src/` sont remplacés par les collections récupérées depuis Figma. Le script ne publie pas de changements vers Figma.

## Générer les enums de couleurs React

Après avoir récupéré les tokens, générez les enums `BackgroundColors`, `BorderColors` et `TextColors` utilisés par le package React :

```sh
pnpm generate:interfaces
```

Le script lit `variables/Light.tokens.json` et met à jour les fichiers correspondants dans `packages/react/src/interfaces/`.

## Générer les styles et le thème React

Après la récupération des tokens, `pnpm generate:scss` régénère les variables SCSS et le thème React Native à partir des modes Light et Dark, des dimensions et des polices. `pnpm generate:theme` permet de régénérer uniquement le thème React. Les valeurs de couleurs avec transparence conservent leur canal alpha.

Le thème généré contient les mêmes clés dans les deux modes : la génération échoue si les tokens de couleurs Light et Dark divergent. Les thèmes personnalisés doivent fournir les nouvelles clés sémantiques ajoutées aux exports Figma, notamment `backgroundOverlay` dans chaque mode.
