import RivetSignup from "@/components/rivet/RivetSignup";
import { RIVET_THEME_CSS } from "@/components/rivet/rivetTheme";

// Rivet fan signup widget (managed in the Rivet dashboard), restyled to the
// original form. Every page that uses it renders its own "Stay Posted" /
// sign-up heading, so Rivet's title/subtitle stay hidden.
export const RIVET_SIGNUP_WIDGET_ID = "ac58efaa-578d-475d-81b6-615095830f21";

interface SignupFormProps {
  /** Kept for existing call sites; Rivet owns the field ids now. */
  inputIdPrefix?: string;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default function SignupForm({ inputIdPrefix }: SignupFormProps) {
  return (
    <div className="mx-auto max-w-md text-left">
      <RivetSignup
        widgetId={RIVET_SIGNUP_WIDGET_ID}
        theme={RIVET_THEME_CSS}
        labels="sr-only"
        header="hidden"
        placeholders={{
          first_name: "First Name",
          last_name: "Last Name",
          email: "Email",
          phone: "555-555-5555",
          zip: "Zip Code",
          country: "Country",
        }}
        requiredMark="*"
        loadingClassName="min-h-[400px] sm:min-h-[340px]"
        fallbackClassName="text-center text-sm text-brown/70 py-6"
      />
    </div>
  );
}
