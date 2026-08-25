"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CONTACT } from "@/lib/site-data";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const firstName = form.get("firstName");
    const lastName = form.get("lastName");
    const email = form.get("email");
    const message = form.get("message");

    const subject = encodeURIComponent(`Enquiry from ${firstName} ${lastName}`);
    const body = encodeURIComponent(`${message}\n\n— ${firstName} ${lastName} (${email})`);
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="firstName" className="text-sm font-medium text-foreground">
            First name
          </label>
          <Input id="firstName" name="firstName" required placeholder="Ada" />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="lastName" className="text-sm font-medium text-foreground">
            Last name
          </label>
          <Input id="lastName" name="lastName" required placeholder="Lovelace" />
        </div>
      </div>
      <div className="space-y-1.5">
        <label htmlFor="email" className="text-sm font-medium text-foreground">
          Email
        </label>
        <Input id="email" name="email" type="email" required placeholder="you@email.com" />
      </div>
      <div className="space-y-1.5">
        <label htmlFor="message" className="text-sm font-medium text-foreground">
          Message
        </label>
        <Textarea
          id="message"
          name="message"
          required
          rows={4}
          placeholder="Tell us what you'd like to know..."
        />
      </div>
      <Button type="submit" size="lg" className="w-full rounded-full sm:w-auto">
        Contact Us
        <Send className="size-4" />
      </Button>
      {sent && (
        <p className="text-sm text-primary">
          Opening your email client to send this to our team — see you soon!
        </p>
      )}
    </form>
  );
}
