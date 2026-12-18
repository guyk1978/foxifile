import type { ArticleContentDictionary } from "./types";

export const articleContentEn: ArticleContentDictionary = {
  "wifi-qr-code-not-working": {
    title: "WiFi QR Code Not Working? Here's How to Fix It",
    description:
      "Having trouble with a WiFi QR code? Learn how to fix scanning, connection, password, security, and hidden network problems.",
    intro:
      "A WiFi QR code should make connecting to a wireless network simple: scan the code and join the network without typing the password. But sometimes the camera does not recognize the code, the phone scans it but cannot connect, or the network reports that the password is incorrect. The good news is that most of these problems have a straightforward explanation. This guide walks through the most common causes and shows you how to troubleshoot them.",
    readingTime: "8 min read",
    blocks: [
      {
        type: "section",
        heading: "1. The camera cannot scan the WiFi QR code",
        blocks: [
          {
            type: "paragraph",
            content: [
              "If your phone camera does not recognize the QR code at all, start by checking the image itself. A code that is too small, blurry, distorted, or poorly lit may be difficult for the camera to read."
            ]
          },
          {
            type: "list",
            items: [
              ["Make the QR code larger. If it is printed, try a larger print size."],
              ["Improve the contrast. A dark code on a light background is usually easiest to scan."],
              ["Avoid glare and reflections, especially when scanning a screen."],
              ["Keep the entire code visible, including the clear margin around its edges."],
              ["Clean your camera lens and hold the phone steady."],
              ["Try the built-in camera app or another QR scanning option supported by your device."]
            ]
          },
          {
            type: "paragraph",
            content: [
              "If the code is displayed on the same phone you are using to scan it, open the image on another device or use a QR reader that can import an image."
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "2. The QR code scans, but the phone will not connect",
        blocks: [
          {
            type: "paragraph",
            content: [
              "A successful scan does not necessarily mean the phone has joined the network. The QR code contains network details, and the device still needs to find the correct WiFi network and authenticate with it."
            ]
          },
          {
            type: "list",
            items: [
              ["Check that the router is powered on and the WiFi network is available."],
              ["Move closer to the router and try again."],
              ["Make sure the network name shown by the phone matches the intended network."],
              ["Check whether the router has reached its device limit or has access restrictions enabled."],
              ["Turn WiFi off and on again, then scan the code once more."]
            ]
          },
          {
            type: "paragraph",
            content: [
              "If other devices also cannot connect, the problem may be with the router or internet service rather than the QR code."
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "3. The WiFi QR code says the password is incorrect",
        blocks: [
          {
            type: "paragraph",
            content: [
              "This is one of the most common reasons a WiFi QR code fails. The code may contain an old password, a typo, or details for a different network."
            ]
          },
          {
            type: "list",
            items: [
              ["Confirm the current WiFi password in the router settings or with the network administrator."],
              ["Check uppercase and lowercase letters. Passwords are case-sensitive."],
              ["Look carefully for characters that are easy to confuse, such as O and 0 or l and 1."],
              ["Check whether the router password was changed after the QR code was created."],
              ["If the network name or password changed, generate a new QR code."]
            ]
          },
          {
            type: "callout",
            title: "Important",
            content: [
              "A WiFi QR code does not automatically update when you change your router password. Anyone using an old code may still be trying to connect with the previous credentials."
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "4. Special characters in the WiFi password",
        blocks: [
          {
            type: "paragraph",
            content: [
              "WiFi passwords can contain punctuation and special characters, including semicolons, commas, quotation marks, backslashes, and colons. These characters may need special handling when the password is stored inside a QR code."
            ]
          },
          {
            type: "paragraph",
            content: [
              "If a password contains special characters and the QR code was generated incorrectly, a scanning device may interpret part of the password as formatting rather than as password text. The result can be a failed connection even when the password looks correct."
            ]
          },
          {
            type: "list",
            items: [
              ["Use a QR code generator that correctly handles special characters in WiFi credentials."],
              ["Enter the password carefully without adding spaces before or after it."],
              ["Avoid manually editing the encoded QR text unless you understand the required escaping rules."],
              ["Generate a fresh code and test it with the actual network."]
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "5. The WiFi network is hidden",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Some routers are configured not to broadcast their network name, also known as the SSID. A device may have trouble joining a hidden network unless the QR code and the device's scanning process support that configuration."
            ]
          },
          {
            type: "list",
            items: [
              ["Confirm the exact network name, including capitalization and spaces."],
              ["Check whether the router is configured to hide its SSID."],
              ["When creating the QR code, enable the hidden-network option if the generator provides one."],
              ["If the device still cannot connect, try adding the hidden network manually in its WiFi settings."]
            ]
          },
          {
            type: "paragraph",
            content: [
              "A hidden network name is not a substitute for strong WiFi security. Use a strong password and the security options supported by your router and devices."
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "6. Check the WiFi security type",
        blocks: [
          {
            type: "paragraph",
            content: [
              "WiFi networks use security settings that determine how devices authenticate. If the QR code describes a security type that does not match the router, or the device does not support that configuration, the connection may fail."
            ]
          },
          {
            type: "list",
            items: [
              ["Check the security mode configured on the router."],
              ["Make sure the QR code was created with the matching security option."],
              ["Check whether the connecting device supports the router's security configuration."],
              ["If you manage the router, consult its documentation before changing security settings."]
            ]
          },
          {
            type: "paragraph",
            content: [
              "Do not weaken your network security just to make an old device connect. First check for device updates and confirm which security modes are supported."
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "7. The QR code works on one device but not another",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Different phones and operating systems may handle WiFi QR codes differently. One device may recognize the code and offer to join the network, while another may only display the encoded text or may not support automatic WiFi joining."
            ]
          },
          {
            type: "list",
            items: [
              ["Update the device's operating system and camera app where possible."],
              ["Try scanning with the built-in camera rather than an unfamiliar third-party app."],
              ["If the scan displays text instead of a connection prompt, check whether the device supports WiFi QR actions."],
              ["Try connecting manually using the same network name and password."]
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "8. Create a new WiFi QR code",
        blocks: [
          {
            type: "paragraph",
            content: [
              "If you have checked the network details and the existing code still does not work, creating a fresh QR code is often the simplest solution. Make sure you use the current network name, password, and security settings."
            ]
          },
          {
            type: "list",
            items: [
              ["Open the WiFi QR code generator."],
              ["Enter the exact network name (SSID)."],
              ["Choose the correct security type."],
              ["Enter the current WiFi password, if the network uses one."],
              ["Enable the hidden-network option if the network does not broadcast its name."],
              ["Generate the QR code and save it in a clear, high-quality format."]
            ]
          },
          {
            type: "paragraph",
            content: [
              "You can create a replacement using ",
              {
                type: "link",
                label: "FoxiFile's QR Code Generator",
                href: "/tools/qr-code-generator/"
              },
              "."
            ]
          },
          {
            type: "callout",
            title: "Privacy reminder",
            content: [
              "A WiFi QR code contains connection details, which may include your network password. Treat the generated code like a password: share it only with people you trust. The FoxiFile QR tool processes QR generation in your browser; the QR code content is not uploaded by the generator."
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "9. Test the QR code before printing or sharing it",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Before putting a WiFi QR code on a poster, menu, guest information sheet, or noticeboard, test it with a phone that is not already connected to the network."
            ]
          },
          {
            type: "list",
            items: [
              ["Scan the code from the final printed copy or displayed image."],
              ["Confirm that the network name is correct."],
              ["Complete the connection and check that the device joins the intended network."],
              ["Test with another supported device if possible."],
              ["Retest whenever the WiFi password or network settings change."]
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "10. Share WiFi access safely",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Anyone who can scan a WiFi QR code may be able to obtain the connection details encoded in it. Avoid publishing a code for a private network in a place where unintended visitors can access it."
            ]
          },
          {
            type: "list",
            items: [
              ["Consider creating a separate guest network for visitors."],
              ["Use a strong password and change it if it has been exposed."],
              ["Share printed codes only in places where the intended users can access them."],
              ["Review guest-network access and router settings periodically."]
            ]
          }
        ]
      }
    ],
    faqTitle: "Frequently Asked Questions",
    faq: [
      {
        question: "Why does my WiFi QR code scan but not connect?",
        answer: [
          "The code may contain an incorrect network name, an outdated password, or a security setting that does not match the router. The network may also be unavailable or the device may not support automatic WiFi joining."
        ]
      },
      {
        question: "Can a WiFi QR code stop working after I change my password?",
        answer: [
          "Yes. The QR code contains the credentials that were entered when it was created. If you change the router password, create and share a new code."
        ]
      },
      {
        question: "Can special characters break a WiFi QR code?",
        answer: [
          "They can cause problems if the generator does not encode them correctly. Use a generator that handles special characters and test the finished code with your network."
        ]
      },
      {
        question: "Can I use a QR code for a hidden WiFi network?",
        answer: [
          "Often, yes, if the generator supports a hidden-network setting and the scanning device supports the connection process. You may need to enter the network details manually on some devices."
        ]
      },
      {
        question: "Why does my WiFi QR code work on Android but not on iPhone, or the other way around?",
        answer: [
          "Device and operating-system support can differ. Update the device, try its built-in camera, and check whether it supports automatic WiFi QR connections."
        ]
      },
      {
        question: "Is it safe to share a WiFi QR code?",
        answer: [
          "A WiFi QR code can reveal the network credentials to people who scan it. Share it only with intended users, and consider using a separate guest network for visitors."
        ]
      }
    ],
    relatedTool: {
      label: "Create a WiFi QR Code",
      href: "/tools/qr-code-generator/"
    }
  }
};

export default articleContentEn;