import { z } from "zod";

export const portalSubmissionSchema = z
  .object({
    sourcePath: z
      .string()
      .regex(/^\/(?!\/)[a-zA-Z0-9/_\-.]*$/)
      .max(200),
    name: z.string().trim().min(1).max(160),
    email: z.string().trim().email().max(254),
    fields: z.record(z.string().max(100), z.string().max(5000)),
    trap: z.string().max(200).default(""),
  })
  .refine(
    (value) => Object.keys(value.fields).length <= 80,
    "Demasiados campos.",
  );

export type PortalSubmission = z.infer<typeof portalSubmissionSchema>;

export function submissionFromForm(
  form: HTMLFormElement,
  sourcePath: string,
): PortalSubmission {
  const fields: Record<string, string> = {};
  for (const [key, value] of new FormData(form)) {
    if (
      typeof value !== "string" ||
      /token|recaptcha|password|secret/i.test(key)
    )
      continue;
    fields[key] = fields[key] ? fields[key] + ", " + value : value;
  }
  const name = fields["nombre-contacto"] ?? fields["nombre"] ?? "";
  const email = fields["email-contacto"] ?? fields["email"] ?? "";
  const trap = fields["company_website"] ?? "";
  delete fields["company_website"];
  return { sourcePath, name, email, fields, trap };
}
