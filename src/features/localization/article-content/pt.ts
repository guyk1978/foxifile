import type { ArticleContentDictionary } from "./types";

export const articleContentPt: ArticleContentDictionary = {
  "wifi-qr-code-not-working": {
    title: "O código QR do Wi-Fi não funciona? Veja como resolver",
    description:
      "O seu código QR do Wi-Fi não funciona? Saiba como resolver problemas de leitura, conexão, senha, segurança e redes ocultas.",
    intro:
      "Um código QR do Wi-Fi deve facilitar a conexão a uma rede sem fio: basta digitalizá-lo para se conectar sem digitar a senha manualmente. No entanto, às vezes a câmera do celular não reconhece o código, a leitura funciona mas a conexão falha, ou aparece uma mensagem informando que a senha está incorreta. A maioria desses problemas tem uma explicação simples. Neste guia, você vai conhecer as causas mais comuns e aprender a resolver os problemas com códigos QR de Wi-Fi.",
    readingTime: "8 min de leitura",
    blocks: [
      {
        type: "section",
        heading: "1. A câmera não consegue ler o código QR do Wi-Fi",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Se a câmera do celular não reconhece o código QR, comece verificando a qualidade da imagem. Um código muito pequeno, desfocado, distorcido ou com pouca iluminação pode ser difícil de ler."
            ]
          },
          {
            type: "list",
            items: [
              ["Aumente o tamanho do código QR. Se estiver impresso, experimente fazer uma impressão maior."],
              ["Melhore o contraste. Um código escuro sobre um fundo claro geralmente é mais fácil de ler."],
              ["Evite reflexos e brilho excessivo, principalmente quando o código estiver sendo exibido em uma tela."],
              ["Certifique-se de que o código inteiro esteja visível, incluindo a margem branca ao redor."],
              ["Limpe a lente da câmera e mantenha o celular estável."],
              ["Experimente o aplicativo de câmera integrado ou outro método de leitura QR compatível com o dispositivo."]
            ]
          },
          {
            type: "paragraph",
            content: [
              "Se o código QR estiver sendo exibido no mesmo celular que você está usando para digitalizá-lo, abra a imagem em outro dispositivo ou use um leitor QR que permita importar uma imagem."
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "2. O código QR é lido, mas o celular não se conecta",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Uma leitura bem-sucedida não significa necessariamente que o celular esteja conectado à rede. O código QR contém as informações da rede, mas o dispositivo ainda precisa encontrar a rede Wi-Fi correta e verificar as credenciais."
            ]
          },
          {
            type: "list",
            items: [
              ["Verifique se o roteador está ligado e se a rede Wi-Fi está disponível."],
              ["Aproxime-se do roteador e tente novamente."],
              ["Confira se o nome da rede exibido no celular corresponde à rede à qual você deseja se conectar."],
              ["Verifique se o roteador atingiu o limite de conexões ou se existem restrições de acesso ativadas."],
              ["Desative e ative novamente o Wi-Fi do celular e depois leia o código outra vez."]
            ]
          },
          {
            type: "paragraph",
            content: [
              "Se outros dispositivos também não conseguirem se conectar, o problema pode estar no roteador ou no serviço de Internet, e não no código QR."
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "3. O código QR do Wi-Fi informa que a senha está incorreta",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Esse é um dos motivos mais comuns para uma conexão por código QR falhar. O código pode conter uma senha antiga, um erro de digitação ou as credenciais de outra rede."
            ]
          },
          {
            type: "list",
            items: [
              ["Confira a senha atual do Wi-Fi nas configurações do roteador ou com o administrador da rede."],
              ["Verifique letras maiúsculas e minúsculas. As senhas diferenciam esses caracteres."],
              ["Preste atenção a caracteres que podem ser confundidos, como O e 0 ou l e 1."],
              ["Confira se a senha do roteador foi alterada depois que o código QR foi criado."],
              ["Se o nome da rede ou a senha tiver mudado, crie um novo código QR."]
            ]
          },
          {
            type: "callout",
            title: "Importante",
            content: [
              "Um código QR do Wi-Fi não é atualizado automaticamente quando você altera a senha do roteador. Quem usar um código antigo ainda poderá tentar se conectar com as credenciais anteriores."
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "4. Caracteres especiais na senha do Wi-Fi",
        blocks: [
          {
            type: "paragraph",
            content: [
              "As senhas do Wi-Fi podem conter sinais de pontuação e caracteres especiais, como ponto e vírgula, vírgulas, aspas, barras invertidas e dois-pontos. Esses caracteres podem exigir um tratamento específico quando a senha é inserida em um código QR."
            ]
          },
          {
            type: "paragraph",
            content: [
              "Se a senha contiver caracteres especiais e o código QR tiver sido gerado incorretamente, o dispositivo poderá interpretar parte da senha como um elemento de formatação em vez de texto. Assim, a conexão pode falhar mesmo quando a senha parece estar correta."
            ]
          },
          {
            type: "list",
            items: [
              ["Use um gerador de códigos QR que codifique corretamente os caracteres especiais das credenciais do Wi-Fi."],
              ["Digite a senha com atenção e não adicione espaços extras no início ou no final."],
              ["Evite editar manualmente o texto codificado se não conhecer as regras de escape necessárias."],
              ["Gere um novo código e teste-o na rede real."]
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "5. A rede Wi-Fi está oculta",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Alguns roteadores são configurados para não transmitir o nome da rede, também chamado de SSID. Nesse caso, um dispositivo pode ter dificuldade para entrar na rede oculta se o código QR e o processo de leitura não oferecerem suporte a essa configuração."
            ]
          },
          {
            type: "list",
            items: [
              ["Confira o nome exato da rede, incluindo letras maiúsculas, minúsculas e espaços."],
              ["Verifique se o roteador está configurado para ocultar o SSID."],
              ["Ao criar o código QR, ative a opção de rede oculta, caso o gerador ofereça esse recurso."],
              ["Se a conexão continuar falhando, tente adicionar manualmente a rede oculta nas configurações de Wi-Fi do dispositivo."]
            ]
          },
          {
            type: "paragraph",
            content: [
              "Ocultar o nome da rede não substitui uma boa segurança Wi-Fi. Use uma senha forte e configurações de segurança compatíveis com o roteador e os dispositivos."
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "6. Verifique o tipo de segurança do Wi-Fi",
        blocks: [
          {
            type: "paragraph",
            content: [
              "As redes Wi-Fi usam configurações de segurança que determinam como os dispositivos são autenticados. Se o código QR indicar um tipo de segurança diferente do configurado no roteador, ou se o dispositivo não oferecer suporte a essa configuração, a conexão poderá falhar."
            ]
          },
          {
            type: "list",
            items: [
              ["Confira o modo de segurança configurado no roteador."],
              ["Certifique-se de que o código QR foi criado com a opção de segurança correspondente."],
              ["Verifique se o dispositivo que está tentando se conectar oferece suporte às configurações de segurança do roteador."],
              ["Se você administra o roteador, consulte a documentação antes de alterar as configurações de segurança."]
            ]
          },
          {
            type: "paragraph",
            content: [
              "Não reduza a segurança da rede apenas para conectar um dispositivo antigo. Primeiro, verifique se há atualizações disponíveis e quais modos de segurança o dispositivo aceita."
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "7. O código QR funciona em um dispositivo, mas não em outro",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Celulares e sistemas operacionais podem processar códigos QR de Wi-Fi de maneiras diferentes. Um dispositivo pode reconhecer o código e oferecer a conexão, enquanto outro pode apenas mostrar o texto codificado ou não oferecer suporte à conexão automática."
            ]
          },
          {
            type: "list",
            items: [
              ["Atualize o sistema operacional e o aplicativo de câmera, quando possível."],
              ["Experimente a câmera integrada em vez de um aplicativo de terceiros desconhecido."],
              ["Se a leitura mostrar texto em vez de oferecer a conexão, verifique se o dispositivo aceita ações de Wi-Fi por meio de códigos QR."],
              ["Tente se conectar manualmente usando o mesmo nome de rede e a mesma senha."]
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "8. Crie um novo código QR do Wi-Fi",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Se você verificou as informações da rede e o código existente ainda não funciona, criar um novo código QR costuma ser a solução mais simples. Use o nome da rede, a senha e as configurações de segurança atuais."
            ]
          },
          {
            type: "list",
            items: [
              ["Abra um gerador de códigos QR para Wi-Fi."],
              ["Digite o nome exato da rede (SSID)."],
              ["Selecione o tipo de segurança correto."],
              ["Digite a senha atual do Wi-Fi, se a rede utilizar uma."],
              ["Ative a opção de rede oculta se o nome da rede não estiver sendo transmitido."],
              ["Gere o código e salve-o em um formato nítido e de boa qualidade."]
            ]
          },
          {
            type: "paragraph",
            content: [
              "Você pode criar um novo código usando o ",
              {
                type: "link",
                label: "gerador de códigos QR da FoxiFile",
                href: "/tools/qr-code-generator/"
              },
              "."
            ]
          },
          {
            type: "callout",
            title: "Observação sobre privacidade",
            content: [
              "Um código QR do Wi-Fi contém as informações de conexão e pode incluir a senha da rede. Trate o código como uma senha e compartilhe-o apenas com pessoas de confiança. A ferramenta QR da FoxiFile gera o código diretamente no navegador; o conteúdo do código QR não é enviado pelo gerador."
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "9. Teste o código QR antes de imprimir ou compartilhar",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Antes de exibir um código QR do Wi-Fi em um cartaz, cardápio, folha de informações para visitantes ou placa, teste-o com um celular que ainda não esteja conectado à rede."
            ]
          },
          {
            type: "list",
            items: [
              ["Leia o código na versão impressa ou na imagem final que você pretende utilizar."],
              ["Verifique se o nome correto da rede é exibido."],
              ["Conclua a conexão e confirme se o dispositivo realmente entrou na rede desejada."],
              ["Se possível, faça outro teste com um dispositivo compatível."],
              ["Repita o teste sempre que a senha do Wi-Fi ou as configurações da rede forem alteradas."]
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "10. Compartilhe o acesso ao Wi-Fi com segurança",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Qualquer pessoa que consiga ler um código QR do Wi-Fi poderá obter as informações de acesso contidas nele. Por isso, evite publicar o código de uma rede privada em um local acessível a pessoas não autorizadas."
            ]
          },
          {
            type: "list",
            items: [
              ["Considere criar uma rede de convidados separada para visitantes."],
              ["Use uma senha forte e altere-a se tiver sido exposta."],
              ["Compartilhe códigos impressos apenas em locais acessíveis às pessoas autorizadas."],
              ["Verifique regularmente as configurações do roteador e as permissões de acesso à rede de convidados."]
            ]
          }
        ]
      }
    ],
    faqTitle: "Perguntas frequentes",
    faq: [
      {
        question: "Por que meu código QR do Wi-Fi é lido, mas não conecta?",
        answer: [
          "O código pode conter um nome de rede incorreto, uma senha antiga ou uma configuração de segurança diferente da usada no roteador. A rede também pode estar indisponível, ou o dispositivo pode não oferecer suporte à conexão automática por código QR."
        ]
      },
      {
        question: "Um código QR do Wi-Fi para de funcionar se eu mudar a senha?",
        answer: [
          "Sim. O código contém as credenciais inseridas no momento em que foi criado. Se você alterar a senha do roteador, crie e compartilhe um novo código."
        ]
      },
      {
        question: "Caracteres especiais podem impedir o funcionamento de um código QR do Wi-Fi?",
        answer: [
          "Eles podem causar problemas se o gerador não os codificar corretamente. Use um gerador que trate caracteres especiais e teste o código criado na sua rede."
        ]
      },
      {
        question: "Posso usar um código QR para uma rede Wi-Fi oculta?",
        answer: [
          "Muitas vezes, sim, desde que o gerador ofereça a opção de rede oculta e o dispositivo de leitura seja compatível com o processo de conexão. Em alguns dispositivos, pode ser necessário inserir manualmente as informações da rede."
        ]
      },
      {
        question: "Por que meu código QR funciona no Android, mas não no iPhone, ou vice-versa?",
        answer: [
          "A compatibilidade pode variar conforme o dispositivo e o sistema operacional. Atualize o dispositivo, experimente a câmera integrada e verifique se ele oferece suporte à conexão automática de Wi-Fi por código QR."
        ]
      },
      {
        question: "É seguro compartilhar um código QR do Wi-Fi?",
        answer: [
          "Um código QR do Wi-Fi pode revelar as credenciais da rede para quem o escanear. Compartilhe-o apenas com as pessoas certas e considere usar uma rede de convidados separada para visitantes."
        ]
      }
    ],
    relatedTool: {
      label: "Criar um código QR do Wi-Fi",
      href: "/tools/qr-code-generator/"
    }
  }
};

export default articleContentPt;