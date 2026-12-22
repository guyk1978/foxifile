import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Create a Strong Password in Your Browser",
  intro: "Generate a random password and choose its length and character types. Password generation happens locally in your browser, without sending the password to a server.",
  sections: [
    { heading: "What does the password generator do?", paragraphs: ["The tool creates a random password using the character groups you select. Combine uppercase letters, lowercase letters, numbers, and symbols, then copy the result for an account or service."] },
    { heading: "Who is it for?", paragraphs: ["It is useful when creating a new account, replacing a weak or reused password, or generating a separate password for a website or app."] },
    { heading: "How do you use it?", bullets: ["Choose a password length from 8 to 64 characters.", "Select at least one character group: uppercase, lowercase, numbers, or symbols.", "Optionally exclude confusing characters such as O, 0, l, and 1.", "Generate a password, then use the copy button."] },
    { heading: "Randomness and password strength", paragraphs: ["The generator uses the browser's cryptographic random number API, with unbiased selection and a secure shuffle. The strength indicator estimates entropy from the selected alphabet and password length. It is a theoretical estimate, not a security audit or a guarantee of safety."] },
    { heading: "File handling and privacy", paragraphs: ["No file is needed. Password generation takes place locally in your browser; the generated password is not uploaded to FoxiFile. Copying uses your browser's clipboard permission. Keep the password somewhere secure and never share it."] }
  ],
  articleLink: { label: "Learn how to create a strong password", href: "/articles/password-generator-without-uploading/" }
};

export default content;