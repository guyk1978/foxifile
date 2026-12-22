import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Protéger un PDF avec un mot de passe",
  intro: "Protégez vos fichiers PDF avec un mot de passe et le chiffrement AES-256. Définissez et confirmez un mot de passe, vérifiez sa robustesse et téléchargez un nouveau PDF chiffré.",
  sections: [
    {
      heading: "À quoi sert l’outil Protéger un PDF ?",
      paragraphs: [
        "Protéger un PDF ajoute un chiffrement par mot de passe aux documents PDF. Le mot de passe choisi sera nécessaire pour ouvrir le fichier protégé.",
        "L’outil utilise le chiffrement AES-256 et vérifie le fichier chiffré avant de le rendre disponible au téléchargement."
      ]
    },
    {
      heading: "À qui s’adresse cet outil ?",
      paragraphs: [
        "Cet outil est utile lorsque vous souhaitez partager ou conserver des documents PDF avec une protection supplémentaire par mot de passe."
      ],
      bullets: [
        "Aux personnes qui partagent des documents et souhaitent en réserver l’ouverture aux détenteurs du mot de passe.",
        "Aux professionnels qui protègent des rapports, des documents commerciaux et d’autres fichiers PDF.",
        "À toute personne souhaitant protéger un PDF avant de l’envoyer ou de l’enregistrer."
      ]
    },
    {
      heading: "Comment protéger un PDF",
      paragraphs: [
        "Importez un ou plusieurs fichiers PDF, choisissez un mot de passe pour chacun, puis téléchargez les copies protégées."
      ],
      bullets: [
        "Importez vos fichiers PDF ou faites-les glisser dans la zone de dépôt. Plusieurs fichiers sont acceptés.",
        "Sélectionnez un fichier dans la liste pour accéder à ses paramètres de protection.",
        "Saisissez un mot de passe d’au moins 6 caractères, puis saisissez-le à nouveau pour le confirmer.",
        "Consultez l’indicateur de robustesse et choisissez un mot de passe fort et unique.",
        "Sélectionnez Protect PDF et attendez la fin du chiffrement et de la vérification.",
        "Sélectionnez Download protected PDF pour enregistrer le nouveau fichier. Répétez l’opération pour chaque fichier."
      ]
    },
    {
      heading: "Mot de passe et options de chiffrement",
      paragraphs: [
        "Chaque PDF possède ses propres paramètres de mot de passe. Vous pouvez afficher ou masquer les champs et consulter un indicateur de robustesse pendant la saisie.",
        "Le mot de passe doit comporter au moins 6 caractères et les deux saisies doivent être identiques. L’outil utilise le chiffrement AES-256 (AESv3) et vérifie le résultat avant de confirmer la réussite.",
        "Les fichiers PDF déjà chiffrés ou protégés par mot de passe ne sont pas pris en charge. Importez un PDF non protégé."
      ]
    },
    {
      heading: "Votre confidentialité compte",
      paragraphs: [
        "Vos fichiers PDF sont traités localement dans votre navigateur et ne sont pas envoyés au serveur FoxiFile pour être protégés.",
        "Les fichiers originaux restent inchangés. Un nouveau PDF chiffré est créé pour le téléchargement. Conservez votre mot de passe en lieu sûr : vous en aurez besoin pour ouvrir le fichier protégé."
      ]
    }
  ]
};

export default content;