import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Converter MOV para MP4 online",
  intro: "Converta vídeos MOV do QuickTime para MP4 diretamente no navegador. Processe vídeos individualmente ou em lote, sem recodificação quando os fluxos originais forem compatíveis.",
  sections: [
    {
      heading: "Converter vídeos MOV para MP4",
      paragraphs: [
        "O conversor utiliza FFmpeg WebAssembly para copiar os fluxos originais de vídeo e áudio para um contêiner MP4. Como os fluxos são copiados em vez de recodificados, a conversão pode ser mais rápida e não reduz intencionalmente a qualidade.",
        "Nem todos os codecs compatíveis com MOV são compatíveis com MP4. Arquivos com fluxos incompatíveis podem não ser convertidos."
      ]
    },
    {
      heading: "Como converter MOV para MP4",
      bullets: [
        "Envie um ou mais arquivos MOV.",
        "Selecione um vídeo para visualizar uma prévia, se necessário.",
        "Converta um vídeo individualmente ou escolha a conversão em lote.",
        "Baixe cada arquivo MP4 ou um arquivo ZIP após a conversão em lote."
      ]
    },
    {
      heading: "Limites e compatibilidade",
      paragraphs: [
        "Cada arquivo pode ter até 250 MB. A conversão exige um navegador compatível com Web Workers e WebAssembly. O resultado depende da compatibilidade dos codecs originais de vídeo e áudio com o contêiner MP4."
      ]
    },
    {
      heading: "Conversão em lote",
      paragraphs: [
        "Os vídeos são processados sequencialmente. Quando vários arquivos são convertidos juntos, os resultados bem-sucedidos são reunidos em um arquivo ZIP. Os arquivos com falha são indicados individualmente."
      ]
    },
    {
      heading: "Privacidade",
      paragraphs: [
        "Seus arquivos são processados localmente no navegador e não são enviados para um servidor. O FFmpeg funciona no navegador usando WebAssembly."
      ]
    }
  ]
};

export default content;
