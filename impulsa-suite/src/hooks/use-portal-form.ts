import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import type { FormEvent } from "react";
import { submitPortalForm } from "@/lib/portal-submissions.functions";
import {
  portalSubmissionSchema,
  submissionFromForm,
} from "@/lib/portal-submissions";

export function usePortalForm(sourcePath: string) {
  const submit = useServerFn(submitPortalForm);
  const mutation = useMutation({ mutationFn: submit });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (mutation.isPending || !form.reportValidity()) return;
    let status = form.querySelector<HTMLElement>("[data-portal-status]");
    if (!status) {
      status = document.createElement("p");
      status.dataset["portalStatus"] = "";
      status.setAttribute("role", "status");
      status.setAttribute("aria-live", "polite");
      form.append(status);
    }
    const parsed = portalSubmissionSchema.safeParse(
      submissionFromForm(form, sourcePath),
    );
    if (!parsed.success) {
      status.textContent =
        "Revisa tu nombre, correo electrónico y los campos del formulario.";
      return;
    }
    const buttons = Array.from(
      form.querySelectorAll<HTMLButtonElement | HTMLInputElement>(
        "[type=submit]",
      ),
    );
    buttons.forEach((button) => {
      button.disabled = true;
    });
    status.textContent = "Guardando tu solicitud…";
    try {
      const result = await mutation.mutateAsync({ data: parsed.data });
      status.textContent = result.message;
      if (result.ok) form.reset();
    } catch {
      status.textContent =
        "No pudimos confirmar el envío. Inténtalo nuevamente.";
    } finally {
      buttons.forEach((button) => {
        button.disabled = false;
      });
    }
  }
  return { onSubmit, isPending: mutation.isPending };
}
