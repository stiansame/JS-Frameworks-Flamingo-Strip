import { FilterIcon, SortIcon } from "@/components/ui/icons";
import { OptionMenu } from "@/components/ui/OptionMenu";
import {
  listHref,
  MIN_RATING,
  SORT_OPTIONS,
  type ListOptions,
} from "@/features/products/listOptions";

/**
 * Filter and sort buttons next to the search field. Every option is a link to the same page
 * with that option changed, so the choice ends up in the URL.
 */
export function ProductToolbar({ options }: { options: ListOptions }) {
  return (
    <>
      <OptionMenu
        id="filter-menu"
        label="Filter"
        icon={<FilterIcon />}
        options={[
          {
            label: "On sale",
            href: listHref({ ...options, onSale: !options.onSale }),
            selected: options.onSale,
          },
          {
            label: `${MIN_RATING}★ and up`,
            href: listHref({ ...options, topRated: !options.topRated }),
            selected: options.topRated,
          },
        ]}
      />
      <OptionMenu
        id="sort-menu"
        label="Sort by"
        icon={<SortIcon />}
        options={SORT_OPTIONS.map(({ value, label }) => ({
          label,
          href: listHref({ ...options, sort: value }),
          selected: options.sort === value,
        }))}
      />
    </>
  );
}
