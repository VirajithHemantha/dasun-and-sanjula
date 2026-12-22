// Personalised links look like {baseURL}/{guestName}, plus ?p=<code> when a title or "Family" applies.
// "Dear" needs no code: the greeting already starts with "Dear", so it adds nothing to the name.

export const PREFIXES = [
  { label: "Mr.", code: "mr" },
  { label: "Mrs.", code: "mrs" },
  { label: "Miss", code: "miss" },
  { label: "Mr. & Mrs.", code: "mr-mrs" },
  { label: "Family", code: "family" },
  { label: "Dear", code: "" },
] as const;

export type PrefixLabel = (typeof PREFIXES)[number]["label"];

const cleanName = (name: string) => name.trim().replace(/\s+/g, " ");

export const displayName = (prefix: PrefixLabel, guestName: string) => {
  const name = cleanName(guestName);
  if (prefix === "Dear") return name;
  if (prefix === "Family") return `${name} and Family`;
  return `${prefix} ${name}`;
};

// Also escapes punctuation that chat apps tend to cut off the end of a link, e.g. "Perera Jr."
const encodeName = (name: string) =>
  encodeURIComponent(cleanName(name)).replace(
    /[.!'()*~]/g,
    (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`,
  );

export const buildGuestLink = (baseUrl: string, prefix: PrefixLabel, guestName: string) => {
  const code = PREFIXES.find((p) => p.label === prefix)?.code;
  return `${baseUrl}/${encodeName(guestName)}${code ? `?p=${code}` : ""}`;
};

/** Display name for the guest a link was made for, or null for the general invitation. */
export const readGuest = (pathname: string, search: string): string | null => {
  let name: string;
  try {
    name = cleanName(decodeURIComponent(pathname.replace(/^\/+|\/+$/g, "")));
  } catch {
    return null;
  }
  if (!name || name === "index.html") return null;

  // A hand-typed link such as /sanjaya still shows as "Sanjaya".
  if (name === name.toLowerCase()) name = name.replace(/(^|\s)[a-z]/g, (c) => c.toUpperCase());

  const code = new URLSearchParams(search).get("p") ?? "";
  const prefix = PREFIXES.find((p) => p.code === code)?.label ?? "Dear";
  return displayName(prefix, name);
};
