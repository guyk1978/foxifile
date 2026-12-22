import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Créez un mot de passe robuste dans votre navigateur",
  intro: "Générez un mot de passe aléatoire et choisissez sa longueur et ses types de caractères. La génération se fait localement dans votre navigateur, sans envoyer le mot de passe à un serveur.",
  sections: [
    { heading: "À quoi sert le générateur de mots de passe ?", paragraphs: ["L'outil crée un mot de passe aléatoire à partir des groupes sélectionnés. Combinez majuscules, minuscules, chiffres et symboles, puis copiez le résultat pour un compte ou un service."] },
    { heading: "À qui s'adresse-t-il ?", paragraphs: ["Il est utile pour créer un compte, remplacer un mot de passe faible ou réutilisé, ou générer un mot de passe distinct pour un site ou une application."] },
    { heading: "Comment l'utiliser ?", bullets: ["Choisissez une longueur de 8 à 64 caractères.", "Sélectionnez au moins un groupe : majuscules, minuscules, chiffres ou symboles.", "Vous pouvez exclure les caractères faciles à confondre, comme O, 0, l et 1.", "Générez le mot de passe, puis utilisez le bouton de copie."] },
    { heading: "Aléatoire et niveau de robustesse", paragraphs: ["Le générateur utilise l'API cryptographique du navigateur, avec une sélection sans biais et un mélange sécurisé. L'indicateur estime l'entropie selon la longueur et l'alphabet choisi. C'est une estimation théorique, pas un audit ni une garantie de sécurité."] },
    { heading: "Fichiers et confidentialité", paragraphs: ["Aucun fichier n'est nécessaire. Le mot de passe est généré localement dans votre navigateur et n'est pas envoyé aux serveurs de FoxiFile. La copie dépend de l'accès au presse-papiers. Conservez le mot de passe en lieu sûr et ne le partagez pas."] }
  ],
  articleLink: { label: "Découvrez comment créer un mot de passe robuste", href: "/articles/password-generator-without-uploading/" }
};

export default content;