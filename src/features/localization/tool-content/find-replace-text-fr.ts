import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Rechercher et remplacer du texte",
  intro: "Recherchez un texte précis et remplacez toutes ses occurrences en une seule opération. Le texte d’origine reste intact et la version modifiée s’affiche séparément.",
  sections: [
    {
      heading: "Comment rechercher et remplacer du texte",
      bullets: [
        "Collez ou saisissez votre contenu dans le champ Texte original.",
        "Saisissez le texte à rechercher et le texte de remplacement.",
        "Choisissez de respecter la casse ou de rechercher uniquement des mots entiers.",
        "Consultez le nombre de correspondances, puis sélectionnez Tout remplacer.",
        "Copiez le résultat lorsque vous êtes prêt."
      ]
    },
    {
      heading: "Options de recherche",
      bullets: [
        "Respecter la casse distingue les lettres majuscules et minuscules.",
        "Mots entiers uniquement évite de trouver le texte au milieu de mots plus longs.",
        "Laissez le champ de remplacement vide pour supprimer le texte trouvé.",
        "L’outil effectue une recherche de texte classique, sans expressions régulières."
      ]
    },
    {
      heading: "Traitement privé du texte",
      paragraphs: [
        "Votre texte est traité localement dans votre navigateur et n’est pas envoyé à un serveur.",
        "Le résultat est toujours calculé à partir du texte original. Vous pouvez donc modifier les options sans altérer la source."
      ]
    }
  ]
};

export default content;
