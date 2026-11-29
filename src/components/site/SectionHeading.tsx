import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  sub,
  align = "start",
  className,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  align?: "start" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn("max-w-2xl space-y-4", align === "center" && "mx-auto text-center", className)}
    >
      <p className="eyebrow text-primary">{eyebrow}</p>
      <h2 className="text-balance text-4xl leading-[1.1] text-foreground md:text-5xl">{title}</h2>
      {sub ? (
        <p className="text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
          {sub}
        </p>
      ) : null}
    </div>
  );
}
