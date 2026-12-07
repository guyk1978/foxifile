
import type { LegalContentDictionary } from "../types/legal-content";

export const legalContent: LegalContentDictionary = {
  about: {
    title: "Acerca de FoxiFile",
    intro: "Herramientas sencillas y prácticas para trabajar con archivos PDF e imágenes.",
    blocks: [
      {
        type: "section",
        heading: "¿Qué es FoxiFile?",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile es una colección en línea de herramientas diseñadas para facilitar el acceso y el uso de funciones habituales con archivos PDF e imágenes. El objetivo es ofrecer una experiencia sencilla y clara que ayude a las personas a realizar tareas cotidianas con archivos sin complejidad innecesaria.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Nuestro enfoque",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile se centra en la funcionalidad práctica, una interfaz clara y herramientas fáciles de entender. Nuestro objetivo es facilitar el acceso a operaciones útiles con archivos a través de un sitio web sencillo.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "¿Quién gestiona FoxiFile?",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile es gestionado de forma independiente por Guy Korenhauzer.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Preguntas o comentarios",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Si tienes alguna pregunta, detectas un problema o quieres compartir tus comentarios, visita nuestra página de ",
              {
                type: "link",
                label: "contacto",
                href: "/contact",
              },
              ".",
            ],
          },
        ],
      },
    ],
  },
  contact: {
    title: "Contacto",
    intro: "¿Tienes preguntas, comentarios o necesitas ayuda con FoxiFile?",
    blocks: [
      {
        type: "section",
        heading: "Ponte en contacto",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Para consultas generales, problemas técnicos, comentarios o solicitudes relacionadas con la privacidad, puedes contactar por correo electrónico con la persona responsable del sitio web.",
            ],
          },
          {
            type: "paragraph",
            content: [
              {
                type: "link",
                label: "dgartists@gmail.com",
                href: "mailto:dgartists@gmail.com",
              },
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Responsable del sitio web",
        blocks: [
          {
            type: "paragraph",
            content: ["Guy Korenhauzer"],
          },
          {
            type: "paragraph",
            content: ["FoxiFile"],
          },
        ],
      },
      {
        type: "section",
        heading: "Al contactar con nosotros",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Describe claramente tu pregunta o problema. Si informas de un problema técnico, incluye el nombre de la herramienta y los pasos que provocaron el problema. No envíes por correo electrónico archivos confidenciales ni información personal, salvo que sea necesario para atender tu solicitud.",
            ],
          },
        ],
      },
    ],
  },
  privacy: {
    title: "Política de privacidad",
    intro:
      "Esta política explica cómo FoxiFile puede tratar la información cuando visitas el sitio web o utilizas sus servicios.",
    blocks: [
      {
        type: "updated",
        label: "Última actualización:",
        date: "5 de noviembre de 2026",
      },
      {
        type: "section",
        heading: "1. Responsable del sitio web",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile es operado por Guy Korenhauzer. Para cualquier consulta relacionada con esta política, puedes escribir a ",
              {
                type: "link",
                label: "dgartists@gmail.com",
                href: "mailto:dgartists@gmail.com",
              },
              ".",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "2. Ámbito de esta política",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Esta política se aplica al sitio web de FoxiFile y a las herramientas que ofrece. Describe qué información puede tratarse cuando visitas el sitio, utilizas sus funciones o te pones en contacto con nosotros.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "3. Archivos que eliges procesar",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile ofrece herramientas para trabajar con archivos PDF e imágenes. Los archivos que seleccionas para procesar se utilizan para realizar la operación que solicitas.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "No debes asumir que los archivos se almacenan de forma permanente. El tratamiento de los archivos depende de la herramienta y de la forma en que se ejecuta. Evita subir archivos que contengan información sensible o confidencial, salvo que sea necesario y comprendas cómo funciona la herramienta correspondiente.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "4. Información que puede recopilarse",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Dependiendo de cómo utilices el sitio, puede recopilarse o tratarse información como:",
            ],
          },
          {
            type: "list",
            items: [
              ["Información técnica, como el tipo de navegador, el sistema operativo, el tipo de dispositivo y datos relacionados con la conexión."],
              ["Datos de uso, como las páginas visitadas, las herramientas utilizadas y las interacciones con el sitio."],
              ["Información que decides proporcionarnos al contactar con nosotros, como tu dirección de correo electrónico y el contenido del mensaje."],
              ["Información técnica necesaria para mantener la seguridad, el funcionamiento y la disponibilidad del sitio."],
            ],
          },
          {
            type: "paragraph",
            content: [
              "La información concreta que se trate puede variar según las funciones que utilices y la configuración de los servicios disponibles.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "5. Cómo puede utilizarse la información",
        blocks: [
          {
            type: "paragraph",
            content: [
              "La información puede utilizarse para:",
            ],
          },
          {
            type: "list",
            items: [
              ["Proporcionar y mantener las herramientas y funciones de FoxiFile."],
              ["Responder a consultas, solicitudes de asistencia y comentarios."],
              ["Detectar problemas técnicos y mejorar el rendimiento y la experiencia de uso."],
              ["Proteger el sitio web, prevenir usos indebidos y mantener su seguridad."],
              ["Comprender cómo se utiliza el sitio y evaluar posibles mejoras."],
              ["Cumplir las obligaciones legales aplicables."],
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "6. Servicios de análisis",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile puede incorporar servicios de análisis de terceros, como Google Analytics, para comprender cómo los visitantes utilizan el sitio web y mejorar sus funciones.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Estos servicios podrían recopilar datos de uso y datos técnicos mediante cookies u otras tecnologías similares. La utilización de dichos servicios dependerá de su implementación y configuración en el sitio.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "7. Servicios de publicidad",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile puede incorporar servicios publicitarios de terceros, como Google AdSense, para mostrar anuncios en el sitio web.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Si estos servicios se incorporan, los proveedores de publicidad podrían utilizar cookies o tecnologías similares para ofrecer, medir y personalizar anuncios, de acuerdo con sus propias políticas y la configuración aplicable.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "8. Cookies y tecnologías similares",
        blocks: [
          {
            type: "paragraph",
            content: [
              "El sitio web puede utilizar cookies y tecnologías similares para permitir determinadas funciones, recordar preferencias, analizar el uso del sitio y, si se implementan, ofrecer servicios de análisis o publicidad.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Puedes controlar o eliminar las cookies mediante la configuración de tu navegador. Desactivar determinadas cookies puede afectar al funcionamiento de algunas funciones.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Para obtener más información, consulta nuestra ",
              {
                type: "link",
                label: "Política de cookies",
                href: "/cookies",
              },
              ".",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "9. Compartición de información y proveedores de servicios",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile no vende deliberadamente información personal. La información puede compartirse con proveedores de servicios externos cuando sea necesario para alojar, proteger, mantener o proporcionar funciones del sitio web, así como para prestar servicios de análisis o publicidad si se incorporan.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Estos proveedores pueden tratar la información de acuerdo con sus propias condiciones y políticas de privacidad. También puede divulgarse información cuando lo exija la ley o cuando sea necesario para proteger los derechos, la seguridad o el funcionamiento del sitio web.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "10. Tratamiento de información en otros países",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Los proveedores de servicios que utiliza el sitio web pueden operar en distintos países. Por ello, la información podría tratarse o almacenarse fuera de tu país de residencia, con sujeción a las leyes aplicables y a las garantías pertinentes cuando sean necesarias.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "11. Conservación de la información",
        blocks: [
          {
            type: "paragraph",
            content: [
              "La información se conserva únicamente durante el tiempo necesario para los fines descritos en esta política, para cumplir obligaciones legales, resolver disputas y hacer cumplir los acuerdos aplicables.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Los periodos de conservación pueden variar según el tipo de información, la finalidad del tratamiento y los requisitos de los proveedores de servicios.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "12. Tus derechos de privacidad",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Dependiendo de tu lugar de residencia y de la legislación aplicable, puedes tener derechos relacionados con tus datos personales, como solicitar acceso, rectificación o eliminación, oponerte a determinados tratamientos o retirar tu consentimiento cuando el tratamiento se base en él.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Para realizar una consulta o solicitud relacionada con la privacidad, ponte en contacto con nosotros en ",
              {
                type: "link",
                label: "dgartists@gmail.com",
                href: "mailto:dgartists@gmail.com",
              },
              ". Es posible que necesitemos verificar tu identidad antes de tramitar determinadas solicitudes.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "13. Privacidad de los menores",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile no está destinado a menores de una edad que les permita utilizar el servicio de forma independiente según la legislación aplicable. No recopilamos deliberadamente datos personales de menores sin la autorización que pueda exigirse legalmente. Si crees que un menor nos ha proporcionado información personal, ponte en contacto con nosotros para que podamos revisar la situación.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "14. Seguridad",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Adoptamos medidas razonables para proteger el sitio web y la información que se trata a través de él. Sin embargo, ningún método de transmisión o almacenamiento electrónico puede garantizar una seguridad absoluta.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Te recomendamos que no envíes información sensible o confidencial por correo electrónico ni la incluyas en archivos procesados, salvo que sea necesario.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "15. Cambios en esta política",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Podemos actualizar esta política de privacidad ocasionalmente para reflejar cambios en el sitio web, en sus funciones o en los requisitos legales. La fecha de la última actualización aparecerá al principio de esta página.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "16. Contacto",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Si tienes preguntas, comentarios o solicitudes relacionadas con esta política de privacidad, puedes escribirnos a ",
              {
                type: "link",
                label: "dgartists@gmail.com",
                href: "mailto:dgartists@gmail.com",
              },
              ".",
            ],
          },
        ],
      },
    ],
  },
  cookies: {
    title: "Política de cookies",
    intro:
      "Esta página explica cómo FoxiFile puede utilizar cookies y tecnologías similares de almacenamiento en el navegador.",
    blocks: [
      {
        type: "updated",
        label: "Última actualización:",
        date: "5 de noviembre de 2026",
      },
      {
        type: "section",
        heading: "1. ¿Qué son las cookies?",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Las cookies son pequeños archivos de texto que los sitios web pueden almacenar en tu navegador. Pueden ayudar a recordar preferencias, mantener el funcionamiento del sitio, comprender cómo lo utilizan los visitantes y facilitar la publicidad.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Entre las tecnologías similares se incluyen el almacenamiento local (local storage), el almacenamiento de sesión (session storage), píxeles, etiquetas y otros identificadores basados en el navegador. En esta política, el término «cookies» se utiliza como referencia general a estas tecnologías, salvo que se indique lo contrario.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "2. Tecnologías identificadas actualmente",
        blocks: [
          {
            type: "paragraph",
            content: [
              "El código del sitio web revisado para preparar esta política utiliza el almacenamiento local del navegador para recordar el tema visual seleccionado por el visitante. Esto permite mostrar el tema elegido, claro u oscuro, en visitas posteriores.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "El almacenamiento local no es una cookie HTTP tradicional. Se guarda en el navegador y, por lo general, puede borrarse desde la configuración del navegador.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "En el código revisado al preparar esta política no se identificó ninguna integración de Google Analytics ni de Google AdSense. Sin embargo, la infraestructura de alojamiento, el comportamiento del navegador y las futuras integraciones pueden implicar tecnologías adicionales. Por ello, la configuración activa del sitio debe comprobarse antes del lanzamiento y cada vez que se realicen cambios.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "3. Tipos de tecnologías que podrían utilizarse",
        blocks: [
          {
            type: "subsection",
            heading: "Tecnologías esenciales y funcionales",
            blocks: [
              {
                type: "paragraph",
                content: [
                  "Estas tecnologías pueden ser necesarias para el funcionamiento del sitio web, contribuir a su seguridad y recordar opciones como el tema visual seleccionado.",
                ],
              },
            ],
          },
          {
            type: "subsection",
            heading: "Tecnologías de análisis",
            blocks: [
              {
                type: "paragraph",
                content: [
                  "Se está considerando una posible integración futura de Google Analytics. Si se activa, podría ayudarnos a comprender cómo utilizan los visitantes el sitio web, qué páginas y herramientas consultan y cuál es el rendimiento del sitio.",
                ],
              },
            ],
          },
          {
            type: "subsection",
            heading: "Tecnologías publicitarias",
            blocks: [
              {
                type: "paragraph",
                content: [
                  "Google AdSense podría incorporarse en el futuro. Si se activa, podría utilizar tecnologías para mostrar anuncios, medir su rendimiento, limitar la repetición de anuncios y personalizar la publicidad cuando esté permitido y de acuerdo con los requisitos de consentimiento aplicables.",
                ],
              },
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "4. Tus opciones",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Por lo general, puedes controlar o eliminar las cookies y los datos del almacenamiento local desde la configuración de tu navegador. Bloquear o eliminar estas tecnologías puede afectar a las preferencias guardadas o al funcionamiento de determinadas funciones del sitio.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Si en el futuro se introducen tecnologías de análisis o publicidad no esenciales, FoxiFile proporcionará un mecanismo de consentimiento adecuado cuando lo exijan la legislación aplicable o las políticas de los servicios correspondientes. La información sobre las opciones disponibles y cómo retirar el consentimiento se facilitará cuando se implementen dichos mecanismos.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "5. Tecnologías de terceros",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Si se activa Google Analytics o Google AdSense, estos proveedores podrían utilizar sus propias cookies o tecnologías similares y tratar información de acuerdo con sus respectivas políticas y condiciones.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Los proveedores concretos, las finalidades, las tecnologías y la configuración se describirán con mayor detalle cuando se configuren esos servicios.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "6. Actualizaciones de esta política",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Esta política puede actualizarse cuando el sitio web comience a utilizar cookies o tecnologías similares adicionales, o cuando cambie su configuración. Se recomienda a los visitantes consultar esta página periódicamente.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "7. Contacto",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Si tienes preguntas sobre esta Política de cookies, puedes ponerte en contacto con el operador del sitio web: ",
              {
                type: "link",
                label: "dgartists@gmail.com",
                href: "mailto:dgartists@gmail.com",
              },
              ".",
            ],
          },
          {
            type: "paragraph",
            content: ["Guy Korenhauzer — FoxiFile"],
          },
        ],
      },
    ],
  },
  terms: {
    title: "Términos de uso",
    intro: "Lee estos términos antes de utilizar FoxiFile.",
    blocks: [
      {
        type: "updated",
        label: "Última actualización:",
        date: "5 de noviembre de 2026",
      },
      {
        type: "section",
        heading: "1. Acerca de estos términos",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Estos Términos de uso regulan el acceso al sitio web FoxiFile y a sus herramientas, así como su utilización. El sitio web es gestionado de forma independiente por Guy Korenhauzer. Al acceder a FoxiFile o utilizarlo, aceptas estos términos. Si no estás de acuerdo, no utilices el sitio web.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "2. Uso permitido",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Puedes utilizar FoxiFile con fines lícitos y de conformidad con estos términos. Eres responsable de garantizar que tu uso del sitio web cumpla la legislación aplicable y no infrinja los derechos de terceros.",
            ],
          },
          {
            type: "paragraph",
            content: ["No debes:"],
          },
          {
            type: "list",
            items: [
              ["Utilizar el sitio web con fines ilícitos, fraudulentos o perjudiciales."],
              ["Intentar interferir en el funcionamiento o la seguridad del sitio web."],
              ["Intentar obtener acceso no autorizado a sistemas o datos."],
              ["Utilizar medios automatizados para interrumpir, sobrecargar o acceder indebidamente al sitio web."],
              ["Subir, procesar o distribuir contenido que no tengas derecho a utilizar."],
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "3. Tus archivos y contenidos",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Sigues siendo responsable de los archivos y contenidos que decidas utilizar con FoxiFile. Debes disponer de todos los derechos y permisos necesarios para procesar esos archivos. También eres responsable de conservar tus propias copias de los archivos originales y de comprobar los resultados generados por las herramientas.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "4. Herramientas y resultados",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile ofrece herramientas para realizar operaciones habituales con archivos. Los resultados pueden variar según el formato y el estado del archivo, las capacidades del navegador y otros factores técnicos. No garantizamos que todas las herramientas funcionen con todos los archivos ni que produzcan resultados que satisfagan todos los requisitos de los usuarios.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Debes revisar el resultado antes de confiar en él, compartirlo o eliminar el archivo original.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "5. Disponibilidad y cambios",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Podemos actualizar, modificar, suspender o interrumpir cualquier parte de FoxiFile en cualquier momento. No garantizamos la disponibilidad ininterrumpida ni que el sitio web esté siempre libre de errores.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "6. Propiedad intelectual",
        blocks: [
          {
            type: "paragraph",
            content: [
              "El nombre FoxiFile, la identidad de marca, el diseño del sitio web y los materiales originales del sitio están protegidos por las leyes de propiedad intelectual aplicables. Estos términos no te otorgan la propiedad de dichos materiales. No puedes copiar ni explotar comercialmente los materiales del sitio web, salvo cuando lo permita la ley o cuentes con autorización previa.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "7. Servicios y enlaces de terceros",
        blocks: [
          {
            type: "paragraph",
            content: [
              "El sitio web puede incluir enlaces a servicios de terceros o integraciones con ellos. Dichos servicios se rigen por sus propios términos y políticas. No somos responsables de los sitios web, servicios ni contenidos de terceros.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "8. Exención y limitación de responsabilidad",
        blocks: [
          {
            type: "paragraph",
            content: [
              "En la medida permitida por la legislación aplicable, FoxiFile se proporciona «tal cual» y «según disponibilidad», sin garantías que no puedan excluirse legalmente. Nada de lo dispuesto en estos términos excluye ni limita derechos o responsabilidades que no puedan excluirse o limitarse conforme a la legislación aplicable.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "9. Cambios en estos términos",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Estos términos pueden actualizarse periódicamente. La versión más reciente se publicará en esta página junto con su fecha de actualización. Si continúas utilizando FoxiFile después de una actualización, reconoces los términos revisados, en la medida permitida por la legislación aplicable.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "10. Contacto",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Puedes enviar tus preguntas sobre estos términos a ",
              {
                type: "link",
                label: "dgartists@gmail.com",
                href: "mailto:dgartists@gmail.com",
              },
              ".",
            ],
          },
        ],
      },
    ],
  },
  disclaimer: {
    title: "Aviso legal",
    intro: "Información importante sobre el uso de FoxiFile y sus herramientas.",
    blocks: [
      {
        type: "section",
        heading: "Información general",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile ofrece herramientas en línea para trabajar con archivos PDF e imágenes. El sitio web y sus herramientas se proporcionan con fines informativos y prácticos generales. No sustituyen el asesoramiento profesional cuando este sea necesario.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Precisión de los resultados",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Aunque nos esforzamos por ofrecer herramientas útiles y fiables, no podemos garantizar que todas las operaciones produzcan un resultado completo, preciso o adecuado para cada archivo o situación. Revise siempre los archivos procesados antes de confiar en ellos.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Conserve los archivos originales",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Usted es responsable de mantener copias de seguridad de sus archivos originales. No elimine un archivo original ni confíe en un archivo de salida como única copia hasta haber comprobado que el resultado es correcto y utilizable.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Su responsabilidad",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Usted es responsable de los archivos que decide procesar, de los derechos que tiene sobre ellos y de cómo utiliza o distribuye el resultado obtenido. Asegúrese de que su uso cumpla la legislación aplicable y cualquier obligación relacionada con su contenido.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Servicios de terceros",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Las referencias o los enlaces a productos y servicios de terceros se proporcionan por comodidad. No implican necesariamente una recomendación o aprobación, y su disponibilidad y condiciones pueden cambiar.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "No se ofrece asesoramiento profesional",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile no ofrece asesoramiento jurídico, financiero, médico ni ningún otro tipo de asesoramiento profesional regulado. Consulte a un profesional cualificado cuando necesite asesoramiento específico para sus circunstancias.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Contacto",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Si tiene preguntas sobre este aviso legal, puede ponerse en contacto con nosotros en ",
              {
                type: "link",
                label: "dgartists@gmail.com",
                href: "mailto:dgartists@gmail.com",
              },
              ".",
            ],
          },
        ],
      },
    ],
  },
};
