import type { ToolContent } from "./types";
const content: ToolContent = {
    title: "Converter imagens em texto online",
    intro: "Extraia texto editável de imagens usando OCR. Reconheça texto em 11 idiomas, revise o resultado e copie ou baixe arquivos TXT.",
    sections: [
        { heading: "Como funciona o OCR de imagens", paragraphs: ["O reconhecimento óptico de caracteres (OCR) analisa a imagem e identifica caracteres e palavras. A ferramenta usa Tesseract OCR no navegador e carrega o mecanismo e os dados de idioma dos arquivos do aplicativo FoxiFile."] },
        { heading: "Adicionar imagens e escolher idiomas", bullets: ["Envie imagens JPG, JPEG, PNG, WebP, BMP, HEIC ou HEIF.", "Escolha entre 11 idiomas: inglês, hebraico, árabe, espanhol, francês, alemão, italiano, português, russo, chinês simplificado e japonês.", "Processe várias imagens na mesma sessão e obtenha um texto separado para cada uma."] },
        { heading: "Revisar, copiar e baixar o texto", bullets: ["Revise e edite o texto reconhecido.", "Copie o resultado para a área de transferência.", "Baixe um resultado como TXT ou vários resultados em um arquivo ZIP."] },
        { heading: "Limites e precisão do reconhecimento", paragraphs: ["Cada imagem pode ter até 40 MB e 100 megapixels. Para o OCR, a imagem é redimensionada quando necessário para respeitar os limites de processamento.", "A precisão depende da resolução, nitidez, contraste, orientação e do idioma selecionado. Escrita manual, fontes incomuns, layouts complexos e imagens de baixa qualidade podem gerar erros. Sempre revise o resultado; o OCR não garante uma transcrição perfeita."] },
        { heading: "Processamento privado no navegador", paragraphs: ["O reconhecimento é executado no navegador. As imagens não são enviadas para um servidor de processamento da FoxiFile. O mecanismo OCR e os dados de idioma são carregados dos arquivos do aplicativo e podem ser armazenados no cache."] }
    ]
};
export default content;