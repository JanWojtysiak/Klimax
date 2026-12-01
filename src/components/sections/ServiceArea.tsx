import Link from "next/link";
import type { Texts } from "@/lib/texts";
import { cityPages } from "@/data/city-pages";
import { distanceBands } from "@/data/service-area";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { RangeRing } from "./RangeRing";

function townLinks(town: string) {
  return services.flatMap(({ slug, name }) => {
    const href =
      town === site.city
        ? slug
        : Object.keys(cityPages).find(
            (key) => cityPages[key].service === slug && cityPages[key].city === town,
          );
    return href ? [{ href, name }] : [];
  });
}

export function ServiceArea({ texts }: { texts: Texts }) {
  return (
    <section id="service-area" className="relative bg-stock text-spruce grain">
      <div className="relative mx-auto max-w-6xl px-5 pt-20 sm:px-10 sm:pt-28">
        <h2 className="display whitespace-pre-line text-[clamp(2.6rem,9vw,6.5rem)]">
          {texts.areaTitle}
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-spruce/80">
          {texts.areaText}
        </p>
      </div>

      <div className="relative mt-12">
        {distanceBands.map((band) => (
          <div key={band.range} className={band.tone}>
            <div className="mx-auto flex max-w-6xl items-start gap-5 px-5 py-8 sm:items-center sm:gap-10 sm:px-10">
              <RangeRing active={band.ring} />
              <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center sm:gap-10">
                <p
                  className={`display inline-flex shrink-0 self-start px-3 py-1 text-[clamp(1.6rem,4.5vw,2.6rem)] leading-none sm:self-auto sm:px-4 ${band.stamp}`}
                >
                  {band.range}
                </p>
                <ul className="flex flex-wrap gap-2.5">
                  {band.towns.map((town, index) => {
                    const links = townLinks(town);
                    const id = `town-${band.ring}-${index}`;
                    if (!links.length) {
                      return (
                        <li key={town} className="ink-btn px-3.5 py-2 text-lg leading-none opacity-70 sm:text-xl">
                          {town}
                        </li>
                      );
                    }
                    return (
                      <li key={town}>
                        <button
                          type="button"
                          popoverTarget={id}
                          style={{ anchorName: `--${id}` }}
                          className="town-btn ink-btn cursor-pointer gap-2.5 border-2 border-current px-3.5 py-2 text-lg leading-none sm:text-xl"
                        >
                          {town}
                          <span aria-hidden="true" className="town-caret text-[0.6em]">
                            ▼
                          </span>
                        </button>
                        <div
                          id={id}
                          popover="auto"
                          style={{ positionAnchor: `--${id}` }}
                          className="town-menu w-72 max-w-[calc(100vw-2.5rem)] border-2 border-spruce bg-stock text-spruce"
                        >
                          <p className="border-b-2 border-spruce px-5 py-3 text-xs">
                            {town} · wybierz usługę
                          </p>
                          <ul>
                            {links.map(({ href, name }) => (
                              <li key={href}>
                                <Link
                                  href={`/${href}`}
                                  className="display block px-5 py-3 text-2xl leading-none hover:bg-spruce hover:text-stock"
                                >
                                  {name}
                                  <span className="sr-only"> {town}</span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
