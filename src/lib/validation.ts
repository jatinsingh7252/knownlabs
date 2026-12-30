export const ALLOWED_SERVICES = [
  "Website Development",
  "UI/UX Design",
  "App Development",
  "SEO",
  "Social Media Management",
  "Video Editing",
  "Something else",
] as const;

const BLOCKED_EMAIL_DOMAINS = new Set([
  "example.com",
  "example.org",
  "example.net",
  "test.com",
  "test.in",
  "fake.com",
  "mailinator.com",
  "tempmail.com",
  "yopmail.com",
  "guerrillamail.com",
  "10minutemail.com",
  "trashmail.com",
  "abc.com",
  "xyz.com",
]);

const DUMMY_PHONES = new Set([
  "1234567890",
  "0123456789",
  "9876543210",
  "9012345678",
  "6789012345",
  "7890123456",
  "8901234567",
  "1122334455",
  "9988776655",
]);

export function validateName(raw: string): string {
  const s = String(raw || "").trim();
  if (!s) return "Please enter your full name.";
  if (s.length < 2) return "Name must be at least 2 characters.";
  if (s.length > 80) return "Name looks too long (max 80 characters).";
  if (!/[a-zA-Z]{2,}/.test(s))
    return "Please enter a valid name using letters.";
  if (/^(.)\1{2,}$/i.test(s.replace(/\s+/g, "")))
    return "Please enter your real name.";
  return "";
}

export function validatePhone(raw: string): {
  error: string;
  normalized: string;
} {
  const s = String(raw || "").trim();
  if (!s)
    return { error: "Phone / WhatsApp number is required.", normalized: "" };
  if (/[^+\d\s().-]/.test(s)) {
    return {
      error: "Phone number can only contain digits, +, spaces, or dashes.",
      normalized: "",
    };
  }

  const hasPlus = s.startsWith("+");
  const digits = s.replace(/\D/g, "");

  if (hasPlus) {
    if (digits.length < 8 || digits.length > 15) {
      return {
        error:
          "Enter a valid international number (8–15 digits with country code).",
        normalized: "",
      };
    }
    if (digits.startsWith("91")) {
      const local = digits.slice(2);
      if (local.length !== 10 || !/^[6-9]/.test(local)) {
        return {
          error:
            "Indian +91 number must be 10 digits starting with 6, 7, 8, or 9.",
          normalized: "",
        };
      }
      if (
        /^(\d)\1{9}$/.test(local) ||
        /(\d)\1{6,}/.test(local) ||
        DUMMY_PHONES.has(local)
      ) {
        return {
          error: "Please enter an active personal or business phone number.",
          normalized: "",
        };
      }
    } else if (
      /^(\d)\1+$/.test(digits) ||
      /(\d)\1{6,}/.test(digits) ||
      DUMMY_PHONES.has(digits.slice(-10))
    ) {
      return {
        error: "Please enter a real, reachable phone number.",
        normalized: "",
      };
    }
    return { error: "", normalized: "+" + digits };
  }

  let local = digits;
  if (local.length === 11 && local.startsWith("0")) {
    local = local.slice(1);
  } else if (local.length === 12 && local.startsWith("91")) {
    local = local.slice(2);
  }

  if (local.length !== 10) {
    return {
      error: "Enter a valid 10-digit mobile number (or include +country code).",
      normalized: "",
    };
  }
  if (!/^[6-9]/.test(local)) {
    return {
      error: "Indian mobile numbers must start with 6, 7, 8, or 9.",
      normalized: "",
    };
  }
  if (
    /^(\d)\1{9}$/.test(local) ||
    /(\d)\1{6,}/.test(local) ||
    DUMMY_PHONES.has(local)
  ) {
    return {
      error:
        "Please enter a real WhatsApp / phone number (test numbers aren't accepted).",
      normalized: "",
    };
  }

  return { error: "", normalized: "+91" + local };
}

export function validateEmail(raw: string): string {
  const s = String(raw || "").trim().toLowerCase();
  if (!s) return "";
  if (!/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(s)) {
    return "Please enter a valid email address (e.g. name@company.com).";
  }
  const [local, domain] = s.split("@");
  if (!local || local.length < 2 || BLOCKED_EMAIL_DOMAINS.has(domain)) {
    return "Please enter a real business or personal email address.";
  }
  return "";
}

export function validateCompany(raw: string): string {
  const s = String(raw || "").trim();
  if (!s) return "";
  if (s.length < 2) return "Brand or website must be at least 2 characters.";
  if (s.includes(".") && /\s/.test(s)) {
    return "Website URLs cannot contain spaces.";
  }
  if (
    (s.startsWith("http://") || s.startsWith("https://")) &&
    !/^https?:\/\/[^\s.]+\.[a-zA-Z]{2,}/i.test(s)
  ) {
    return "Please enter a valid website URL (e.g. https://yourbrand.in).";
  }
  return "";
}

export function validateMessage(raw: string): string {
  const s = String(raw || "").trim();
  if (!s) return "Please share a brief overview of your project.";
  if (s.length < 15) {
    return "Please share at least 15 characters about your project so we can quote accurately.";
  }
  const wordCount = s
    .split(/\s+/)
    .filter((w) => /[a-zA-Z0-9]{2,}/.test(w)).length;
  if (wordCount < 3 || !/[a-zA-Z]{2,}/.test(s)) {
    return "Please describe your requirements in a few words.";
  }
  return "";
}
