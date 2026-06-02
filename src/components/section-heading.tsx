import { Badge } from '@/components/ui/badge';

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <Badge className="mx-auto mb-5">{eyebrow}</Badge>
      <h2 className="font-display text-4xl leading-tight text-ink sm:text-5xl">{title}</h2>
      <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-ink/72 sm:text-lg">{description}</p>
    </div>
  );
}

export { SectionHeading };