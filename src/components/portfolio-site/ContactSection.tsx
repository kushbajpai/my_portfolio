import { Download, Github, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { KaggleIcon } from '@/components/ui/KaggleIcon';
import { profile } from '@/data/profile';
import { ContactForm } from './ContactForm';
import { Section } from './Section';

export function ContactSection() {
  const linkClass = 'text-primary underline underline-offset-4';
  const buttons = [
    { label: 'LinkedIn', href: profile.socials.linkedin, icon: Linkedin },
    { label: 'GitHub', href: profile.socials.github, icon: Github },
    { label: 'Kaggle', href: profile.socials.kaggle, icon: KaggleIcon },
    { label: 'Resume', href: profile.resumeUrl, icon: Download },
  ];

  return (
    <Section id="contact" band title="Let's build something" description={profile.contact.subheadline}>
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <address className="space-y-1 not-italic">
            <p>
              <a href={`mailto:${profile.email}`} className={linkClass}>
                {profile.email}
              </a>
            </p>
            <p>
              <a href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`} className={linkClass}>
                {profile.phone}
              </a>
            </p>
            <p>{profile.location}</p>
          </address>
          <p className="mt-5 max-w-[62ch] text-muted-foreground">{profile.contact.currently}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {buttons.map(({ label, href, icon: Icon }) => (
              <Button key={label} asChild variant="outline" size="lg" className="rounded-full px-5">
                <a href={href} target="_blank" rel="noopener noreferrer">
                  <Icon /> {label}
                </a>
              </Button>
            ))}
          </div>
        </div>
        <ContactForm />
      </div>
    </Section>
  );
}
