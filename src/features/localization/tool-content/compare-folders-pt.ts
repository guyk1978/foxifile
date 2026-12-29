import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Comparar pastas",
  intro: "Compare duas pastas para identificar ficheiros adicionados, em falta, alterados ou idênticos. O FoxiFile compara o conteúdo com SHA-256 diretamente no navegador e permite transferir um relatório CSV.",
  sections: [
    {
      heading: "O que faz a ferramenta Comparar pastas?",
      paragraphs: [
        "A ferramenta compara os caminhos relativos e o conteúdo dos ficheiros em duas pastas selecionadas, incluindo ficheiros em subpastas. Utiliza hashes SHA-256 para determinar se ficheiros com o mesmo caminho têm conteúdo idêntico."
      ]
    },
    {
      heading: "Como interpretar os resultados",
      bullets: [
        "Adicionado: o ficheiro existe apenas na segunda pasta.",
        "Em falta: o ficheiro existe apenas na primeira pasta.",
        "Alterado: o ficheiro existe nas duas pastas, mas o conteúdo é diferente.",
        "Idêntico: o ficheiro existe nas duas pastas e o conteúdo corresponde."
      ]
    },
    {
      heading: "Como comparar duas pastas",
      bullets: [
        "Selecione a primeira pasta.",
        "Selecione a segunda pasta.",
        "Inicie a comparação e aguarde pela conclusão do cálculo dos hashes.",
        "Filtre os resultados por estado para analisar diferenças específicas.",
        "Transfira o relatório da comparação em formato CSV."
      ]
    },
    {
      heading: "Processamento privado no navegador",
      paragraphs: [
        "O conteúdo das pastas é lido e comparado localmente no navegador. Os ficheiros não são enviados para o FoxiFile. Os hashes SHA-256 são calculados no navegador para comparar o conteúdo dos ficheiros."
      ]
    }
  ]
};

export default content;
