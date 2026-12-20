import { Download, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { profile } from '@/data/profile';
import { Button } from '@/components/ui/button';
import { KaggleIcon } from '@/components/ui/KaggleIcon';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from './Section';

export function ContactSection() {
  const contactItems = [
    { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
    { icon: MapPin, label: 'Location', value: profile.location, href: undefined as string | undefined },
  ];

  return (
    <Section
      id="contact"
      eyebrow="Get in touch"
      title="Let's build something."
      description={profile.contact.subheadline}
    >
      <div className="grid lg:grid-cols-2 gap-6">
        <Reveal className="surface-card rounded-xl border border-border p-8 flex flex-col">
          <h3 className="text-xl font-semibold mb-6">Reach out directly</h3>
          <ul className="space-y-5">
            {contactItems.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-center gap-4">
                <span className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary shrink-0">
                  <Icon className="size-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
                  {href ? (
                    <a href={href} className="text-foreground hover:text-primary transition-colors break-all">
                      {value}
                    </a>
                  ) : (
                    <div className="text-foreground">{value}</div>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-8 flex flex-wrap gap-3">
            <Button asChild variant="outline" className="rounded-full">
              <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer">
                <Linkedin /> LinkedIn
              </a>
            </Button>
            <Button asChild variant="outline" className="rounded-full">
              <a href={profile.socials.github} target="_blank" rel="noopener noreferrer">
                <Github /> GitHub
              </a>
            </Button>
            <Button asChild variant="outline" className="rounded-full">
              <a href={profile.socials.kaggle} target="_blank" rel="noopener noreferrer">
                <KaggleIcon /> Kaggle
              </a>
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="surface-card rounded-xl border border-border p-8 relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-30 pointer-events-none"
            style={{ background: 'var(--gradient-hero)' }}
            aria-hidden
          />
          <div className="relative">
            <h3 className="text-xl font-semibold mb-3">Currently</h3>
            <p className="text-muted-foreground leading-relaxed">{profile.contact.currently}</p>
            <div className="mt-6 flex items-center gap-2 text-sm">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-primary" />
              </span>
              <span className="text-muted-foreground">Available for new conversations</span>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-full">
                <a href={`mailto:${profile.email}`}>
                  <Mail /> Start a conversation
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full">
                <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
                  <Download /> Download Resume
                </a>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
