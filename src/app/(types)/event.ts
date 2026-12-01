// src/app/(types)/event.ts

export type EventStatus = "live" | "upcoming" | "completed";
export type EventMode = "online" | "offline";

export interface TournamentEvent {
  _id?: string;
  id: string;
  originalId?: string;
  name: string;
  game: string | any;
  organizer: string;

  assets?: {
    desktopThumbnail?: string;
    mobileThumbnail?: string;
    desktopBanner?: string;
    mobileBanner?: string;
    logo?: string;
  };
  thumbnail?: string;
  logo?: string;

  date: string;
  prizePool: string;

  participants?: number;
  maxParticipants: number;

  status: EventStatus;
  mode: EventMode;

  imageUrl: string;

  format: string;
  tournamentType: string;
  externalLink?: string;
  locationLink?: string;
  locations?: { name: string; link: string }[];
  isComingSoon?: boolean;
  isOwn?: boolean;
  redirectionLink?: string;
  registrationStart?: string | any;
  registrationEnd?: string | any;
}