import { PageBreadcrumb, type Crumb } from "./page-breadcrumb"
import { cn } from "@/lib/utils"

export function PageHeader({
  title,
  description,
  breadcrumbs,
  eyebrow,
  children,
  className,
}: {
  title: React.ReactNode
  description?: string
  breadcrumbs?: Crumb[]
  eyebrow?: string
  children?: React.ReactNode
  className?: string
}) {
  return (
    <header className={cn("flex flex-col gap-4 fade-up", className)}>
      {breadcrumbs && breadcrumbs.length > 0 && <PageBreadcrumb items={breadcrumbs} />}
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-2">
          {eyebrow && (
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              {eyebrow}
            </span>
          )}
          <h1 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">{title}</h1>
          {description && (
            <p className="max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground">{description}</p>
          )}
        </div>
        {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
      </div>
    </header>
  )
}
