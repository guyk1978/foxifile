import type { ArticleContent } from "./types";

const imageColorPickerArticlePt: ArticleContent = {
  title: "Como escolher cores de uma imagem online",
  description: "Saiba como selecionar qualquer cor de uma imagem, obter os valores HEX, RGB e RGBA e copiar códigos de cores instantaneamente com um seletor de cores online gratuito.",
  intro: "Precisa de combinar uma cor com uma fotografia, recriar um design ou identificar uma tonalidade exata? Um seletor de cores de imagens online permite escolher um ponto da imagem e obter os valores exatos dessa cor." + " " + "Selecione uma imagem, clique na área pretendida e obtenha os valores HEX, RGB e RGBA. Depois, pode copiar o código de cor de que precisa." + " " + "Neste guia, vai aprender a selecionar cores de imagens, compreender os diferentes formatos, copiar códigos, consultar o histórico de cores recentes e conhecer os formatos e limites de imagem suportados.",
  readingTime: "8 min read",
  blocks: [
    {
      type: "section",
      heading: "O que é um seletor de cores de imagens?",
      blocks: [
        { type: "paragraph", content: ["Um seletor de cores de imagens é uma ferramenta que lê a cor do píxel no ponto que seleciona numa imagem. Em vez de tentar adivinhar uma tonalidade visualmente, pode obter os valores correspondentes diretamente do píxel escolhido."] },
        { type: "paragraph", content: ["Esta ferramenta pode ser útil para:"] },
        { type: "list", items: [["Combinar cores de fotografias, ilustrações ou imagens de referência."], ["Recriar uma paleta de cores para um novo projeto."], ["Identificar cores numa interface ou num site."], ["Escolher cores para apresentações, gráficos e arte digital."], ["Reutilizar cores de um logótipo ou elemento visual que tenha autorização para utilizar."]] },
      ],
    },
    {
      type: "section",
      heading: "Como selecionar uma cor de uma imagem",
      blocks: [
        { type: "paragraph", content: [{ type: "link", label: "Abra o seletor de cores de imagens", href: "/tools/image-color-picker/" }, " diretamente no navegador. Não precisa de instalar software nem de criar uma conta."] },
        { type: "list", items: [["Selecione uma imagem no seu dispositivo ou arraste-a para a área indicada."], ["São suportados os formatos PNG, JPG, JPEG e WebP."], ["Clique ou toque no ponto da imagem cuja cor pretende identificar."], ["Se preferir utilizar o teclado, prima Enter ou a barra de espaços para selecionar a cor no centro da imagem."], ["Consulte os valores HEX, RGB e RGBA, a pré-visualização da cor e as coordenadas do píxel selecionado."], ["Copie o valor no formato de que precisa."]] },
        { type: "paragraph", content: ["O resultado corresponde ao píxel selecionado, não a uma estimativa da cor predominante de toda a imagem."] },
      ],
    },
    {
      type: "section",
      heading: "Compreender os formatos HEX, RGB e RGBA",
      blocks: [
        { type: "paragraph", content: ["A mesma cor pode ser representada em diferentes formatos. HEX, RGB e RGBA são frequentemente utilizados no design digital e no desenvolvimento web."] },
        { type: "list", items: [["**HEX:** um valor hexadecimal normalmente composto por seis caracteres após o símbolo #. Exemplo: #3498DB. Se o píxel for transparente, o valor também pode incluir informação do canal alfa."], ["**RGB:** representa uma cor através de três componentes: vermelho, verde e azul. Cada valor varia entre 0 e 255. Exemplo: rgb(52, 152, 219)."], ["**RGBA:** acrescenta ao formato RGB um canal alfa que indica a transparência. Exemplo: rgba(52, 152, 219, 0.5). Um valor alfa de 1 significa totalmente opaco, enquanto 0 significa totalmente transparente."]] },
        { type: "paragraph", content: ["O formato mais adequado depende do seu projeto. HEX é muito utilizado em folhas de estilos CSS, enquanto RGB e RGBA podem ser úteis quando trabalha com canais de cor individuais ou transparência."] },
      ],
    },
    {
      type: "section",
      heading: "Copiar e reutilizar códigos de cores",
      blocks: [
        { type: "paragraph", content: ["Depois de selecionar uma cor, utilize o respetivo controlo de cópia para o formato pretendido. Pode depois colar o valor no editor de código, no software de gráficos ou na ferramenta de design que utiliza."] },
        { type: "paragraph", content: ["Os códigos de cores permitem manter as cores de um site consistentes, recriar um elemento de uma interface ou reutilizar uma tonalidade específica num projeto gráfico. Os valores exatos ajudam a obter um resultado visual uniforme."] },
      ],
    },
    {
      type: "section",
      heading: "Consultar o histórico de cores recentes",
      blocks: [
        { type: "paragraph", content: ["A ferramenta guarda no histórico até 20 cores selecionadas recentemente durante a sessão. A cor mais recente aparece primeiro."] },
        { type: "paragraph", content: ["Selecione uma cor do histórico para a voltar a consultar e visualizar os respetivos valores. Também pode limpar o histórico quando já não precisar dele."] },
      ],
    },
    {
      type: "section",
      heading: "Formatos de imagem suportados e limites",
      blocks: [
        { type: "paragraph", content: ["O seletor de cores suporta os formatos PNG, JPG, JPEG e WebP. Para garantir um processamento fiável no navegador, aplicam-se os seguintes limites:"] },
        { type: "list", items: [["Tamanho máximo do ficheiro: 50 MB."], ["Comprimento máximo de cada lado da imagem: 32 767 píxeis."], ["Número máximo total de píxeis: 40 milhões."]] },
        { type: "paragraph", content: ["Se uma imagem ultrapassar algum destes limites, redimensione-a ou exporte uma versão mais pequena e tente novamente."] },
      ],
    },
    {
      type: "section",
      heading: "É seguro selecionar cores de uma imagem online?",
      blocks: [
        { type: "paragraph", content: ["O processamento da imagem acontece localmente no navegador. A imagem selecionada não é enviada para um servidor para obter as cores."] },
        { type: "paragraph", content: ["A pré-visualização da imagem também é criada no navegador. Se trabalhar com imagens confidenciais, siga as políticas de tratamento de dados da sua organização e certifique-se de que utiliza um dispositivo e um navegador de confiança."] },
      ],
    },
    {
      type: "section",
      heading: "Selecione cores diretamente da sua imagem",
      blocks: [
        { type: "paragraph", content: ["Já não precisa de adivinhar uma tonalidade: selecione um píxel, consulte os respetivos valores HEX, RGB e RGBA e copie o código de cor de que necessita."] },
        { type: "paragraph", content: [{ type: "link", label: "Experimente o seletor de cores de imagens gratuito", href: "/tools/image-color-picker/" }, " diretamente no navegador."] },
      ],
    },
  ],
  faqTitle: "Perguntas frequentes",
  faq: [
    { question: "Posso selecionar a cor em qualquer ponto da imagem?", answer: ["Sim. Clique ou toque no ponto pretendido na pré-visualização para obter a cor do píxel correspondente."] },
    { question: "Que formatos de imagem são suportados?", answer: ["São suportados PNG, JPG, JPEG e WebP."] },
    { question: "Posso copiar valores HEX e RGB?", answer: ["Sim. A ferramenta apresenta valores HEX, RGB e RGBA e disponibiliza um controlo de cópia para cada formato."] },
    { question: "Posso selecionar cores de uma imagem com transparência?", answer: ["Sim. Se o píxel selecionado for transparente, o valor da cor inclui a informação de transparência."] },
    { question: "Posso selecionar várias cores da mesma imagem?", answer: ["Sim. Pode selecionar várias cores uma após outra. O histórico guarda até 20 cores selecionadas recentemente."] },
    { question: "Preciso de instalar algum software?", answer: ["Não. A ferramenta funciona diretamente no navegador."] },
    { question: "A minha imagem é enviada para um servidor?", answer: ["Não. O processamento acontece localmente no navegador e a imagem não é enviada para um servidor."] },
    { question: "O que posso fazer se a imagem for demasiado grande?", answer: ["Confirme que o ficheiro não ultrapassa 50 MB, que nenhum dos lados excede 32 767 píxeis e que a imagem não contém mais de 40 milhões de píxeis no total. Se necessário, redimensione-a e tente novamente."] },
  ],
  relatedTool: { label: "Seletor de cores de imagens", href: "/tools/image-color-picker/" },
};

export default imageColorPickerArticlePt;