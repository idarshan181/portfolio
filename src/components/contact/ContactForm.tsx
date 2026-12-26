'use client';

import type { Resolver } from 'react-hook-form';
import type { ContactFormValues } from '@/lib/contact-schema';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';

import { sendContact } from '@/app/actions/send-contact';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { profile } from '@/resources/profile';

const reasons = [
  { value: 'job', label: 'Job opportunity' },
  { value: 'consulting', label: 'Consulting or freelance' },
  { value: 'side-project', label: 'Side project idea' },
  { value: 'mentorship', label: 'Mentorship' },
  { value: 'hi', label: 'Just saying hi' },
  { value: 'other', label: 'Other' },
];

const fieldClass = 'rounded-md border-2 border-ink bg-white text-body shadow-none aria-[invalid=true]:border-destructive focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-ring focus-visible:ring-0 md:text-body';
const controlClass = `h-14 ${fieldClass}`;

const emailLink = (
  <a href={`mailto:${profile.email}`} className="rounded-sm underline underline-offset-4">{profile.email}</a>
);

/** Zod is larger than the rest of the page, so it loads with the first submit. The server checks every message again. */
const checkForm: Resolver<ContactFormValues> = async (values, context, options) => {
  const [{ zodResolver }, { contactFormSchema }] = await Promise.all([import('@hookform/resolvers/zod'), import('@/lib/contact-schema')]);
  return zodResolver(contactFormSchema)(values, context, options);
};

const focusOnMount = (node: HTMLElement | null) => node?.focus();
/** The form was longer than this note. Bring it back into view. */
const showOnMount = (node: HTMLElement | null) => {
  node?.focus({ preventScroll: true });
  node?.scrollIntoView({ block: 'start' });
};

type Failure = { title: string; message: string };

// Server messages may already contain the email address. Link it there, or add it.
function FailureNotice({ title, message }: Failure) {
  const [before, after] = message.replace(/[^.]$/, '$&.').split(profile.email);
  return (
    <div ref={focusOnMount} tabIndex={-1} role="alert" className="scroll-my-28 rounded-lg border-2 border-destructive bg-white p-4 text-body leading-relaxed">
      <p className="font-bold text-destructive">{title}</p>
      <p className="mt-1 text-muted-foreground">
        {before}
        {after === undefined ? ' You can also email ' : null}
        {emailLink}
        {after ?? '.'}
      </p>
    </div>
  );
}

export default function ContactForm() {
  const [failure, setFailure] = useState<Failure | null>(null);
  const [sentFrom, setSentFrom] = useState<string | null>(null);
  // Before hydration a submit would put the message in the URL, so the button waits.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  const form = useForm<ContactFormValues>({
    resolver: checkForm,
    defaultValues: { name: '', email: '', message: '', reason: '' },
  });
  const { isSubmitting } = form.formState;

  const onSubmit = async (data: ContactFormValues) => {
    setFailure(null);
    try {
      const result = await sendContact(data);
      if (result.success) {
        setSentFrom(data.email);
        return;
      }
      setFailure({
        title: 'Your message was not sent',
        message: result.rateLimited ? 'The form can be used once every 10 minutes. Wait a little and try again.' : result.message ?? 'Something went wrong.',
      });
    } catch {
      setFailure({
        title: 'Your message may not have been sent',
        message: 'The connection failed before I could confirm it.',
      });
    }
  };

  if (sentFrom) {
    return (
      <div ref={showOnMount} tabIndex={-1} role="status" className="scroll-mt-10 outline-none md:scroll-mt-56">
        <h3>Message sent</h3>
        <p className="mt-3 text-body leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
          {`It is on its way to my inbox. My reply will go to ${sentFrom}. To add something, email `}
          {emailLink}
          .
        </p>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form
        // A second press while the first is on its way would end the pending state, so it stops here.
        onSubmit={event => isSubmitting ? event.preventDefault() : form.handleSubmit(onSubmit)(event)}
        noValidate
        className="space-y-6"
      >
        <div className="grid gap-6 lg:grid-cols-2">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-body font-bold">Name</FormLabel>
                <FormControl>
                  <Input autoComplete="name" className={controlClass} {...field} />
                </FormControl>
                <FormMessage className="text-base font-medium" />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-body font-bold">Email</FormLabel>
                <FormControl>
                  <Input type="email" autoComplete="email" className={controlClass} {...field} />
                </FormControl>
                <FormMessage className="text-base font-medium" />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={form.control}
          name="reason"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-body font-bold">
                Reason
                {' '}
                <span className="font-medium text-muted-foreground">(optional)</span>
              </FormLabel>
              <FormControl>
                <Select className={controlClass} {...field}>
                  <option value="">Select a reason</option>
                  {reasons.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
                </Select>
              </FormControl>
              <FormMessage className="text-base font-medium" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-body font-bold">Message</FormLabel>
              <FormControl>
                <Textarea rows={6} className={`${fieldClass} py-3 leading-relaxed`} {...field} />
              </FormControl>
              <FormMessage className="text-base font-medium" />
            </FormItem>
          )}
        />
        {failure && <FailureNotice {...failure} />}
        <noscript>
          <p className="text-body text-muted-foreground">
            The form needs JavaScript. Email
            {' '}
            {emailLink}
            {' '}
            instead.
          </p>
        </noscript>
        <Button type="submit" className="w-full aria-disabled:cursor-wait aria-disabled:bg-ink-2 sm:w-auto" disabled={!ready} aria-disabled={isSubmitting}>
          {isSubmitting ? 'Sending…' : 'Send message'}
        </Button>
        <span role="status" className="sr-only">{isSubmitting ? 'Sending your message' : ''}</span>
      </form>
    </Form>
  );
}
