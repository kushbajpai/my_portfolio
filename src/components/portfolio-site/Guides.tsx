import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { agentCourse, mlGuides } from '@/data/guides';
import { Section } from './Section';

const external = { target: '_blank', rel: 'noopener noreferrer' };

export function Guides() {
  return (
    <Section id="guides" band title="Guides I share" description="Free to read on GitHub, with the code alongside.">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
        <article className="rounded-xl bg-tint p-6 sm:p-8">
          <h3 className="text-2xl font-semibold">{agentCourse.title}</h3>
          <p className="mt-3">{agentCourse.description}</p>
          <ol className="mt-5 list-decimal space-y-1.5 pl-6 marker:font-semibold marker:text-primary">
            {agentCourse.lessons.map((lesson) => (
              <li key={lesson} className="pl-1.5">
                {lesson}
              </li>
            ))}
          </ol>
          <Button asChild size="lg" className="mt-6 rounded-full px-5">
            <a href={agentCourse.href} {...external}>
              Start the lessons <ArrowUpRight />
            </a>
          </Button>
        </article>
        <div>
          <h3 className="text-2xl font-semibold">Machine learning, topic by topic</h3>
          <p className="mt-3 text-muted-foreground">
            Each guide covers the concepts, walks through a project and ends with a cheat sheet.
          </p>
          <ul className="mt-4">
            {mlGuides.map((g) => (
              <li key={g.href} className="border-t border-border">
                <a href={g.href} {...external} className="group flex items-center justify-between gap-4 py-3">
                  <span>
                    <span className="block font-semibold group-hover:text-primary">{g.title}</span>
                    <span className="block text-[15px] text-muted-foreground">Project: {g.project}</span>
                  </span>
                  <ArrowUpRight className="size-5 shrink-0 text-primary" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
