import { Icon } from "@/components/ui/Icon";
import { textStyle } from "@/lib/typography";
import type { AmenityItem, SiteData } from "@/types/site";

type MoreTeaserIcon = NonNullable<SiteData["amenities"]["moreTeaserIcons"]>[number];

/** Uploaded SVG/PNG when set, otherwise the library icon tinted with iconColor. */
export function AmenityIcon({ item, className }: { item: Pick<AmenityItem, "icon" | "iconImage"> | MoreTeaserIcon; className: string }) {
  if (item.iconImage) {
    return <img src={item.iconImage} alt="" aria-hidden="true" loading="lazy" decoding="async" className={`${className} object-contain`} />;
  }
  if (item.icon) {
    return <Icon name={item.icon} className={className} />;
  }
  return null;
}

function MoreTeaserCell({
  amenities,
  iconClassName,
  stackClassName,
}: {
  amenities: SiteData["amenities"];
  iconClassName: string;
  stackClassName: string;
}) {
  const label = amenities.moreTeaserLabel?.trim() || "and many more";
  const icons = (amenities.moreTeaserIcons || []).filter((item) => item.iconImage || item.icon).slice(0, 5);
  const stack = icons.length > 0 ? icons : [
    { icon: "building", iconColor: "#b98945" },
    { icon: "waves", iconColor: "#b98945" },
    { icon: "dumbbell", iconColor: "#b98945" },
  ];

  return (
    <li className="flex flex-col items-center gap-2 text-center">
      <span className={stackClassName} aria-hidden="true">
        {stack.map((item, index) => (
          <span
            key={`${item.icon || item.iconImage || "icon"}-${index}`}
            className="flex size-9 items-center justify-center rounded-full border border-white bg-[#f7f3ec] shadow-sm"
            style={{
              color: item.iconColor || "var(--color-secondary)",
              marginLeft: index === 0 ? 0 : -14,
              zIndex: stack.length - index,
            }}
          >
            <AmenityIcon item={item} className={iconClassName} />
          </span>
        ))}
      </span>
      <span
        className="text-[12px] font-medium leading-tight text-[var(--color-text)] sm:text-[11px]"
        style={textStyle(amenities, "moreTeaserLabel")}
      >
        {label}
      </span>
    </li>
  );
}

function AmenityCell({ item }: { item: AmenityItem }) {
  return (
    <li className="flex flex-col items-center gap-2 text-center">
      <span className="flex size-12 items-center justify-center text-[var(--color-secondary)] sm:size-11" style={item.iconColor ? { color: item.iconColor } : undefined}>
        <AmenityIcon item={item} className="size-8" />
      </span>
      <span
        className="text-[12px] font-medium leading-tight text-[var(--color-text)] sm:text-[11px]"
        style={{
          ...(item.textColor ? { color: item.textColor } : {}),
          ...textStyle(item, "label"),
        }}
      >
        {item.label}
      </span>
    </li>
  );
}

export function AmenityGrid({ amenities }: { amenities: SiteData["amenities"] }) {
  const items = amenities.items || [];
  const showTeaser = amenities.moreTeaserEnabled === true;
  const displayItems = showTeaser ? [...items, null] : items;
  const pages = Array.from({ length: Math.max(1, Math.ceil(displayItems.length / 6)) }, (_, index) =>
    displayItems.slice(index * 6, index * 6 + 6),
  );

  return (
    <>
      <div className="-mx-5 flex snap-x snap-mandatory overflow-x-auto px-5 hide-scrollbar sm:hidden">
        {pages.map((page, pageIndex) => (
          <ul key={pageIndex} className="grid min-w-full snap-center grid-cols-2 gap-x-3 gap-y-7 py-1">
            {page.map((item, index) =>
              item ? (
                <AmenityCell key={`${item.label}-${index}`} item={item} />
              ) : (
                <MoreTeaserCell
                  key="more-teaser"
                  amenities={amenities}
                  iconClassName="size-4"
                  stackClassName="flex h-12 items-center justify-center"
                />
              ),
            )}
          </ul>
        ))}
      </div>
      <div className="mt-4 flex justify-center gap-1.5 sm:hidden" aria-hidden="true">
        {pages.map((_, index) => <span key={index} className="size-1.5 rounded-full bg-[var(--color-secondary)]/45" />)}
      </div>
      <ul className="hidden grid-cols-3 gap-x-3 gap-y-6 sm:grid md:grid-cols-5">
        {items.map((item, index) => (
          <AmenityCell key={`${item.label}-${index}`} item={item} />
        ))}
        {showTeaser ? (
          <MoreTeaserCell
            amenities={amenities}
            iconClassName="size-4"
            stackClassName="flex h-11 items-center justify-center"
          />
        ) : null}
      </ul>
    </>
  );
}
