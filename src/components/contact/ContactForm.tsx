'use client';

import type { ContactFormValues } from '@/lib/contact-schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';

import { sendContact } from '@/app/actions/send-contact';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { contactFormSchema } from '@/lib/contact-schema';
import { profile } from '@/resources/profile';

const reasons = [
  { value: 'job', label: 'Job opportunity' },
  { value: 'consulting', label: 'Consulting or freelance' },
  { value: 'side-project', label: 'Side project idea' },
  { value: 'mentorship', label: 'Mentorship' },
  { value: 'hi', label: 'Just saying hi' },
  { value: 'other', label: 'Other' },
];

const fieldClass = 'rounded-lg border-foreground/50 bg-card text-base shadow-none md:text-[15px]';
const controlClass = `h-12 ${fieldClass}`;

const emailLink = (
  <a href={`mailto:${profile.email}`} className="rounded-sm underline underline-offset-4">{profile.email}</a>
);

const focusOnMount = (node: HTMLElement | null) => node?.focus();

type Failure = { title: string; message: string };

// Server messages may already contain the email address. Link it there, or add it.
function FailureNotice({ title, message }: Failure) {
  const [before, after] = message.split(profile.email);
  return (
    <div ref={focusOnMount} tabIndex={-1} role="alert" className="rounded-lg border border-destructive/50 p-4 text-[15px] leading-relaxed">
      <p className="font-medium text-destructive">{title}</p>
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
    resolver: zodResolver(contactFormSchema),
    defaultValues: { name: '', email: '', message: '', reason: '' },
  });
  const { isSubmitting } = form.formState;

  const onSubmit = async (data: ContactFormValues) => {
    if (isSubmitting) {
      return;
    }
    setFailure(null);
    try {
      const result = await sendContact(data);
      if (result.success) {
        setSentFrom(data.email);
        return;
      }
      setFailure({
        title: result.rateLimited ? 'Too many messages' : 'Your message was not sent',
        message: result.message ?? 'Something went wrong.',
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
      <div ref={focusOnMount} tabIndex={-1} role="status" className="border-y py-6 outline-none">
        <h3 className="text-xl font-medium">Message sent</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
          {`It is on its way to my inbox. My reply will go to ${sentFrom}. To add something, email `}
          {emailLink}
          .
        </p>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-6">
        <div className="grid gap-6 lg:grid-cols-2">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input autoComplete="name" className={controlClass} {...field} />
                </FormControl>
                <FormMessage className="text-sm font-normal" />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input type="email" autoComplete="email" className={controlClass} {...field} />
                </FormControl>
                <FormMessage className="text-sm font-normal" />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={form.control}
          name="reason"
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                Reason
                {' '}
                <span className="font-normal text-faint">(optional)</span>
              </FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger ref={field.ref} className={controlClass}>
                    <SelectValue placeholder="Select a reason" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {reasons.map(reason => (
                    <SelectItem key={reason.value} value={reason.value} className="min-h-11 text-[15px]">{reason.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage className="text-sm font-normal" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Message</FormLabel>
              <FormControl>
                <Textarea rows={6} className={`${fieldClass} py-3 leading-relaxed`} {...field} />
              </FormControl>
              <FormMessage className="text-sm font-normal" />
            </FormItem>
          )}
        />
        {failure && <FailureNotice {...failure} />}
        <noscript>
          <p className="text-[15px] text-muted-foreground">
            The form needs JavaScript. Email
            {' '}
            {emailLink}
            {' '}
            instead.
          </p>
        </noscript>
        <Button type="submit" size="lg" className="w-full aria-disabled:opacity-50 sm:w-auto" disabled={!ready} aria-disabled={isSubmitting}>
          {isSubmitting ? 'Sending…' : 'Send message'}
        </Button>
        <span role="status" className="sr-only">{isSubmitting ? 'Sending your message' : ''}</span>
      </form>
    </Form>
  );
}
