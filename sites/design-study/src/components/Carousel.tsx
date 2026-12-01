import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { dotTabIndex, onDotKey } from "./carousel-keys";

export type CarouselImage = { src: string; alt: string };

export type CarouselProps = {
  images: CarouselImage[];
  ratio: "4:5" | "1:1";
  label: string;
  variant?: string;
};

export default function Carousel({ images, ratio, label, variant }: CarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: "start",
    containScroll: "trimSnaps",
  });
  const [selected, setSelected] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!emblaApi) return;
    const sync = () => setSelected(emblaApi.selectedScrollSnap());
    sync();
    setReady(true);
    emblaApi.on("select", sync).on("reInit", sync);
    return () => {
      emblaApi.off("select", sync).off("reInit", sync);
    };
  }, [emblaApi]);

  const scrollTo = useCallback((i: number) => emblaApi?.scrollTo(i), [emblaApi]);
  const prev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const next = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const count = images.length;

  return (
    <div
      className="ds-carousel"
      data-ratio={ratio}
      data-ready={ready}
      data-variant={variant}
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
    >
      <div className="ds-carousel__viewport" ref={emblaRef}>
        <div className="ds-carousel__track">
          {images.map((image, i) => (
            <figure
              className="ds-carousel__slide"
              key={image.src}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
            >
              <img
                className="ds-carousel__image"
                src={image.src}
                alt={image.alt}
                width={1080}
                height={ratio === "1:1" ? 1080 : 1350}
                loading={i === 0 ? "eager" : "lazy"}
                decoding="async"
              />
            </figure>
          ))}
        </div>
      </div>

      {count > 1 && (
        <div className="ds-carousel__controls">
          <button
            className="ds-carousel__nav ds-carousel__nav--prev"
            type="button"
            onClick={prev}
            disabled={ready && selected === 0}
            aria-label="Previous image"
          >
            <span aria-hidden="true">&#8592;</span>
          </button>

          <div className="ds-carousel__dots" role="tablist" aria-label="Choose image">
            {images.map((image, i) => (
              <button
                className="ds-carousel__dot"
                key={image.src}
                type="button"
                role="tab"
                aria-selected={selected === i}
                aria-label={`Image ${i + 1}`}
                tabIndex={dotTabIndex(selected, i)}
                onClick={() => scrollTo(i)}
                onKeyDown={(e) => onDotKey(e, i, count, scrollTo)}
              />
            ))}
          </div>

          <button
            className="ds-carousel__nav ds-carousel__nav--next"
            type="button"
            onClick={next}
            disabled={ready && selected === count - 1}
            aria-label="Next image"
          >
            <span aria-hidden="true">&#8594;</span>
          </button>

          <p className="ds-carousel__counter" aria-hidden="true">
            {selected + 1} / {count}
          </p>
        </div>
      )}
    </div>
  );
}
