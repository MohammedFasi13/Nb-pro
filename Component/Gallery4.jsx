// src/components/gallery-4.jsx

import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from './Button';
import { Carousel, CarouselContent, CarouselItem } from './Carousel';

const demoData = {
  title: "Latest Blog Posts",
  description: " design principles, and industry trends. Our blog section is a resource for staying informed and inspired.",
  items: [
    {
      id: "shadcn-ui",
      title: "shadcn/ui: Building a Modern Component Library",
      description: "Explore how shadcn/ui revolutionized React component libraries by providing a unique approach to component distribution and customization, making it easier for developers to build beautiful, accessible applications.",
      href: "https://ui.shadcn.com",
      image: "https://plus.unsplash.com/premium_photo-1675731938738-f477ac955955?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDh8fHxlbnwwfHx8fHw%3D",
    },
    {
      id: "tailwind",
      title: "Tailwind CSS: The Utility-First Revolution",
      description: "Discover how Tailwind CSS transformed the way developers style their applications, offering a utility-first approach that speeds up development while maintaining complete design flexibility.",
      href: "https://tailwindcss.com",
      image: "https://images.unsplash.com/photo-1521898284481-a5ec348cb555?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDN8fHxlbnwwfHx8fHw%3D",
    },
    {
      id: "astro",
      title: "Astro: The All-in-One Web Framework",
      description: "Learn how Astro's innovative 'Islands Architecture' and zero-JS-by-default approach is helping developers build faster websites while maintaining rich interactivity where needed.",
      href: "https://astro.build",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8ZGlnaXRhbCUyMG1hcmtldGluZyUyMHNlcnZpY2VzfGVufDB8fDB8fHww",
    },
    {
      id: "react",
      title: "React: Pioneering Component-Based UI",
      description: "See how React continues to shape modern web development with its component-based architecture, enabling developers to build complex user interfaces with reusable, maintainable code.",
      href: "https://react.dev",
      image: "https://plus.unsplash.com/premium_photo-1683133974170-762dc561d292?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGJ1c2luZXNzfGVufDB8fDB8fHww",
    },
    {
      id: "nextjs",
      title: "Next.js: The React Framework for Production",
      description: "Explore how Next.js has become the go-to framework for building full-stack React applications, offering features like server components, file-based routing, and automatic optimization.",
      href: "https://nextjs.org",
      image: "https://images.unsplash.com/photo-1568992687947-868a62a9f521?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ],
};

const Gallery4 = ({ title = "Latest Blog Posts", description = "Dive into our collection of articles on modern web development.", items = demoData.items }) => {
  const [carouselApi, setCarouselApi] = useState();
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (!carouselApi) {
      return;
    }
    const updateCurrentSlide = () => {
      setCurrentSlide(carouselApi.selectedScrollSnap());
    };

    updateCurrentSlide();
    carouselApi.on("select", updateCurrentSlide);
    carouselApi.on("reInit", updateCurrentSlide);

    return () => {
      carouselApi.off("select", updateCurrentSlide);
      carouselApi.off("reInit", updateCurrentSlide);
    };
  }, [carouselApi]);

  return (
    <>
      {/* Add this div for the centered top border */}
{/*       <div className="mx-auto w-[85vw] border-t border-solid border-gray-300"></div> */}
      <section className="py-8">
        <div className="container mx-auto ">
          <div className="mb-8 flex flex-col items-center justify-center text-center md:mb-14 lg:mb-16">
            <div className="flex flex-col gap-4">
              <h2 className="text-3xl font-semibold tracking-tight text-[#26272A] md:text-4xl lg:text-5xl">
                {title}
              </h2>
              <p className="max-w-lg text-base text-muted-foreground/80 text-[#957B82] md:text-base">
                {description}
              </p>
            </div>
          </div>
          <div className="w-full">
            <Carousel
              setApi={setCarouselApi}
              opts={{
                breakpoints: {
                  "(max-width: 768px)": {
                    dragFree: true,
                  },
                },
              }}
            >
              <CarouselContent className="ml-0 2xl:ml-[max(8rem,calc(50vw-700px))] 2xl:mr-[max(0rem,calc(50vw-700px))]">
                {items.map((item) => (
                  <CarouselItem
                    key={item.id}
                    className="max-w-[320px] pl-[20px] lg:max-w-[360px]"
                  >
                    <a href={item.href} className="group rounded-xl">
                      <div className="group relative h-full min-h-[27rem] max-w-full overflow-hidden rounded-xl md:aspect-[5/4] lg:aspect-[16/9]">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="absolute h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                        />
                        {/* Modified Overlay */}
                        <div className="absolute inset-0 h-full bg-black/40" />
                        <div className="absolute inset-x-0 bottom-0 flex flex-col items-start p-6 text-white md:p-8">
                          <div className="mb-2 pt-4 text-xl font-semibold md:mb-3 md:pt-4 lg:pt-4">
                            {item.title}
                          </div>
                          <div className="mb-8 line-clamp-2 md:mb-12 lg:mb-9">
                            {item.description}
                          </div>
                          <div className="flex items-center text-sm">
                            Read more{" "}
                            <ArrowRight className="ml-2 size-5 transition-transform group-hover:translate-x-1" />
                          </div>
                        </div>
                      </div>
                    </a>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>
          <div className="mt-8 flex justify-between">
            <div className="flex justify-center gap-2">
              {items.map((_, index) => (
                <button
                  key={index}
                  className={`h-2 w-2 rounded-full transition-colors ${
                    currentSlide === index ? "bg-primary" : "bg-primary/20"
                  }`}
                  onClick={() => carouselApi?.scrollTo(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
            <div className="hidden shrink-0 gap-2 mr-8 mt-5 md:flex">
              <Button
                size="icon"
                variant="ghost"
                onClick={() => carouselApi?.scrollPrev()}
                disabled={!carouselApi?.canScrollPrev()}
              >
                <ArrowLeft className="size-5" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => carouselApi?.scrollNext()}
                disabled={!carouselApi?.canScrollNext()}
              >
                <ArrowRight className="size-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Gallery4;
export { demoData };