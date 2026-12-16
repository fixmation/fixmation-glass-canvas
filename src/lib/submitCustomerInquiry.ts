import { supabase } from "@/integrations/supabase/client";

export type CustomerInquiryType =
  | "contact"
  | "mobile_app_quote"
  | "enterprise_consultation"
  | "iot_project_inquiry"
  | "web_application_quote";

export const submitCustomerInquiry = async (
  formType: CustomerInquiryType,
  data: object,
): Promise<void> => {
  const { error } = await supabase.functions.invoke("contact-form-submit", {
    body: { formType, data },
  });

  if (error) {
    if (error.name === "FunctionsFetchError") {
      const cause = error.context instanceof Error ? ` (${error.context.message})` : "";
      throw new Error(
        `Could not reach the Supabase inquiry function. Verify the project URL and DNS and that the function is deployed.${cause}`,
      );
    }

    if (error.context instanceof Response) {
      const responseBody: unknown = await error.context.clone().json().catch(() => null);
      if (
        typeof responseBody === "object" &&
        responseBody !== null &&
        "error" in responseBody &&
        typeof responseBody.error === "string"
      ) {
        throw new Error(responseBody.error);
      }
      throw new Error(`The inquiry service returned HTTP ${error.context.status}. Please try again.`);
    }

    if (error.context instanceof Error) {
      throw new Error(`${error.message}: ${error.context.message}`);
    }
    throw new Error(error.message || "Unable to send your request. Please try again.");
  }
};