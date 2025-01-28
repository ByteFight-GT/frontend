'use client'

import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { useIsMobile } from "@/hooks/use-mobile";
import AutoScroll from "embla-carousel-auto-scroll";

type PropType = {
  slides: string[]
}

export default function AutoscrollCarousel({slides}:PropType) {
  const isMobile = useIsMobile();

  return (
    <Carousel
      opts={{
        align: "center",
        loop: true,
      }}
      plugins={[
        AutoScroll({ playOnInit: true, speed: 1, stopOnInteraction: false }),
      ]}
      className="w-full"
    >
      <CarouselContent>
        {slides.map((slide,index) => (
          <CarouselItem key={index} className={`${isMobile ? "basis-1/3" : "basis-1/4"} flex flex-col items-center`}>
            <img
              src={slide}
              alt={`logo ${index}`}
              className="h-16 object-contain pt-2 pb-2"
            />
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  )
}