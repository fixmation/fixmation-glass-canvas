import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Building2, CalendarDays, DollarSign, FileText, Mail, Users } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import GlassCard from "@/components/GlassCard";
import { submitCustomerInquiry } from "@/lib/submitCustomerInquiry";

const quoteSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  company: z.string().optional(),
  description: z.string().min(20, "Please describe your project in at least 20 characters."),
  budget: z.string().min(1, "Please select an estimated budget."),
  timeline: z.string().min(1, "Please select an estimated timeline."),
});

export const WebApplicationQuoteForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const form = useForm<z.infer<typeof quoteSchema>>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      description: "",
      budget: "",
      timeline: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof quoteSchema>) => {
    setIsSubmitting(true);
    try {
      await submitCustomerInquiry("web_application_quote", values);
      toast.success("Project request sent", {
        description: "Thanks for sharing your project. Our team will follow up to discuss the next steps.",
      });
      form.reset();
    } catch (error) {
      toast.error("Project request could not be sent", {
        description: error instanceof Error ? error.message : "Please try again or email info@fixmation.online.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <GlassCard>
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white/95 sm:text-3xl">Tell us about your web application</h2>
        <p className="mt-2 text-gray-700 dark:text-white/80">
          Share your goals and we will follow up with questions and a scoped proposal.
        </p>
      </div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          <div className="grid gap-4 md:grid-cols-2">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2"><Users aria-hidden="true" className="h-4 w-4" />Full name</FormLabel>
                  <FormControl><Input autoComplete="name" placeholder="Your name" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2"><Mail aria-hidden="true" className="h-4 w-4" />Business or contact email</FormLabel>
                  <FormControl><Input autoComplete="email" type="email" placeholder="you@company.com" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <FormField
            control={form.control}
            name="company"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="flex items-center gap-2"><Building2 aria-hidden="true" className="h-4 w-4" />Company (optional)</FormLabel>
                <FormControl><Input autoComplete="organization" placeholder="Company name" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="flex items-center gap-2"><FileText aria-hidden="true" className="h-4 w-4" />Project overview</FormLabel>
                <FormControl>
                  <Textarea
                    className="min-h-32"
                    placeholder="What should the application help you do? Include key features, users, integrations, or challenges."
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="grid gap-4 md:grid-cols-2">
            <FormField
              control={form.control}
              name="budget"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2"><DollarSign aria-hidden="true" className="h-4 w-4" />Estimated budget</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger><SelectValue placeholder="Select a budget range" /></SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="under-1000-usd">Under USD 1,000</SelectItem>
                      <SelectItem value="1000-5000-usd">USD 1,000 - 5,000</SelectItem>
                      <SelectItem value="5000-10000-usd">USD 5,000 - 10,000</SelectItem>
                      <SelectItem value="10000-25000-usd">USD 10,000 - 25,000</SelectItem>
                      <SelectItem value="over-25000-usd">Over USD 25,000</SelectItem>
                      <SelectItem value="discuss">To be discussed</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormDescription>Indicative project budget, not a fixed service price. Final pricing depends on scope.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="timeline"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2"><CalendarDays aria-hidden="true" className="h-4 w-4" />Estimated timeline</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger><SelectValue placeholder="Select a timeline" /></SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="under-1-month">Under 1 month</SelectItem>
                      <SelectItem value="1-3-months">1 - 3 months</SelectItem>
                      <SelectItem value="3-6-months">3 - 6 months</SelectItem>
                      <SelectItem value="over-6-months">Over 6 months</SelectItem>
                      <SelectItem value="flexible">Flexible</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" disabled={isSubmitting}>
            {isSubmitting ? "Sending request..." : "Send Project Request"}
          </Button>
          <p className="text-center text-xs leading-5 text-gray-600 dark:text-white/65">
            Submitting sends your details to info@fixmation.online so we can respond. See our{" "}
            <a className="font-semibold underline underline-offset-2" href="/privacy-policy">Privacy Policy</a>.
          </p>
        </form>
      </Form>
    </GlassCard>
  );
};
