import type { ReactNode } from "react";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  action,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
          <span className="font-serif text-[19px] italic normal-case tracking-normal text-camel">
            {index}
          </span>
          <span className="h-px w-8 bg-ink/20" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
        <h2 className="mt-4 text-balance text-[1.9rem] font-bold leading-[1.16] tracking-[-0.035em] text-ink sm:text-[2.35rem] lg:text-[2.65rem]">
          {title}
        </h2>
        {description ? (
          <p className="mt-4 max-w-xl text-pretty text-[14.5px] leading-7 text-muted-foreground sm:text-[15px]">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
