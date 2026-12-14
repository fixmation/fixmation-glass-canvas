import { supabase } from "@/integrations/supabase/client";

export type CustomerInquiryType =
  | "contact"
  | "mobile_app_quote"
  | "enterprise_consultation"
  | "iot_project_inquiry";

export const submitCustomerInquiry = async (
  formType: CustomerInquiryType,
  data: object,
): Promise<void> => {
  const { error } = await supabase.functions.invoke("contact-form-submit", {
    body: { formType, data },
  });

  if (error) {
    throw new Error(error.message || "Unable to send your request. Please try again.");
  }
};