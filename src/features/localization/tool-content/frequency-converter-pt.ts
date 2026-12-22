import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Conversor de frequência",
  intro: "Converta valores de frequência entre hertz, quilohertz, megahertz, gigahertz, terahertz e rotações por minuto. O resultado é atualizado instantaneamente ao inserir um valor ou alterar as unidades.",
  sections: [
    {
      heading: "O que este conversor de frequência faz",
      paragraphs: [
        "A frequência mede quantas vezes um evento repetitivo ocorre em um segundo. Esta ferramenta converte entre unidades SI comuns, unidades de alta frequência usadas em rádio e comunicações e velocidade de rotação expressa em rotações por minuto (RPM)."
      ],
      bullets: [
        "Hertz (Hz) e quilohertz (kHz)",
        "Megahertz (MHz), gigahertz (GHz) e terahertz (THz)",
        "Rotações por minuto (RPM)"
      ]
    },
    {
      heading: "Como converter frequência",
      paragraphs: [
        "Insira um número não negativo, escolha as unidades de origem e destino e o valor convertido aparecerá automaticamente. Você também pode editar o resultado diretamente, inverter as unidades ou pesquisar e filtrar a lista."
      ],
      bullets: [
        "1 kHz = 1.000 Hz",
        "1 MHz = 1.000.000 Hz",
        "1 GHz = 1.000.000.000 Hz",
        "1 RPM = 1/60 Hz"
      ]
    },
    {
      heading: "Entendendo RPM e hertz",
      paragraphs: [
        "RPM representa rotações completas por minuto, enquanto hertz representa ciclos por segundo. Uma rotação por minuto equivale a 1/60 de ciclo por segundo. Esta conversão pressupõe um ciclo por rotação."
      ]
    },
    {
      heading: "Salvar conversões e histórico recente",
      paragraphs: [
        "Salve conversões frequentes com um nome e uma cor personalizados. Você pode carregar uma conversão salva, renomeá-la, alterar sua cor ou excluí-la. Também é possível carregar cálculos recentes novamente."
      ]
    },
    {
      heading: "Privacidade",
      paragraphs: [
        "As conversões são calculadas localmente no seu navegador. As conversões salvas e o histórico permanecem no navegador e não são enviados a um servidor."
      ]
    }
  ]
};

export default content;