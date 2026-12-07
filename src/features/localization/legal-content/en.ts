
import type { LegalContentDictionary } from "../types/legal-content";

export const legalContent: LegalContentDictionary = {
  about: {
    title: "About FoxiFile",
    intro:
      "Simple, practical tools for working with PDF files and images.",
    blocks: [
      {
        type: "section",
        heading: "What is FoxiFile?",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile is an online collection of tools designed to make common PDF and image tasks easier to access and use. The goal is to provide a straightforward experience that helps people complete everyday file tasks without unnecessary complexity.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Our approach",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile focuses on practical functionality, a clear interface, and tools that are easy to understand. We aim to make useful file operations accessible through a simple website.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Who operates FoxiFile?",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile is independently operated by Guy Korenhauzer.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Questions or feedback",
        blocks: [
          {
            type: "paragraph",
            content: [
              "If you have a question, notice a problem, or want to share feedback, please visit our ",
              {
                type: "link",
                label: "Contact page",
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
    title: "Contact",
    intro: "Questions, feedback, or need help with FoxiFile?",
    blocks: [
      {
        type: "section",
        heading: "Get in touch",
        blocks: [
          {
            type: "paragraph",
            content: [
              "For general questions, technical issues, feedback, or privacy-related requests, you can contact the website operator by email.",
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
        heading: "Website operator",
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
        heading: "When contacting us",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Please include a clear description of your question or issue. If you are reporting a technical problem, include the name of the tool and the steps that led to the problem. Do not email sensitive files or personal information unless it is necessary for your request.",
            ],
          },
        ],
      },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    intro:
      "This policy explains how FoxiFile may handle information when you visit or use the website.",
    blocks: [
      {
        type: "updated",
        label: "Last updated:",
        date: "November 5, 2026",
      },
      {
        type: "section",
        heading: "1. Website operator",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile is independently operated by Guy Korenhauzer. For privacy questions or requests, contact: ",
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
        heading: "2. Scope of this policy",
        blocks: [
          {
            type: "paragraph",
            content: [
              "This policy applies to the FoxiFile website and its PDF and image tools. It describes the information that may be handled when you browse the website, use its features, or contact the operator. Individual tools and third-party services may have additional technical requirements or privacy terms.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "3. Files you choose to process",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile is designed to provide browser-based tools for working with PDF files and images. Many file operations are designed to run in your browser. The exact processing method may depend on the tool, file type, browser, and technical implementation.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "We do not intentionally ask you to submit the contents of your files to us merely to use a browser-based tool. However, this statement should not be understood as a guarantee that every feature, browser request, hosting service, or future integration operates in exactly the same way. Please review the information shown by a tool and avoid processing highly sensitive files unless you are comfortable with the relevant technical arrangements.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "You remain responsible for the files you select and for keeping backup copies of important originals.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "4. Information that may be collected",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Depending on how you use the website and how its hosting infrastructure operates, the following categories of information may be processed:",
            ],
          },
          {
            type: "list",
            items: [
              [
                "Technical information, such as IP address, browser type, device information, operating system, and request timestamps, which may be recorded in server or security logs.",
              ],
              [
                "Usage and diagnostic information needed to maintain, secure, and troubleshoot the website, where such information is available.",
              ],
              [
                "Information you choose to include in an email or other communication with the website operator.",
              ],
              [
                "Preferences stored in your browser, such as your selected appearance theme.",
              ],
            ],
          },
          {
            type: "paragraph",
            content: [
              "The website's current code stores the selected theme using browser local storage. Local storage is different from a traditional cookie, but it is a form of information stored on your device.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "5. How information may be used",
        blocks: [
          {
            type: "paragraph",
            content: ["Information may be used, where applicable, to:"],
          },
          {
            type: "list",
            items: [
              ["Operate and provide the website and its tools."],
              ["Remember website preferences stored in your browser."],
              ["Respond to questions, feedback, and support requests."],
              ["Maintain website security and investigate technical problems."],
              ["Understand website performance and improve its features."],
              ["Meet applicable legal obligations and protect legitimate rights."],
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "6. Analytics services",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Google Analytics is planned for a possible future integration. It is not represented as an active service by this policy. If it is enabled, it may collect information about website usage, device and browser characteristics, interactions, and related technical data, depending on the configuration and consent choices available to visitors.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Before enabling analytics, this policy and the website's consent mechanism will be reviewed and updated to describe the actual configuration, purposes, and available choices.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "7. Advertising services",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Google AdSense may be considered for a future integration. It is not represented as an active service by this policy. If advertising is introduced, Google and its advertising partners may use cookies or similar technologies and process information such as browser identifiers, IP address, and interactions with advertisements, in accordance with the applicable configuration and user choices.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Advertising may be personalized or non-personalized depending on the services enabled, applicable requirements, and your consent choices. The relevant advertising providers and their privacy information will be made available when the integration is implemented.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "8. Cookies and similar technologies",
        blocks: [
          {
            type: "paragraph",
            content: [
              "The website may use cookies, local storage, or similar technologies for functionality, preferences, security, analytics, or advertising. The technologies actually used may change as the website develops.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "For more information about current and planned storage technologies, please read our ",
              {
                type: "link",
                label: "Cookie Policy",
                href: "/cookies",
              },
              ".",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "9. Sharing and service providers",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Information may be processed by service providers that help operate, host, secure, or maintain the website. If analytics or advertising services are enabled in the future, relevant information may also be processed by those providers and their partners.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Information may also be disclosed where required by law or where reasonably necessary to protect the website, its operator, visitors, or others. The actual providers and integrations will depend on the services configured for the live website.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "10. International processing",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Website infrastructure and third-party service providers may operate in countries other than the country where you are located. Where personal information is transferred internationally, applicable legal requirements and safeguards will be considered.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "11. Data retention",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Information is retained only for as long as reasonably necessary for the purpose for which it is processed, subject to applicable legal, security, and operational requirements. Specific retention periods may depend on the hosting provider, communication services, and third-party integrations in use.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "12. Your privacy rights",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Depending on your location and the laws that apply, you may have rights to request access to, correction of, deletion of, or information about the processing of personal data, and to object to or restrict certain processing.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "To make a privacy-related request, contact ",
              {
                type: "link",
                label: "dgartists@gmail.com",
                href: "mailto:dgartists@gmail.com",
              },
              ". We may need to verify your identity and clarify the request before responding. Applicable legal exceptions and limitations may apply.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "13. Children's privacy",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile is not designed specifically for children, and the website operator does not knowingly seek to collect personal information from children in violation of applicable law. If you believe a child has provided personal information, please contact us.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "14. Security",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Reasonable technical and organizational measures may be used to help protect information handled through the website. No website, transmission method, or storage system can be guaranteed to be completely secure.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "15. Changes to this policy",
        blocks: [
          {
            type: "paragraph",
            content: [
              "This policy may be updated when the website, its services, or applicable requirements change. The latest version and its update date will be published on this page.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "16. Contact",
        blocks: [
          {
            type: "paragraph",
            content: [
              "For questions or requests relating to this Privacy Policy, contact the website operator: ",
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
  cookies: {
    title: "Cookie Policy",
    intro:
      "This page explains how FoxiFile may use cookies and similar browser storage technologies.",
    blocks: [
      {
        type: "updated",
        label: "Last updated:",
        date: "November 5, 2026",
      },
      {
        type: "section",
        heading: "1. What are cookies?",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Cookies are small text files that websites may store in your browser. They can help websites remember preferences, maintain functionality, understand how visitors use a website, and support advertising.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Similar technologies include local storage, session storage, pixels, tags, and other browser-based identifiers. This policy uses the term “cookies” as a general reference to these technologies unless otherwise stated.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "2. Technologies currently identified",
        blocks: [
          {
            type: "paragraph",
            content: [
              "The website code reviewed for this policy uses browser local storage to remember a visitor’s selected appearance theme. This helps the website display the selected light or dark theme on later visits.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Local storage is not a traditional HTTP cookie. It is stored in the browser and can generally be cleared through the browser’s settings.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "No Google Analytics or Google AdSense integration was identified in the code reviewed when this policy was prepared. Hosting infrastructure, browser behavior, and future integrations may involve additional technologies. The live configuration should therefore be checked before launch and whenever the website changes.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "3. Types of technologies that may be used",
        blocks: [
          {
            type: "subsection",
            heading: "Essential and functional technologies",
            blocks: [
              {
                type: "paragraph",
                content: [
                  "These technologies may be needed to operate the website, support security, and remember choices such as the selected appearance theme.",
                ],
              },
            ],
          },
          {
            type: "subsection",
            heading: "Analytics technologies",
            blocks: [
              {
                type: "paragraph",
                content: [
                  "Google Analytics is being considered for a possible future integration. If enabled, it may help us understand how visitors use the website, which pages and tools are used, and how the website performs.",
                ],
              },
            ],
          },
          {
            type: "subsection",
            heading: "Advertising technologies",
            blocks: [
              {
                type: "paragraph",
                content: [
                  "Google AdSense may be introduced in the future. If enabled, it may use technologies to display advertisements, measure their performance, limit repeated advertisements, and personalize advertising where permitted and based on applicable consent requirements.",
                ],
              },
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "4. Your choices",
        blocks: [
          {
            type: "paragraph",
            content: [
              "You can generally control or remove cookies and local storage through your browser settings. Blocking or deleting these technologies may affect saved preferences or certain website functions.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "If non-essential analytics or advertising technologies are introduced, FoxiFile will provide an appropriate consent mechanism where required by applicable law or service policies. Information about available choices and how to withdraw consent will be provided when those mechanisms are implemented.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "5. Third-party technologies",
        blocks: [
          {
            type: "paragraph",
            content: [
              "If Google Analytics or Google AdSense is enabled, those providers may use their own cookies or similar technologies and process information in accordance with their respective policies and terms.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "The actual providers, purposes, technologies, and settings will be described more specifically when those services are configured.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "6. Updates to this policy",
        blocks: [
          {
            type: "paragraph",
            content: [
              "This policy may be updated when the website begins using additional cookies or similar technologies, or when its configuration changes. Visitors are encouraged to review this page periodically.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "7. Contact",
        blocks: [
          {
            type: "paragraph",
            content: [
              "For questions about this Cookie Policy, contact the website operator: ",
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
    title: "Terms of Use",
    intro: "Please read these terms before using FoxiFile.",
    blocks: [
      {
        type: "updated",
        label: "Last updated:",
        date: "November 5, 2026",
      },
      {
        type: "section",
        heading: "1. About these terms",
        blocks: [
          {
            type: "paragraph",
            content: [
              "These Terms of Use govern your access to and use of the FoxiFile website and its tools. The website is independently operated by Guy Korenhauzer. By accessing or using FoxiFile, you agree to these terms. If you do not agree, please do not use the website.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "2. Permitted use",
        blocks: [
          {
            type: "paragraph",
            content: [
              "You may use FoxiFile for lawful purposes and in accordance with these terms. You are responsible for ensuring that your use of the website complies with applicable laws and does not infringe the rights of others.",
            ],
          },
          {
            type: "paragraph",
            content: ["You must not:"],
          },
          {
            type: "list",
            items: [
              ["Use the website for unlawful, fraudulent, or harmful purposes."],
              ["Attempt to interfere with the website or its security."],
              ["Attempt to gain unauthorized access to systems or data."],
              ["Use automated means to disrupt, overload, or improperly access the website."],
              ["Upload, process, or distribute content that you do not have the right to use."],
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "3. Your files and content",
        blocks: [
          {
            type: "paragraph",
            content: [
              "You retain responsibility for the files and content you choose to use with FoxiFile. You must have all rights and permissions required to process those files. You are responsible for keeping your own copies of original files and for checking the results produced by the tools.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "4. Tools and results",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile provides tools for common file operations. Results may vary depending on file format, file condition, browser capabilities, and other technical factors. We do not guarantee that every tool will work with every file or produce results that meet every user's requirements.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "You should review the output before relying on it, sharing it, or deleting the original file.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "5. Availability and changes",
        blocks: [
          {
            type: "paragraph",
            content: [
              "We may update, modify, suspend, or discontinue any part of FoxiFile at any time. We do not guarantee uninterrupted availability or that the website will always be free from errors.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "6. Intellectual property",
        blocks: [
          {
            type: "paragraph",
            content: [
              "The FoxiFile name, branding, website design, and original website materials are protected by applicable intellectual property laws. These terms do not grant you ownership of those materials. You may not copy or commercially exploit website materials except as permitted by law or with prior permission.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "7. Third-party services and links",
        blocks: [
          {
            type: "paragraph",
            content: [
              "The website may contain links to or integrations with third-party services. Those services are governed by their own terms and policies. We are not responsible for third-party websites, services, or content.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "8. Disclaimer and limitation",
        blocks: [
          {
            type: "paragraph",
            content: [
              "To the extent permitted by applicable law, FoxiFile is provided on an \"as is\" and \"as available\" basis, without warranties that cannot lawfully be excluded. Nothing in these terms excludes or limits rights or liabilities that cannot be excluded or limited under applicable law.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "9. Changes to these terms",
        blocks: [
          {
            type: "paragraph",
            content: [
              "These terms may be updated from time to time. The latest version will be published on this page with its updated date. Your continued use of FoxiFile after an update means you acknowledge the revised terms, to the extent permitted by applicable law.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "10. Contact",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Questions about these terms can be sent to ",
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
    title: "Disclaimer",
    intro: "Important information about using FoxiFile and its tools.",
    blocks: [
      {
        type: "section",
        heading: "General information",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile provides online tools for working with PDF files and images. The website and its tools are provided for general informational and practical purposes. They are not a substitute for professional advice where such advice is required.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Accuracy of results",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Although we aim to make the tools useful and reliable, we cannot guarantee that every operation will produce a complete, accurate, or suitable result for every file or situation. Always review processed files before relying on them.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Keep original files",
        blocks: [
          {
            type: "paragraph",
            content: [
              "You are responsible for maintaining backups of your original files. Do not delete an original or rely on an output as your only copy until you have checked that the result is correct and usable.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Your responsibility",
        blocks: [
          {
            type: "paragraph",
            content: [
              "You are responsible for the files you choose to process, the rights you have to those files, and how you use or distribute the resulting output. Make sure your use complies with applicable laws and any obligations that apply to your content.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Third-party services",
        blocks: [
          {
            type: "paragraph",
            content: [
              "References or links to third-party products and services are provided for convenience. They do not necessarily imply endorsement, and their availability and terms may change.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "No professional advice",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile does not provide legal, financial, medical, or other regulated professional advice. Consult a qualified professional when you need advice specific to your circumstances.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Contact",
        blocks: [
          {
            type: "paragraph",
            content: [
              "If you have questions about this disclaimer, contact ",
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
