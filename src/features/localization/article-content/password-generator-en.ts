import type { ArticleContent, ArticleBlock, ArticleInlineContent } from "./types";

const p = (...content: ArticleInlineContent[]): ArticleBlock => ({ type: "paragraph", content });
const l = (...items: ArticleInlineContent[][]): ArticleBlock => ({ type: "list", items });
const s = (heading: string, ...blocks: ArticleBlock[]): ArticleBlock => ({ type: "section", heading, blocks });
const a = (label: string, href: string): ArticleInlineContent => ({ type: "link", label, href });

const passwordGeneratorArticleEn: ArticleContent = {
  title: "Private Password Generator – Create Strong Passwords in Your Browser",
  description: "Create strong random passwords with a private password generator. Choose a length from 8 to 64 characters and generate passwords locally in your browser.",
  intro: "Creating a strong, unique password is one of the simplest ways to improve the security of your online accounts. A password should be difficult to guess, long enough to resist common attacks, and different from the passwords you use elsewhere. FoxiFile's Private Password Generator helps you create random passwords directly in your browser. Choose the length, select the character types you want to include, and generate a password using your browser's cryptographically secure random number generator. Your password is generated locally and is never sent to a server.",
  readingTime: "8 min read",
  blocks: [
    s("1. What Is a Private Password Generator?",
      p("A private password generator is a tool that creates random passwords while keeping the generation process on your device."),
      p("Instead of choosing a password yourself or reusing a familiar combination, you can generate a random sequence of characters designed to be harder to predict."),
      p("FoxiFile's password generator runs directly in your browser. It does not send the generated password to a server, making it a convenient option when you want to create a password without uploading it.")
    ),
    s("2. Why Use a Strong Random Password?",
      p("Passwords such as names, birthdays, common words, and predictable number sequences can be easier to guess. Reusing the same password across multiple websites also creates a risk: if one account is compromised, other accounts using that password may be exposed."),
      p("A strong random password helps reduce these risks by avoiding predictable patterns."),
      p("For better account security:"),
      l(
        ["Use a different password for every account."],
        ["Prefer longer passwords."],
        ["Include a variety of character types."],
        ["Avoid personal information and common phrases."],
        ["Store your passwords securely in a trusted password manager."]
      )
    ),
    s("3. How to Generate a Password Online",
      p("Creating a password with FoxiFile takes only a few steps:"),
      l(
        ["Open the ", a("Password Generator tool", "/tools/password-generator/"), "."],
        ["Choose the password length using the length slider."],
        ["Select the character types you want to include."],
        ["Optionally enable the setting to exclude confusing characters."],
        ["Select **Generate Password**."],
        ["Copy the generated password and use it for your account."]
      ),
      p("The tool displays the generated password in an output field, together with its character count and an estimated strength level.")
    ),
    s("4. Choose Your Password Length",
      p("Password length is an important factor in password security. A longer random password generally offers more possible combinations, making it harder to guess."),
      p("FoxiFile lets you choose a password length from **8 to 64 characters**."),
      p("You can adjust the length to suit the requirements of the website or service where you plan to use the password."),
      p("When supported by the service, choosing a longer password is generally preferable. Always check the destination website's password requirements before generating one.")
    ),
    s("5. Customize Character Types",
      p("You can control which character groups are included in your generated password."),
      p("The available options are:"),
      l(
        ["**Uppercase letters:** A–Z."],
        ["**Lowercase letters:** a–z."],
        ["**Numbers:** 0–9."],
        ["**Special symbols:** A selection of punctuation and other symbols."]
      ),
      p("You can combine these groups to create a password that meets different website requirements."),
      p("At least one character group must be selected. The generator also ensures that the generated password includes at least one character from every selected group.")
    ),
    s("6. Exclude Confusing Characters",
      p("Some characters look similar, especially when displayed in certain fonts or on small screens. For example, uppercase O and zero can be difficult to distinguish. The same can happen with lowercase l and the number 1."),
      p("FoxiFile includes an option to exclude these confusing characters:"),
      l(
        ["O"],
        ["0"],
        ["l"],
        ["1"]
      ),
      p("Enable this setting when you want a password that is easier to read, copy, or enter manually."),
      p("This option changes the available character set used during generation.")
    ),
    s("7. How Secure Is the Password Generation?",
      p("The quality of a random password depends partly on how its characters are selected."),
      p("FoxiFile uses the browser's `crypto.getRandomValues()` API instead of the ordinary `Math.random()` function. This API provides cryptographically secure random values."),
      p("The generator also uses rejection sampling when selecting random characters. This avoids introducing modulo bias into the selection process. It then securely shuffles the generated characters."),
      p("The result is a random password created using browser-provided cryptographic randomness."),
      p("As with any password tool, the security of your account also depends on how you store and use the password. Use unique passwords and protect them with a trusted password manager where possible.")
    ),
    s("8. Understand the Estimated Password Strength",
      p("After generating a password, FoxiFile displays an estimated strength level:"),
      l(
        ["Weak"],
        ["Fair"],
        ["Strong"],
        ["Very strong"]
      ),
      p("The estimate is based on the password length and the size of the available character set."),
      p("A larger character set and a longer password increase the number of possible combinations. The tool uses this information to calculate an entropy estimate in bits."),
      p("This is a mathematical estimate of the password's search space. It is not a guarantee against every attack and does not check whether a password has appeared in a data breach or is known to attackers.")
    ),
    s("9. Generate Passwords Without Uploading Them",
      p("When creating a password, privacy matters. You should not need to send a newly generated password to an external server just to create it."),
      p("FoxiFile generates passwords locally in your browser using the browser's cryptographic random number generator."),
      p("**Your generated password is never sent to a server.** The generation process does not require uploading a file, creating an account, or providing personal information."),
      p("Once generated, you can copy the password directly from the output field."),
      p("Remember that copying a password places it on your device's clipboard. Be careful when using shared devices, and avoid pasting passwords into untrusted applications or websites.")
    ),
    s("10. Create a Unique Password for Every Account",
      p("A strong password is most useful when it is unique to the account it protects."),
      p("Avoid using one password for multiple services. If a website experiences a security breach, reused passwords may put your other accounts at risk."),
      p("A practical approach is to:"),
      l(
        ["Generate a separate random password for each account."],
        ["Use a length supported by the service."],
        ["Include different character types when allowed."],
        ["Save the password in a trusted password manager."],
        ["Never share passwords through unsecured messages."]
      ),
      p("FoxiFile's Private Password Generator makes it easy to create random passwords in your browser, with control over length and character selection.")
    )
  ],
  faqTitle: "Frequently Asked Questions",
  faq: [
    {
      question: "Is FoxiFile's Password Generator free?",
      answer: ["Yes. You can use the Password Generator to create random passwords in your browser without creating an account."]
    },
    {
      question: "Are generated passwords uploaded to a server?",
      answer: ["No. Passwords are generated locally in your browser and are never sent to a server."]
    },
    {
      question: "How long can a generated password be?",
      answer: ["You can choose any length from 8 to 64 characters using the length slider."]
    },
    {
      question: "Can I generate a password with numbers and symbols?",
      answer: ["Yes. You can select uppercase letters, lowercase letters, numbers, and special symbols. You can choose one or combine multiple character groups."]
    },
    {
      question: "What does the confusing characters option do?",
      answer: ["It removes uppercase O, zero, lowercase l, and the number 1 from the available characters. This can make a password easier to read and enter manually."]
    },
    {
      question: "How does the password strength estimate work?",
      answer: ["The estimate is based on the password length and the number of available characters. It calculates an approximate entropy value and displays a corresponding strength level. It does not check passwords against leaked-password databases."]
    }
  ],
  relatedTool: {
    label: "Password Generator",
    href: "/tools/password-generator/"
  }
};

export default passwordGeneratorArticleEn;