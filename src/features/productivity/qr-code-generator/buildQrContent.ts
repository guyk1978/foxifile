export type QrWifiSecurity = "WPA" | "WPA2" | "WEP" | "none";

export interface QrUrlInput {
  type: "url";
  url: string;
}

export interface QrTextInput {
  type: "text";
  text: string;
}

export interface QrWifiInput {
  type: "wifi";
  ssid: string;
  password: string;
  security: QrWifiSecurity;
  hidden: boolean;
}

export interface QrContactInput {
  type: "contact";
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  organization: string;
  jobTitle: string;
  website: string;
  address: string;
}

export type QrContentInput =
  | QrUrlInput
  | QrTextInput
  | QrWifiInput
  | QrContactInput;

export class QrContentError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "QrContentError";
  }
}

function escapeWifiValue(value: string): string {
  return value.replace(/[\\;,:""]/g, (character) => `\\${character}`);
}

function escapeVCardValue(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\r\n|\r|\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

function normalizeWebsite(value: string, required: boolean): string {
  const trimmed = value.trim();

  if (!trimmed) {
    if (required) {
      throw new QrContentError("URL_REQUIRED");
    }

    return "";
  }

  const candidate = /^[a-zA-Z][a-zA-Z\d+.-]*:/.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  let parsed: URL;

  try {
    parsed = new URL(candidate);
  } catch {
    throw new QrContentError("URL_INVALID");
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new QrContentError("URL_PROTOCOL_INVALID");
  }

  if (!parsed.hostname) {
    throw new QrContentError("URL_INVALID");
  }

  return parsed.toString();
}

function buildUrl(input: QrUrlInput): string {
  return normalizeWebsite(input.url, true);
}

function buildText(input: QrTextInput): string {
  if (!input.text.trim()) {
    throw new QrContentError("TEXT_REQUIRED");
  }

  return input.text;
}

function buildWifi(input: QrWifiInput): string {
  const ssid = input.ssid.trim();

  if (!ssid) {
    throw new QrContentError("WIFI_SSID_REQUIRED");
  }

  if (input.security !== "none" && !input.password) {
    throw new QrContentError("WIFI_PASSWORD_REQUIRED");
  }

  const security = input.security === "none"
    ? "nopass"
    : input.security === "WEP"
      ? "WEP"
      : "WPA";

  const fields = [
    `T:${security}`,
    `S:${escapeWifiValue(ssid)}`,
  ];

  if (input.security !== "none") {
    fields.push(`P:${escapeWifiValue(input.password)}`);
  }

  if (input.hidden) {
    fields.push("H:true");
  }

  return `WIFI:${fields.join(";")};;`;
}

function buildContact(input: QrContactInput): string {
  const firstName = input.firstName.trim();
  const lastName = input.lastName.trim();

  if (!firstName && !lastName) {
    throw new QrContentError("CONTACT_NAME_REQUIRED");
  }

  const fullName = [firstName, lastName].filter(Boolean).join(" ");

  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${escapeVCardValue(lastName)};${escapeVCardValue(firstName)};;;`,
    `FN:${escapeVCardValue(fullName)}`,
  ];

  const phone = input.phone.trim();
  const email = input.email.trim();
  const organization = input.organization.trim();
  const jobTitle = input.jobTitle.trim();
  const address = input.address.trim();

  if (phone) {
    lines.push(`TEL;TYPE=CELL:${escapeVCardValue(phone)}`);
  }

  if (email) {
    lines.push(`EMAIL:${escapeVCardValue(email)}`);
  }

  if (organization) {
    lines.push(`ORG:${escapeVCardValue(organization)}`);
  }

  if (jobTitle) {
    lines.push(`TITLE:${escapeVCardValue(jobTitle)}`);
  }

  const website = normalizeWebsite(input.website, false);

  if (website) {
    lines.push(`URL:${escapeVCardValue(website)}`);
  }

  if (address) {
    lines.push(`ADR;TYPE=HOME:;;${escapeVCardValue(address)};;;;`);
  }

  lines.push("END:VCARD");

  return lines.join("\r\n");
}

export function buildQrContent(input: QrContentInput): string {
  switch (input.type) {
    case "url":
      return buildUrl(input);
    case "text":
      return buildText(input);
    case "wifi":
      return buildWifi(input);
    case "contact":
      return buildContact(input);
  }
}