import { profile } from '@/data/profile';

export function About() {
  return (
    <section id="about" className="scroll-mt-16 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 md:grid-cols-[220px_1fr] md:gap-16 lg:px-8">
        <div className="grid aspect-square w-38 place-items-center overflow-hidden rounded-full border-3 border-primary bg-tint md:w-full">
          {profile.photoUrl ? (
            <img src={profile.photoUrl} alt={profile.name} className="size-full object-cover" />
          ) : (
            <span className="font-display text-5xl font-semibold" aria-hidden>
              KB
            </span>
          )}
        </div>
        <div>
          <h2 className="text-3xl font-semibold sm:text-4xl">{profile.aboutTitle}</h2>
          <div className="mt-4 max-w-[66ch] space-y-3.5 text-muted-foreground">
            {profile.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
