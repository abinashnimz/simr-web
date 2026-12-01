// src/app/(components)/featured/FeaturedEvents.tsx
"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { EventCard } from "@/app/(components)/shared/EventCard";
import type { TournamentEvent } from "@/app/(types)/event";
import { ExButton } from "@/app/(components)/ui/buttons/ExButton";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { eventService } from "@/services/event";

interface FeaturedEventsProps {
  events?: TournamentEvent[];
  showCTA?: boolean;
  context?: "landing" | "dashboard";
}

export default function FeaturedEvents({
  events: propEvents,
  showCTA = false,
  context = "landing",
}: FeaturedEventsProps) {
  const [events, setEvents] = React.useState<TournamentEvent[]>(propEvents || []);
  const [loading, setLoading] = React.useState(false);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: "center",
    skipSnaps: false,
    slidesToScroll: 1,
  });

  const [canScrollPrev, setCanScrollPrev] = React.useState(false);
  const [canScrollNext, setCanScrollNext] = React.useState(true);

  React.useEffect(() => {
    const fetchTournaments = async () => {

      if (propEvents) {

        setEvents(propEvents);
        return;
      }

      setLoading(true);
      try {
        const response = await eventService.getAllEvents();

        if (response.ok && response.data && Array.isArray(response.data) && response.data.length > 0) {

          const validatedEvents = (response.data as any[]).map((event: any, index: number) => {

            const imageUrl = event.assets?.desktopThumbnail
              || event.assets?.mobileThumbnail
              || event.assets?.logo
              || event.thumbnail?.trim()
              || event.imageUrl?.trim()
              || event.image?.trim()
              || "";
            const validImageUrl = imageUrl !== "" ? imageUrl : "/images/games/simr/GT7.png";






            const gameName = typeof event.game === 'object'
              ? (event.game.shortName || event.game.name || "TBA")
              : (event.game || "TBA");

            const validatedEvent = {

              _id: event._id,
              id: event._id,
              name: event.name || "Untitled Tournament",

              game: gameName,
              organizer: event.organizer || "XESPORTS",
              date: event.date || "TBA",
              prizePool: event.prizePool || "TBA",
              participants: event.participants,
              maxParticipants: event.maxParticipants || 100,
              status: event.status || "upcoming",
              mode: event.mode || "online",
              imageUrl: validImageUrl,
              format: event.format || "TBA",
              tournamentType: event.tournamentType || "Solo",
              context: context,
              externalLink: event.externalLink,
              locationLink: event.locationLink,
              locations: event.locations,
              isComingSoon: event.isComingSoon || false,
              isOwn: event.isOwn,
              redirectionLink: event.redirectionLink,

              registrationStart: typeof event.registrationStart === 'string'
                ? event.registrationStart
                : (event.registrationStart?.registrationStart || undefined),
              registrationEnd: typeof event.registrationEnd === 'string'
                ? event.registrationEnd
                : (event.registrationEnd?.registrationEnd || undefined),
              isActive: event.isActive,
            };



            return validatedEvent;
          });

          const activeEvents = validatedEvents.filter((e: any) => e.isActive !== false);
          setEvents(activeEvents);
        } else {
          console.warn(" No tournaments found from API");
          setEvents([]);
        }
      } catch (error) {
        console.error(" Failed to load tournaments:", error);
        setEvents([]);
      } finally {
        setLoading(false);
      }
    };

    void fetchTournaments();
  }, [propEvents, context]);

  const updateCarouselState = React.useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);



  React.useEffect(() => {
    if (!emblaApi) return;

    emblaApi
      .on("select", updateCarouselState)
      .on("reInit", updateCarouselState);

    updateCarouselState();
  }, [emblaApi, updateCarouselState]);

  const scrollPrev = React.useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = React.useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);


  return (
    <section id="featured-tournaments" className="relative bg-black/80 px-0 bg-(image:--features-bg) bg-cover bg-center bg-no-repeat overflow-hidden bg-blend-darken">
      {/* Title Bar */}
      <div className="relative w-full bg-[#FE1801] py-4 mb-16 text-center z-10 shadow-lg">
        <div className="text-2xl md:text-3xl heading-font uppercase text-white drop-shadow-md font-light">
          Featured Events
        </div>
      </div>

      <div className="container mx-auto max-w-9/10 md:max-w-9/12 z-10 relative">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-12 h-12 border-4 border-[#FE1801] border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="relative">
            {/* Navigation Arrows - Far Left/Right */}
            {canScrollPrev && (
              <button
                onClick={scrollPrev}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-50 w-12 h-12 bg-[#FE1801] hover:bg-[#FE3B26] flex items-center justify-center rounded-full shadow-lg transition-all"
              >
                <ChevronLeft className="w-6 h-6 text-white" />
              </button>
            )}
            {canScrollNext && (
              <button
                onClick={scrollNext}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-50 w-12 h-12 bg-[#FE1801] hover:bg-[#FE3B26] flex items-center justify-center rounded-full shadow-lg transition-all"
              >
                <ChevronRight className="w-6 h-6 text-white" />
              </button>
            )}

            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex touch-pan-y gap-3">
                {events.map((event, index) => {

                  return (
                    <div
                      key={`${event.id}-${index}`}
                      className="flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.333%] min-w-0 px-2"
                    >
                      <EventCard
                        id={event.id}
                        name={event.name}
                        game={event.game}
                        organizer={event.organizer}
                        date={event.date}
                        prizePool={event.prizePool}
                        participants={event.participants}
                        maxParticipants={event.maxParticipants}
                        status={event.status}
                        mode={event.mode}
                        imageUrl={event.imageUrl}
                        format={event.format}
                        tournamentType={event.tournamentType}
                        externalLink={event.externalLink}
                        locationLink={event.locationLink}
                        locations={event.locations}
                        isComingSoon={event.isComingSoon}
                        isOwn={event.isOwn}
                        redirectionLink={event.redirectionLink}
                        registrationStart={event.registrationStart}
                        registrationEnd={event.registrationEnd}
                        context={context}
                        variant="featured"
                        isActive={true}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {showCTA && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-14 flex justify-center"
          >
            <ExButton onClick={() => (window.location.href = "/events")}>
              VIEW ALL EVENTS
            </ExButton>
          </motion.div>
        )}
      </div>
    </section>
  );
}