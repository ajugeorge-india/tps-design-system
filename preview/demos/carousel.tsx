import { Card, CardContent } from "@/components/ui/card"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"

const slides = [1, 2, 3, 4, 5]

export default function CarouselDemo() {
  return (
    <div className="flex flex-wrap items-start gap-16 px-10 py-12">
      <Carousel orientation="horizontal" aria-label="Horizontal example" className="w-60">
        <CarouselContent>
          {slides.map((slide) => (
            <CarouselItem key={slide} className="basis-1/2 py-1">
              <Card>
                <CardContent className="text-center text-2xl">{slide}</CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
      <Carousel orientation="vertical" aria-label="Vertical example" className="w-32">
        <CarouselContent className="h-44">
          {slides.map((slide) => (
            <CarouselItem key={slide} className="basis-1/2 py-1">
              <Card>
                <CardContent className="text-center text-2xl">{slide}</CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  )
}
