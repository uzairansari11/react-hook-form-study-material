"use client"

import * as React from "react"
import { DayPicker, getDefaultClassNames } from "react-day-picker"
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = "label",
  locale,
  formatters,
  components,
  ...props
}) {
  const defaultClassNames = getDefaultClassNames()

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      captionLayout={captionLayout}
      locale={locale}
      formatters={{
        formatMonthDropdown: (date) =>
          date.toLocaleString(locale?.code, { month: "short" }),
        ...formatters,
      }}
      className={cn(
        "p-3 [--cell-size:--spacing(8)] [--cell-radius:var(--radius-md)] select-none",
        className
      )}
      classNames={{
        root: cn("w-fit", defaultClassNames.root),
        months: cn("flex flex-col gap-4", defaultClassNames.months),
        month: cn("flex flex-col gap-3 w-full", defaultClassNames.month),

        /* ── navigation ── */
        nav: cn(
          "absolute inset-x-0 top-0 flex items-center justify-between",
          defaultClassNames.nav
        ),
        button_previous: cn(
          buttonVariants({ variant: "ghost" }),
          "size-8 p-0 opacity-60 hover:opacity-100 aria-disabled:opacity-20",
          defaultClassNames.button_previous
        ),
        button_next: cn(
          buttonVariants({ variant: "ghost" }),
          "size-8 p-0 opacity-60 hover:opacity-100 aria-disabled:opacity-20",
          defaultClassNames.button_next
        ),

        /* ── caption ── */
        month_caption: cn(
          "relative flex h-8 items-center justify-center",
          defaultClassNames.month_caption
        ),
        caption_label: cn(
          "text-sm font-semibold",
          defaultClassNames.caption_label
        ),
        dropdowns: cn(
          "flex items-center gap-1 text-sm font-semibold",
          defaultClassNames.dropdowns
        ),
        dropdown_root: cn("relative", defaultClassNames.dropdown_root),
        dropdown: cn("absolute inset-0 opacity-0", defaultClassNames.dropdown),

        /* ── weekdays header ── */
        table: "w-full border-collapse",
        weekdays: cn("flex mb-1", defaultClassNames.weekdays),
        weekday: cn(
          "flex-1 text-center text-[11px] font-medium text-muted-foreground/70 uppercase tracking-wider pb-1",
          defaultClassNames.weekday
        ),

        /* ── weeks / days ── */
        week: cn("flex w-full", defaultClassNames.week),
        day: cn(
          "group/day relative flex-1 p-0 text-center",
          defaultClassNames.day
        ),

        /* ── range highlights ── */
        range_start: cn(
          "relative isolate rounded-l-md bg-primary/10",
          defaultClassNames.range_start
        ),
        range_middle: cn("rounded-none bg-primary/10", defaultClassNames.range_middle),
        range_end: cn(
          "relative isolate rounded-r-md bg-primary/10",
          defaultClassNames.range_end
        ),

        /* ── today ── */
        today: cn(
          "rounded-md font-semibold text-primary",
          defaultClassNames.today
        ),

        /* ── outside / disabled / hidden ── */
        outside: cn("opacity-30 aria-selected:opacity-60", defaultClassNames.outside),
        disabled: cn("opacity-25 cursor-not-allowed", defaultClassNames.disabled),
        hidden: cn("invisible", defaultClassNames.hidden),
        ...classNames,
      }}
      components={{
        Root: ({ className: cls, rootRef, ...p }) => (
          <div data-slot="calendar" ref={rootRef} className={cn(cls)} {...p} />
        ),
        Chevron: ({ orientation, className: cls, ...p }) =>
          orientation === "left"
            ? <ChevronLeftIcon className={cn("size-4", cls)} {...p} />
            : <ChevronRightIcon className={cn("size-4", cls)} {...p} />,
        DayButton: (p) => <CalendarDayButton locale={locale} {...p} />,
        ...components,
      }}
      {...props}
    />
  )
}

function CalendarDayButton({ className, day, modifiers, locale, ...props }) {
  const defaultClassNames = getDefaultClassNames()
  const ref = React.useRef(null)

  React.useEffect(() => {
    if (modifiers.focused) ref.current?.focus()
  }, [modifiers.focused])

  return (
    <button
      ref={ref}
      type="button"
      data-day={day.date.toLocaleDateString(locale?.code)}
      data-selected-single={
        modifiers.selected &&
        !modifiers.range_start &&
        !modifiers.range_end &&
        !modifiers.range_middle
      }
      data-range-start={modifiers.range_start}
      data-range-end={modifiers.range_end}
      data-range-middle={modifiers.range_middle}
      data-today={modifiers.today}
      className={cn(
        /* base */
        "relative mx-auto flex h-8 w-8 items-center justify-center rounded-md text-sm font-normal transition-colors",
        "hover:bg-accent hover:text-accent-foreground",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        "disabled:pointer-events-none",

        /* today — subtle primary ring */
        "data-[today=true]:ring-1 data-[today=true]:ring-primary/60 data-[today=true]:font-semibold data-[today=true]:text-primary",

        /* selected single */
        "data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground data-[selected-single=true]:ring-0",
        "data-[selected-single=true]:hover:bg-primary/90",

        /* range endpoints */
        "data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[range-start=true]:rounded-r-none",
        "data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground data-[range-end=true]:rounded-l-none",
        "data-[range-middle=true]:bg-primary/15 data-[range-middle=true]:text-foreground data-[range-middle=true]:rounded-none",

        defaultClassNames.day,
        className
      )}
      {...props}
    />
  )
}

export { Calendar, CalendarDayButton }
