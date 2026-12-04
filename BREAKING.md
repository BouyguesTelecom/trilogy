# Breaking changes

Comparaison entre l’ancienne bibliothèque Trilogy et la version actuelle. Les versions intermédiaires ne sont pas prises en compte. Les changements HTML et CSS concernent le Web.

## Alert

| Élément              | Avant                                                                            | Maintenant                                                                                                |
| -------------------- | -------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Titre et description | `title`, `description`                                                           | Inchangés.                                                                                                |
| Icône                | `iconName` et icône par défaut                                                   | `icon` accepte un nœud React ; aucune icône par défaut.                                                   |
| Statut               | `INFO`, `SUCCESS`, `WARNING`, `ERROR`                                            | `information`, `success`, `warning`, `error`.                                                             |
| Visibilité           | `display`                                                                        | Conditionner le rendu de `Alert`.                                                                         |
| Autres props         | `banner`, `toaster`, `onClick`                                                   | Plus disponibles sur `Alert`.                                                                             |
| `markup`             | Choisit la balise du titre                                                       | Utiliser `markupTitle` ; `markupDescription` choisit celle de la description. La racine est un `div`.     |
| Structure HTML       | Icône `.alert-icon` et contenu `.body`                                           | Icône fournie par `icon` et contenu `.alert-content`, seulement si `title` ou `description` est présent.  |
| Classes CSS          | `.has-body`, `.is-info`, `.is-success`, `.is-warning`, `.is-error`, `.is-banner` | `.alert--information`, `.alert--success`, `.alert--warning`, `.alert--error`. Adapter les sélecteurs CSS. |
| Toaster              | `ToasterAlertProvider`                                                           | Plus exporté.                                                                                             |

Le balisage et les classes typographiques ont également changé : vérifier les styles personnalisés après migration.

## Accordion

| Élément           | Avant                                                                            | Maintenant                                                                                                                     |
| ----------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Clic sur l’item   | `onClick` accepte un événement souris, tactile ou un objet avec `target`.        | `onClick` reçoit un événement souris sur Web ou une pression sur Native ; adapter les types personnalisés si nécessaire.       |
| Ouverture         | `open` transmis à l’item                                                         | `open` est contrôlé ; utiliser `defaultOpen` pour l’état initial non contrôlé.                                                 |
| Composition       | `AccordionHeader` et `AccordionBody` pouvaient être rendus seuls.                | Ils doivent être placés dans un `AccordionItem`.                                                                               |
| Icône             | Flèche intégrée par défaut.                                                      | Fournir une icône avec `AccordionHeader.expandIcon`.                                                                           |
| Identifiants      | L’item générait un `id` et l’utilisait comme `testId` par défaut.                | Fournir `testId` explicitement ; le header et le body reçoivent des IDs générés pour leur liaison.                             |
| Désactivation Web | `aria-disabled` sur `<details>`.                                                 | `data-disabled` sur `<details>` et `aria-disabled` sur `<summary>`.                                                            |
| Structure Web     | Classes `.accordion`, `.accordion-item`, `.accordion-header`, `.accordion-body`. | Structure et classes principales conservées ; `hidden` sur le body fermé et `.accordion-header-icon` pour l’icône optionnelle. |
| Clic dans le body | Propagation arrêtée.                                                             | Le clic se propage.                                                                                                            |
| Native            | Ouverture animée et flèche automatique.                                          | Pas de cette animation ; icône optionnelle et header accessible comme bouton.                                                  |
| Imports profonds  | Header et body sous `item`.                                                      | Chemins modifiés ; privilégier les exports publics.                                                                            |

Les exports principaux `Accordion`, `AccordionItem`, `AccordionHeader` et `AccordionBody` restent disponibles.

## Badge

| Élément                         | Avant                                                                              | Maintenant                                                                                |
| ------------------------------- | ---------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `position`                      | Position du badge sur Web et Native.                                               | Renommé `placement` ; les quatre valeurs sont conservées.                                 |
| `status`, `variant`, `inverted` | Options visuelles du badge.                                                        | Non disponibles ; `background` et `size` ont un contrat différent.                        |
| `onClick`                       | Badge cliquable en `span` sur Web.                                                 | Badge interactif en `button` sur Web ; la ref pointe vers ce bouton.                      |
| HTML et classes                 | `.badge-container` lorsque des enfants sont fournis, `.badge-icon` pour le statut. | `.badge-container` conservé avec enfants ; les classes de statut et les styles diffèrent. |

`label` accepte désormais un nœud React et `children` désigne l’élément entouré par le badge.

## Breadcrumb

| Élément                | Avant                                                      | Maintenant                                                                                                                                         |
| ---------------------- | ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `BreadcrumbItem.to`    | Destination du routeur sur Web et de `Linking` sur Native. | Utiliser `href` ; avec `routerLink`, il est transmis comme `to` sur Web.                                                                           |
| Item actif avec `href` | Sur Web, texte dans le cas standard.                       | Reste un lien si `href` est fourni.                                                                                                                |
| HTML Web               | `BreadcrumbItem` rend le `<li>`.                           | `Breadcrumb` rend le `<li>` ; l’item rend un lien, un bouton pour une action sans destination, ou un `<span>`. Adapter les sélecteurs et les refs. |
| Classes                | `.breadcrumb` sur la navigation, `.link` sur les liens.    | Ajout de `.breadcrumb-list`, `.breadcrumb-item`, `.breadcrumb-item--active` et `.breadcrumb-separator`.                                            |
| Séparateur             | Flèche CSS sur Web, icône sur Native.                      | `›` par défaut, personnalisable ou masquable avec `separator`.                                                                                     |
| Nom accessible         | Libellé Web issu des traductions.                          | « Breadcrumb » par défaut ; utiliser `accessibilityLabel` pour le traduire.                                                                        |
| Ref Native de l’item   | `TouchableOpacity`.                                        | `Text` ou composant routeur.                                                                                                                       |

Les exports principaux `Breadcrumb` et `BreadcrumbItem` restent disponibles.
