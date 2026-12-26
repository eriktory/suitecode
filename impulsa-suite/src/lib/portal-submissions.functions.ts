import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";
import { portalSubmissionSchema } from "./portal-submissions";

export const submitPortalForm = createServerFn({ method: "POST" })
  .inputValidator(portalSubmissionSchema)
  .handler(async ({ data }) => {
    const { supabaseAdmin } =
      await import("@/integrations/supabase/client.server");
    const id = crypto.randomUUID();
    const isApplication = data.sourcePath === "/trabaja-con-nosotros";
    const result = isApplication
      ? await supabaseAdmin.from("job_applications").insert({
          id,
          name: data.name,
          email: data.email,
          position: data.fields["posicion"] ?? "Bolsa de talento",
          fields: data.fields,
        })
      : await supabaseAdmin.from("contact_submissions").insert({
          id,
          name: data.name,
          email: data.email,
          source_path: data.sourcePath,
          fields: data.fields,
        });
    if (result.error)
      return {
        ok: false,
        message: "No pudimos guardar tu solicitud. Inténtalo nuevamente.",
      };
    if (!data.trap) {
      await notifyOwner(
        {
          subject: isApplication
            ? "IMPULSA Suite: nueva postulación"
            : "IMPULSA Suite: nueva solicitud",
          text:
            `Página: ${data.sourcePath}\nNombre: ${data.name}\nCorreo: ${data.email}\n\n` +
            Object.entries(data.fields)
              .map(([key, value]) => `${key}: ${value}`)
              .join("\n"),
          replyTo: data.email,
        },
        {
          apiKey: process.env["LOVABLE_API_KEY"],
          idempotencyKey: `portal-${id}`,
        },
      );
    }
    return { ok: true, message: "Tu solicitud se ha guardado correctamente." };
  });
