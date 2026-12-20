import { Github, Linkedin, Mail } from 'lucide-react';
import { KaggleIcon } from '@/components/ui/KaggleIcon';
import { profile } from '@/data/profile';

export function Footer() {
  const year = new Date().getFullYear();
  const linkClass = 'hover:text-primary transition-colors';
  return (
    <footer className="border-t border-border">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="text-center sm:text-left">
            <p className="font-display font-semibold text-foreground">{profile.name}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{profile.footerRoleLine}</p>
          </div>

          <div className="flex items-center gap-4 text-muted-foreground">
            <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={linkClass}>
              <Linkedin className="size-5" />
            </a>
            <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={linkClass}>
              <Github className="size-5" />
            </a>
            <a href={profile.socials.kaggle} target="_blank" rel="noopener noreferrer" aria-label="Kaggle" className={linkClass}>
              <KaggleIcon className="size-5" />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email" className={linkClass}>
              <Mail className="size-5" />
            </a>
          </div>

          <p className="text-xs text-muted-foreground">
            © {year} {profile.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
