import type { ArticleContentDictionary } from "./types";

export const articleContentEs: ArticleContentDictionary = {
  "wifi-qr-code-not-working": {
    title: "¿El código QR de WiFi no funciona? Cómo solucionarlo",
    description:
      "¿Tienes problemas con un código QR de WiFi? Aprende a solucionar errores de escaneo, conexión, contraseña, seguridad y redes ocultas.",
    intro:
      "Un código QR de WiFi debería facilitar la conexión a una red inalámbrica: basta con escanearlo para conectarse sin escribir la contraseña. Sin embargo, a veces la cámara del teléfono no reconoce el código, el escaneo funciona pero la conexión falla, o aparece un mensaje indicando que la contraseña es incorrecta. La buena noticia es que la mayoría de estos problemas tienen una explicación sencilla. En esta guía repasamos las causas más habituales y cómo solucionarlas.",
    readingTime: "8 min de lectura",
    blocks: [
      {
        type: "section",
        heading: "1. La cámara no puede escanear el código QR de WiFi",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Si la cámara del teléfono no reconoce el código QR, empieza por comprobar la calidad de la imagen. Un código demasiado pequeño, borroso, deformado o con poca iluminación puede resultar difícil de leer."
            ]
          },
          {
            type: "list",
            items: [
              ["Aumenta el tamaño del código. Si está impreso, prueba con una impresión más grande."],
              ["Mejora el contraste. Normalmente, un código oscuro sobre un fondo claro es más fácil de escanear."],
              ["Evita los reflejos y los brillos, especialmente cuando escaneas un código desde una pantalla."],
              ["Asegúrate de que el código completo sea visible, incluido el margen en blanco que lo rodea."],
              ["Limpia la lente de la cámara y mantén el teléfono estable."],
              ["Prueba con la aplicación de cámara integrada u otra opción de escaneo compatible con tu dispositivo."]
            ]
          },
          {
            type: "paragraph",
            content: [
              "Si el código QR aparece en el mismo teléfono con el que intentas escanearlo, abre la imagen en otro dispositivo o utiliza un lector QR que permita importar imágenes."
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "2. El código se escanea, pero el teléfono no se conecta",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Que el escaneo funcione no significa necesariamente que el teléfono se haya conectado a la red. El código QR contiene los datos de la red, pero el dispositivo todavía debe encontrar la red WiFi correcta y verificar las credenciales."
            ]
          },
          {
            type: "list",
            items: [
              ["Comprueba que el router esté encendido y que la red WiFi esté disponible."],
              ["Acércate al router e inténtalo de nuevo."],
              ["Asegúrate de que el nombre de red que aparece en el teléfono coincida con la red a la que quieres conectarte."],
              ["Comprueba si el router ha alcanzado el límite de dispositivos o tiene restricciones de acceso activadas."],
              ["Desactiva y vuelve a activar el WiFi del teléfono y escanea el código otra vez."]
            ]
          },
          {
            type: "paragraph",
            content: [
              "Si otros dispositivos tampoco pueden conectarse, es posible que el problema esté en el router o en el servicio de Internet y no en el código QR."
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "3. El código QR de WiFi indica que la contraseña es incorrecta",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Esta es una de las razones más habituales por las que falla la conexión mediante un código QR. El código puede contener una contraseña antigua, un error al escribirla o los datos de otra red."
            ]
          },
          {
            type: "list",
            items: [
              ["Confirma la contraseña WiFi actual en la configuración del router o con el administrador de la red."],
              ["Comprueba las mayúsculas y minúsculas. Las contraseñas distinguen entre ambas."],
              ["Presta atención a los caracteres que pueden confundirse fácilmente, como O y 0 o l y 1."],
              ["Comprueba si la contraseña del router cambió después de crear el código QR."],
              ["Si cambió el nombre de la red o la contraseña, genera un código QR nuevo."]
            ]
          },
          {
            type: "callout",
            title: "Importante",
            content: [
              "Un código QR de WiFi no se actualiza automáticamente cuando cambias la contraseña del router. Quien utilice un código antiguo puede seguir intentando conectarse con las credenciales anteriores."
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "4. Caracteres especiales en la contraseña WiFi",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Las contraseñas WiFi pueden incluir signos de puntuación y caracteres especiales, como punto y coma, comas, comillas, barras invertidas y dos puntos. Al guardar una contraseña dentro de un código QR, estos caracteres pueden necesitar un tratamiento especial."
            ]
          },
          {
            type: "paragraph",
            content: [
              "Si la contraseña contiene caracteres especiales y el código QR se genera de forma incorrecta, el dispositivo puede interpretar parte de la contraseña como formato en lugar de como texto. Esto puede provocar un fallo de conexión aunque la contraseña parezca correcta."
            ]
          },
          {
            type: "list",
            items: [
              ["Utiliza un generador de códigos QR que codifique correctamente los caracteres especiales de las credenciales WiFi."],
              ["Introduce la contraseña con cuidado y no añadas espacios al principio ni al final."],
              ["Evita editar manualmente el texto codificado si no conoces las reglas necesarias para tratar esos caracteres."],
              ["Genera un código nuevo y pruébalo con la red real."]
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "5. La red WiFi está oculta",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Algunos routers están configurados para no difundir el nombre de la red, también conocido como SSID. En ese caso, un dispositivo puede tener dificultades para conectarse a una red oculta si el código QR y el proceso de escaneo no admiten esa configuración."
            ]
          },
          {
            type: "list",
            items: [
              ["Confirma el nombre exacto de la red, incluidas las mayúsculas, minúsculas y los espacios."],
              ["Comprueba si el router está configurado para ocultar el SSID."],
              ["Al crear el código QR, activa la opción de red oculta si el generador la ofrece."],
              ["Si la conexión sigue fallando, intenta añadir la red oculta manualmente desde los ajustes WiFi del dispositivo."]
            ]
          },
          {
            type: "paragraph",
            content: [
              "Ocultar el nombre de la red no sustituye una buena seguridad WiFi. Utiliza una contraseña segura y las opciones de seguridad compatibles con tu router y tus dispositivos."
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "6. Comprueba el tipo de seguridad WiFi",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Las redes WiFi utilizan ajustes de seguridad que determinan cómo se autentican los dispositivos. Si el código QR indica un tipo de seguridad que no coincide con el router, o el dispositivo no admite esa configuración, la conexión puede fallar."
            ]
          },
          {
            type: "list",
            items: [
              ["Comprueba el modo de seguridad configurado en el router."],
              ["Asegúrate de que el código QR se haya creado con la opción de seguridad correspondiente."],
              ["Comprueba si el dispositivo que intenta conectarse admite la configuración de seguridad del router."],
              ["Si administras el router, consulta su documentación antes de cambiar los ajustes de seguridad."]
            ]
          },
          {
            type: "paragraph",
            content: [
              "No reduzcas la seguridad de la red solo para conectar un dispositivo antiguo. Comprueba primero si hay actualizaciones disponibles y qué modos de seguridad admite."
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "7. El código funciona en un dispositivo, pero no en otro",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Los distintos teléfonos y sistemas operativos pueden gestionar los códigos QR de WiFi de maneras diferentes. Un dispositivo puede reconocer el código y ofrecer conectarse, mientras que otro solo muestra el texto codificado o no admite la conexión automática."
            ]
          },
          {
            type: "list",
            items: [
              ["Actualiza el sistema operativo y la aplicación de cámara cuando sea posible."],
              ["Prueba con la cámara integrada en lugar de una aplicación de terceros que no conozcas."],
              ["Si el escaneo muestra texto en lugar de una opción para conectarse, comprueba si el dispositivo admite acciones WiFi mediante códigos QR."],
              ["Intenta conectarte manualmente con el mismo nombre de red y la misma contraseña."]
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "8. Crea un nuevo código QR para tu red WiFi",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Si has comprobado los datos de la red y el código existente sigue sin funcionar, crear uno nuevo suele ser la solución más sencilla. Asegúrate de utilizar el nombre de red, la contraseña y los ajustes de seguridad actuales."
            ]
          },
          {
            type: "list",
            items: [
              ["Abre el generador de códigos QR para WiFi."],
              ["Introduce el nombre exacto de la red (SSID)."],
              ["Selecciona el tipo de seguridad correcto."],
              ["Introduce la contraseña WiFi actual, si la red está protegida."],
              ["Activa la opción de red oculta si el nombre de la red no se difunde."],
              ["Genera el código y guárdalo en un formato claro y de buena calidad."]
            ]
          },
          {
            type: "paragraph",
            content: [
              "Puedes crear un código nuevo con el ",
              {
                type: "link",
                label: "generador de códigos QR de FoxiFile",
                href: "/tools/qr-code-generator/"
              },
              "."
            ]
          },
          {
            type: "callout",
            title: "Recordatorio de privacidad",
            content: [
              "Un código QR de WiFi contiene los datos de conexión y puede incluir la contraseña de la red. Trata el código como si fuera una contraseña y compártelo solo con personas de confianza. La herramienta QR de FoxiFile genera el código en tu navegador; el generador no sube el contenido del código QR."
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "9. Prueba el código QR antes de imprimirlo o compartirlo",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Antes de colocar un código QR de WiFi en un cartel, menú, hoja informativa para invitados o tablón de anuncios, pruébalo con un teléfono que todavía no esté conectado a la red."
            ]
          },
          {
            type: "list",
            items: [
              ["Escanea el código desde la copia impresa o la imagen final que vayas a mostrar."],
              ["Confirma que el nombre de la red sea correcto."],
              ["Completa la conexión y comprueba que el dispositivo se haya unido a la red prevista."],
              ["Si es posible, haz otra prueba con un dispositivo compatible."],
              ["Vuelve a probarlo cada vez que cambien la contraseña o los ajustes de la red."]
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "10. Comparte el acceso WiFi de forma segura",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Cualquier persona que pueda escanear un código QR de WiFi puede llegar a obtener los datos de conexión incluidos en él. Evita publicar el código de una red privada en lugares donde puedan acceder personas no autorizadas."
            ]
          },
          {
            type: "list",
            items: [
              ["Considera crear una red de invitados independiente."],
              ["Utiliza una contraseña segura y cámbiala si queda expuesta."],
              ["Comparte códigos impresos solo en lugares accesibles para las personas previstas."],
              ["Revisa periódicamente los ajustes del router y los permisos de acceso de la red de invitados."]
            ]
          }
        ]
      }
    ],
    faqTitle: "Preguntas frecuentes",
    faq: [
      {
        question: "¿Por qué mi código QR de WiFi se escanea, pero no conecta?",
        answer: [
          "El código puede contener un nombre de red incorrecto, una contraseña antigua o un ajuste de seguridad que no coincide con el router. También es posible que la red no esté disponible o que el dispositivo no admita la conexión automática mediante QR."
        ]
      },
      {
        question: "¿Un código QR de WiFi deja de funcionar si cambio la contraseña?",
        answer: [
          "Sí. El código contiene las credenciales introducidas cuando se creó. Si cambias la contraseña del router, genera y comparte un código nuevo."
        ]
      },
      {
        question: "¿Los caracteres especiales pueden hacer que un código QR de WiFi falle?",
        answer: [
          "Pueden causar problemas si el generador no los codifica correctamente. Utiliza un generador que gestione los caracteres especiales y prueba el código terminado con tu red."
        ]
      },
      {
        question: "¿Puedo utilizar un código QR para una red WiFi oculta?",
        answer: [
          "A menudo sí, siempre que el generador admita la opción de red oculta y el dispositivo de escaneo sea compatible con el proceso de conexión. En algunos dispositivos puede ser necesario introducir los datos de la red manualmente."
        ]
      },
      {
        question: "¿Por qué mi código QR funciona en Android, pero no en iPhone, o al revés?",
        answer: [
          "La compatibilidad puede variar según el dispositivo y el sistema operativo. Actualiza el dispositivo, prueba con su cámara integrada y comprueba si admite conexiones WiFi automáticas mediante códigos QR."
        ]
      },
      {
        question: "¿Es seguro compartir un código QR de WiFi?",
        answer: [
          "Un código QR de WiFi puede revelar las credenciales de la red a quienes lo escaneen. Compártelo solo con las personas previstas y considera utilizar una red de invitados independiente."
        ]
      }
    ],
    relatedTool: {
      label: "Crear un código QR de WiFi",
      href: "/tools/qr-code-generator/"
    }
  }
};

export default articleContentEs;