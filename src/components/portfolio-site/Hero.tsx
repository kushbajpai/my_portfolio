import { Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { profile } from '@/data/profile';
import { PipelineDemo } from './PipelineDemo';

export function Hero() {
  return (
    <section id="home" className="pt-28 pb-8 sm:pt-36 sm:pb-10">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div>
          <p className="mb-2.5 font-display text-xl font-medium text-primary">{profile.greeting}</p>
          <h1 className="text-4xl leading-[1.1] font-bold sm:text-5xl lg:text-[3.5rem]">{profile.headline}</h1>
          <p className="mt-5 max-w-[46ch] text-lg text-muted-foreground">{profile.heroSubheadline}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-full px-6">
              <a href="#projects">See my work</a>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full px-6">
              <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
                <Download /> Download Resume
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full px-6">
              <a href="#contact">Get in touch</a>
            </Button>
          </div>
        </div>
        <PipelineDemo />
      </div>
      <div className="mx-auto mt-12 max-w-6xl px-5 sm:mt-20 lg:px-8">
        <p className="flex flex-wrap items-baseline gap-x-8 gap-y-1 border-t border-border pt-5">
          <span className="w-full text-[15px] text-muted-foreground sm:w-auto">Where I've worked</span>
          {profile.employers.map((name) => (
            <span key={name} className="font-display text-lg font-medium">
              {name}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
