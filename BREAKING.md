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

## Button

| Élément                        | Avant                                                                                                     | Maintenant                                                                                                                               |
| ------------------------------ | --------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `variant`                      | Valeurs `PRIMARY`, `SECONDARY`, `GHOST`, `CONVERSION`.                                                    | Valeurs en minuscules : `primary`, `secondary`, `ghost`, `conversion`.                                                                   |
| `iconName`                     | Affiche une icône dans le bouton.                                                                         | Plus disponible ; passer un nœud d’icône dans `children`.                                                                                |
| `fullwidth`                    | Prop en minuscules, avec styles Web et Native.                                                            | Renommée `fullWidth` ; ajoute une classe Web, sans style pleine largeur intégré, et n’a pas d’effet sur Native.                          |
| `loading`                      | Style de chargement sur Web ; indicateur et désactivation sur Native.                                     | Ajoute seulement `.loading` sur Web, sans style intégré ni blocage ; aucun effet sur Native.                                             |
| `onClick` Web                  | Le bouton arrêtait la propagation.                                                                        | L’événement se propage ; le consommateur peut appeler `stopPropagation()`.                                                               |
| Bouton désactivé avec lien Web | `aria-disabled` sur le lien.                                                                              | Le lien reçoit aussi `tabIndex=-1` et son activation est bloquée.                                                                        |
| Ref et identifiant Native      | Ref vers `TouchableOpacity` ; `testId` déduit du texte si absent.                                         | Ref vers `Pressable` ; `testId` doit être fourni explicitement.                                                                          |
| Classes Web                    | `.button`, `.is-primary`, `.is-secondary`, `.is-ghost`, `.is-conversion`, `.is-loading`, `.is-fullwidth`. | `.button--primary`, `.button--secondary`, `.button--ghost`, `.button--conversion`, `.loading`, `.fullwidth`. Adapter les sélecteurs CSS. |
| Contenu d’un `input`           | `children` converti en chaîne.                                                                            | Seuls les textes et nombres alimentent la valeur.                                                                                        |

## ButtonList

| Élément                | Avant                                                                       | Maintenant                                                                                |
| ---------------------- | --------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Direction              | `direction="row"` ou `"column"` sur Web.                                    | `orientation="horizontal"` ou `"vertical"` sur Web et Native.                             |
| Alignement             | Prop Web `align`.                                                           | Utiliser `alignItems` et/ou `justifyContent` selon l’axe concerné.                        |
| Disposition par défaut | Colonne sur mobile, ligne sur tablette et au-delà sur Web.                  | Colonne par défaut sur Web et Native ; définir `orientation` explicitement si nécessaire. |
| Classes Web            | `.buttons` et, selon les props, `.is-vertical` ou des classes d’alignement. | `.button-list` et des classes utilitaires flex ; adapter les sélecteurs CSS.              |

Les exports principaux `Button` et `ButtonList` restent disponibles. Leurs enums ont changé de noms de membres ou de valeurs : vérifier les imports et les usages TypeScript.

## Card

| Élément                                                            | Avant                                                                                                         | Maintenant                                                                                                                                                      |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `horizontal`                                                       | Booléen pour une carte horizontale.                                                                           | Utiliser `orientation="horizontal"`. Sur Web, l’ancienne disposition passait en ligne à partir de la tablette ; la nouvelle est horizontale sans ce breakpoint. |
| `flat`, `floating`, `active`, `skeleton`, `reversed`, `fullheight` | Options de présentation ou d’état sur `Card`.                                                                 | Plus disponibles. `variant` propose `shadow`, `outlined` et `accent-start`, sans équivalence garantie pour toutes les anciennes options.                        |
| Ombre par défaut                                                   | Carte avec ombre par défaut.                                                                                  | Pas de variante par défaut ; utiliser `variant="shadow"` pour une ombre, dont le rendu diffère.                                                                 |
| `radius`                                                           | Prop de rayon.                                                                                                | Renommée `borderRadius`, avec des noms de tokens.                                                                                                               |
| `href`, `onClick`                                                  | Carte cliquable ; `href` rendait un lien sur Web.                                                             | Disponibles ; `href` rend un lien et `onClick` seul utilise un bouton superposé sur Web. Éviter les contrôles interactifs imbriqués.                            |
| Ordre et classes Web                                               | `.is-horizontal`, `.is-flat`, `.is-floating`, `.is-reversed`, etc. Les styles réordonnaient image et contenu. | `.card--horizontal`, `.card--outlined`, `.card--shadow`, etc. Les enfants gardent leur ordre. Adapter les sélecteurs et la composition.                         |
| `CardContent`                                                      | `accessibilityLabel` déclaré.                                                                                 | Plus déclaré ; la structure `.card-content` reste un `div` sur Web. Les espacements et fonds par défaut diffèrent.                                              |
| `CardImage.src`, `alt`                                             | `src` accepte une chaîne ou une ressource numérique Native ; `alt` est facultatif.                            | `src` doit être une chaîne et `alt` est obligatoire.                                                                                                            |
| `CardImage.size`, `contain`, `onClick`                             | Props disponibles pour la taille, le mode d’image Native et le clic.                                          | Plus disponibles ; `aspectRatio` et `inset` ont un rôle différent.                                                                                              |
| HTML et ref de `CardImage`                                         | Conteneur `<div class="card-image">`, puis `<figure>` et `<img>` ; ref Web sur le conteneur.                  | `<img class="card-image">` directement ; ref Web sur l’image. Adapter les sélecteurs et les refs.                                                               |

Les exports `Card`, `CardContent` et `CardImage` restent disponibles ; `CardHeader`, `CardFooter`, `CardGroup` et `CardGroupAddOn` sont ajoutés.

## Countdown

| Élément                      | Avant                                   | Maintenant                                                                                             |
| ---------------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `small`, `inverted`, `event` | Props historiques.                      | Plus disponibles ; utiliser `size="small"` pour la taille et examiner `background` pour le fond.       |
| Exports                      | `CountdownFormat` et `CountdownUnite`.  | Les valeurs de `CountdownFormat` sont conservées ; `CountdownUnite` n’est plus exporté par la famille. |
| HTML et classes              | Liste `ul` / `li`, classe `.countdown`. | `div` et `span`, avec notamment `.countdown-unit` et `.countdown-value`.                               |

## Dropdown

| Élément         | Avant                                                                                                     | Maintenant                                                                                                                             |
| --------------- | --------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Ouverture       | `isActive`, `defaultOpen`, `onToggle(open)`.                                                              | `open`, `defaultOpen`, `onOpenChange(open, event?)`.                                                                                   |
| Composition     | `DropdownTrigger`, `DropdownGroup`, `DropdownItem` ; contenu et menu gérés par le parent.                 | Composer `DropdownTrigger`, `DropdownMenu`, `DropdownItem` et éventuellement `DropdownSeparator` ; `DropdownGroup` n’est plus exporté. |
| Items           | `iconName` et `onSelect()` sans argument.                                                                 | Icône à composer dans `children` ; `onSelect(event)` reçoit l’événement.                                                               |
| HTML et classes | Conteneurs `.dropdown-menu`, `.dropdown-content`, `.dropdown-manual` créés par l’ancienne implémentation. | La structure dépend des sous-composants ; vérifier les sélecteurs et le rendu du menu en portail.                                      |

L’ancien dossier `dropdown` possède ses propres exports, mais n’apparaît pas dans le barrel principal historique examiné.

## Fab

| Élément         | Avant                                               | Maintenant                                                                                                             |
| --------------- | --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Icône           | `iconName`.                                         | `icon` accepte un nœud React.                                                                                          |
| Position        | `top`, `right`, `bottom`, `left` en props séparées. | `placement` regroupe ces offsets numériques ; les valeurs dimensionnelles sous forme de chaîne ne sont plus acceptées. |
| HTML et classes | Bouton `.fab` et anciens modificateurs.             | Bouton `.fab` avec `.fab-icon`, `.fab-label` et modificateurs `.fab--*` ; adapter les sélecteurs.                      |

## Link

| Élément         | Avant                                                              | Maintenant                                                                                                      |
| --------------- | ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------- |
| Props retirées  | `iconName`, `inline`, `inverted`, `small`, `title`, `rel`, `role`. | Non déclarées dans `LinkProps` ; composer l’icône dans `children` et examiner `size` / `color`.                 |
| HTML et classes | `.link` avec éléments internes possibles pour l’icône.             | `.link` reste utilisé, mais les éléments et classes d’icône historiques ne sont pas reproduits automatiquement. |

## Pagination

| Élément                | Avant                                                                            | Maintenant                                                                                             |
| ---------------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Nombre et destinations | `length`, `href(page)`.                                                          | `pageCount`, `getHref(page)`.                                                                          |
| Événement              | `onClick` avec les informations de pagination.                                   | `onPageChange(page, event)`.                                                                           |
| HTML et classes        | Liens et classes `.pagination-link`, `.pagination-previous`, `.pagination-next`. | Liens ou boutons selon la configuration ; classes notamment `.pagination-item` et `.pagination-arrow`. |

## Price

| Élément           | Avant                                                                   | Maintenant                                                                                                    |
| ----------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Taille            | `level` numérique (`PriceLevel`).                                       | `size` avec des valeurs de taille nommées ; aucune correspondance automatique des niveaux.                    |
| Centimes et texte | `hideCents`, `overline`, `children`.                                    | `cents` (`auto`, `always`, `never`) et `label` ; `overline` et `children` ne figurent plus dans `PriceProps`. |
| HTML et classes   | Structure notamment `.price-container`, `.price-details`, `p` et `sup`. | Structure revue avec notamment `.price-current`, `.price-cents`, `.price-old`, `.price-label` et `del`.       |

## ProgressBar — ancien Progress

| Élément         | Avant                                                                                                         | Maintenant                                                                                                    |
| --------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Exports         | `Progress`, `ProgressItem`.                                                                                   | `ProgressBar`, `ProgressBarItems` et `ProgressBarItem` ; les noms historiques ne sont pas exportés.           |
| Props           | `small`, `legendStart`, `legendCenter`, `legendEnd`, `stacked` sur `Progress` ; `percent` sur `ProgressItem`. | Composition par sous-composants et segments `value` ; ces anciennes props ne sont pas reprises à l’identique. |
| HTML et classes | Élément `<progress>` et classes `.progress`, `.progress-container`, `.progress-legends`.                      | Structure de `div` / `span` avec `.progress-bar` et ses sous-classes.                                         |

## ProgressCircle — ancien ProgressRadial

| Élément         | Avant                                                                                                         | Maintenant                                                                                                        |
| --------------- | ------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Exports         | `ProgressRadial`, `ProgressRadialItem`.                                                                       | `ProgressCircle`, `ProgressCircleItems` et `ProgressCircleItem`.                                                  |
| Props           | `label`, `description`, `secondValue`, `valueColor`, `secondValueColor`, `full`, `disk`, `skeleton`, `small`. | Ces props ne sont pas reprises à l’identique ; utiliser `size`, `color` et la composition des éléments du cercle. |
| HTML et classes | `.progress-radial` et ses descendants.                                                                        | `.progress-circle` et sous-composants de cercle SVG ; les sélecteurs historiques doivent être adaptés.            |

## SegmentedControl — ancien SegmentControl

| Élément              | Avant                                                                            | Maintenant                                                                                                              |
| -------------------- | -------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Exports et sélection | `SegmentControl`, `SegmentControlItem`, `activeIndex` et `active` sur les items. | `SegmentedControl`, `SegmentedControlItem` ; utiliser `value`, `defaultValue`, `onValueChange` et une `value` par item. |
| Alignement           | `align` sur le parent.                                                           | Plus déclaré sur `SegmentedControl`.                                                                                    |
| HTML et classes      | `.segmented-control` et `.segmented-control-item`.                               | Classes principales conservées, mais composition et indicateur `.segmented-control-indicator` ont changé.               |

## Slider — ancien Range

| Élément              | Avant                                                                | Maintenant                                                                                                                          |
| -------------------- | -------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Export et valeur     | `Range`, avec notamment `value`, `valueMin`, `valueMax` et `simple`. | `Slider` ; `value` et `defaultValue` sont des tableaux, avec un curseur par valeur.                                                 |
| Événements et bornes | `onChange`, `onChangeMin`, `onChangeMax`, `gap`, `unit`.             | `onValueChange(values, event?)`, `onValueCommit(values, event?)`, `minStepsBetweenThumbs` et `getValueText` ; migration nécessaire. |
| HTML et classes      | Éléments et classes `.range-*`.                                      | Éléments et classes `.slider-*`, avec une structure de piste et de curseurs différente.                                             |

## Stepper

| Élément         | Avant                                                                               | Maintenant                                                                                              |
| --------------- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Composition     | `Step` directement dans `Stepper`.                                                  | `Step` reste directement dans `Stepper` ; `value` contrôle l’étape courante et le compteur est intégré. |
| Props de `Step` | `active`, `current`, `done`, `error`, `label`, `iconName`.                          | `status` et `children` ; le contenu enfant sert de libellé à l’étape active.                            |
| HTML et classes | `div`, `.stepper-container`, `.stepper-wrapper`, `.stepper-steps`, `.stepper-item`. | `.stepper`, liste `ol` / `li` et classes `.steps`, `.step`.                                             |

## Sticker

| Élément              | Avant                            | Maintenant                                                                                                  |
| -------------------- | -------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Contenu et apparence | `label`, `iconName`, `outlined`. | Utiliser `children` pour le contenu ; `size` et `background` remplacent ces choix par un contrat différent. |
| HTML                 | Racine `p` avec `.sticker`.      | Racine `span` avec `.sticker` ; les classes de variantes changent.                                          |

## Switch

| Élément         | Avant                                          | Maintenant                                                                                                             |
| --------------- | ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Événements      | `onChange`, `onClick`.                         | `onCheckedChange(checked, event)`.                                                                                     |
| Props           | `reversed`, `readonly`, `value`, `name`.       | `labelPlacement` choisit le côté du label ; les autres props citées ne sont plus déclarées.                            |
| HTML et classes | `.switch` et structure historique du contrôle. | `.switch` reste, mais les descendants utilisent notamment `.switch-control`, `.switch-label` et `.switch--full-width`. |

## Tabs

| Élément                       | Avant                                                                                                                               | Maintenant                                                                                                      |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Sélection                     | `activeIndex` sur `Tabs`, `active` sur `Tab`.                                                                                       | `value`, `defaultValue`, `onValueChange` et une `value` sur chaque `Tab` / `TabPanel`.                          |
| Props visuelles et navigation | `fullwidth`, `inverted`, `small` sur `Tabs` ; `to`, `href`, `routerLink`, `iconName`, `label`, `sticker`, `ariaControls` sur `Tab`. | Ces props ne sont plus déclarées aux mêmes endroits ; la composition utilise notamment `children` et `TabList`. |
| HTML et classes               | `Tab` rendait notamment des liens ; `.tab-icon`, `.tab-sticker`.                                                                    | `Tab` rend un bouton avec `.tab-label` ; la structure du `TabList` et les sélecteurs descendants changent.      |

## Title

| Élément          | Avant                                                 | Maintenant                                                                                                |
| ---------------- | ----------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Typographie      | `level`, `typo`, `skeleton`, `subtitle`, `overline`.  | `size`, `color`, `fontWeight` ; les autres props citées ne sont plus déclarées.                           |
| Enums et classes | `TitleLevels` et membres `TitleMarkup` en majuscules. | `TitleSize` et membres `TitleMarkup` en minuscules ; `.title` reste, mais les classes de taille changent. |

## Tooltip — comparaison avec l’ancien Popover

| Élément         | Avant                                                                       | Maintenant                                                                                                                                                                |
| --------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Export          | `Popover`.                                                                  | `Tooltip` avec `TooltipTrigger` et `TooltipContent` ; ce n’est pas un remplacement automatique. Un nouveau `Popover` distinct existe aussi pour les contenus interactifs. |
| Props           | `trigger`, `active`, `direction`, `arrowPosition`, contenu dans `children`. | Composition trigger / contenu ; `open`, `defaultOpen`, `onOpenChange`, `placement`, `delay` et `timeout`.                                                                 |
| Interactions    | Ancien conteneur piloté notamment par `active`.                             | Tooltip survol / focus sur Web, appui long sur Native ; le contenu est rendu dans un portail.                                                                             |
| HTML et classes | `span.popover` et `.popover-content`.                                       | `.tooltip`, `.tooltip-trigger`, `.tooltip-content` ; structure et position du contenu changent.                                                                           |

## Timeline

| Élément         | Avant                                                                                                                      | Maintenant                                                                                               |
| --------------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Orientation     | `horizontal` booléen.                                                                                                      | `orientation="horizontal"` ou `"vertical"`.                                                              |
| État et contenu | `done`, `active`, `cancel` sur `TimelineItem` ; `TimelineContent` et `TimelineMarker` avec leurs props de contenu / icône. | `state` et `status` ; exports `TimelineItemContent` et `TimelineItemMarker`, à composer avec `children`. |
| HTML et classes | `div.timeline`, `.timeline-content`, `.timeline-marker`.                                                                   | `ol.timeline`, items `li` et classes `.timeline-item-content`, `.timeline-item-marker`.                  |

## Text

| Élément          | Avant                                                                         | Maintenant                                                                                                       |
| ---------------- | ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Typographie      | `level`, `typo`, `skeleton`, `marginless`, `numberOfLines`.                   | `size`, `color`, `fontWeight` ; les autres props citées ne sont plus déclarées.                                  |
| Enums et classes | `TextLevels` numérique, membres `TextMarkup` en majuscules, `.text-ellipsis`. | `TextSize`, membres `TextMarkup` en minuscules ; `.text` reste mais les classes de taille et d’ellipse changent. |

## Input

| Élément               | Avant                                                                                                                                             | Maintenant                                                                                                                               |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Changements de valeur | `onChange` recevait un objet d’informations historique.                                                                                           | `onValueChange(value, event)` ; les signatures de `onKeyUp`, `onKeyPress` et `onSubmit` changent aussi.                                  |
| Icônes et contenu     | `iconNameLeft`, `iconNameRight`, `onIconClick`, `sample`, `help`, `loading`.                                                                      | Plus déclarés sur `Input` ; composer les éléments nécessaires avec la famille `InputGroup` et `Field`.                                   |
| Validation            | `onStatusChange`, `customValidator`, `patternValidator`, `securityGauge`, `validationRules`, `securityRules`.                                     | Validation à gérer dans l’application ; composants `InputSecurity`, `InputProgressBar`, `InputRules` et `InputRule` pour la composition. |
| Saisie et plateforme  | `minLength`, `step`, `autoCorrect`, `autoCompleteType`, `textContentType`, `keyboardType`, `keyboardStyle`, `forceControl`, `focused`, `keyType`. | Plus déclarés sous ces noms ; vérifier `autoComplete`, `autoCapitalize`, `enterKeyHint`, `min` et `max` selon la plateforme.             |
| Types et statuts      | `type` acceptait aussi les types HTML arbitraires ; statuts `default` et `danger`.                                                                | `InputType` est limité aux valeurs déclarées ; `default` et `danger` ne sont plus des statuts déclarés.                                  |
| HTML et classes       | Conteneurs, icônes et aides intégrés autour de l’input.                                                                                           | Label et input rendus directement, avec composition séparée ; les descendants et classes historiques changent.                           |

Les props `label`, `required`, `min`, `max` et `formatPattern` sont toujours disponibles ; `min` et `max` ne sont appliqués que sur Web.
