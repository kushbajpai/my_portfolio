import { profile } from '@/data/profile';

export function Stats() {
  return (
    <section aria-label="Key figures" className="bg-band">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-9 lg:grid-cols-4 lg:px-8">
        {profile.stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse justify-end">
            <dt className="text-[15px] text-muted-foreground">{s.label}</dt>
            <dd className="font-display text-4xl font-semibold sm:text-5xl">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
