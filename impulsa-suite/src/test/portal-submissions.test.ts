import { describe, expect, it } from "vitest";
import {
  portalSubmissionSchema,
  submissionFromForm,
} from "@/lib/portal-submissions";

describe("Portal submissions", () => {
  it("requires a name and a valid email before storing a request", () => {
    expect(
      portalSubmissionSchema.safeParse({
        sourcePath: "/contacto",
        name: "",
        email: "invalid",
        fields: {},
      }).success,
    ).toBe(false);
    expect(
      portalSubmissionSchema.safeParse({
        sourcePath: "/contacto",
        name: "Erik",
        email: "erik@example.com",
        fields: {},
      }).success,
    ).toBe(true);
  });
  it("preserves multiple selected options and excludes credential fields", () => {
    const form = document.createElement("form");
    form.innerHTML =
      '<input name="nombre-contacto" value="Erik"><input name="email-contacto" value="erik@example.com"><input name="producto[]" value="CRM"><input name="producto[]" value="SAC"><input name="recaptcha_response" value="private-token">';
    const input = submissionFromForm(form, "/contacto");
    expect(input.fields["producto[]"]).toBe("CRM, SAC");
    expect(input.fields).not.toHaveProperty("recaptcha_response");
    expect(input.email).toBe("erik@example.com");
  });
});
