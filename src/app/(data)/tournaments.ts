import { TournamentEvent } from "@/app/(types)/event";

export interface RegistrationField {
    key: string;
    label: string;
    type: "dropdown" | "text" | "multi-select" | "number" | "time" | "date" | "country" | "contact" | string;
    validation?: string[];
    required: boolean;
    options?: string[];
    dependsOn?: {
        field: string;
        value?: string;
    };
    dynamicOptions?: Record<string, string[]>;
}

export interface SuccessFields {
    type: string;
    message: string;
    link: string;
    buttonText: string;
    required: boolean;
}



export interface TournamentDetail extends TournamentEvent {
    overview: string;
    rules: string;
    schedule?: string;
    scheduleObj?: {
        registrationStart?: string;
        registrationEnd?: string;
        tournamentStart?: string;
        tournamentEnd?: string;
        time?: string;
    };
    time?: string;
    tournamentStart?: string;
    tournamentEnd?: string;
    participantsList?: any[];
    buttonText?: string;
    desktopImage?: string;
    mobileImage?: string;
    joinStatus?: "joined" | "not-joined";
    registrationFields?: RegistrationField[];
    successFields?: SuccessFields;
}

export const TOURNAMENTS: TournamentDetail[] = [
    {
        id: "animania-racing-challenge",
        name: "Animania Racing Challenge",
        game: "Gran Turismo",
        organizer: "XESPORTS",
        date: "11 Feb 2026 - 12 Feb 2026",
        prizePool: "TBA",
        maxParticipants: 100,
        status: "upcoming",
        mode: "online",
        imageUrl: "/images/games/simr/GT7.png",
        format: "Grand Prix",
        tournamentType: "Solo",
        registrationStart: "10 Feb 2026",
        registrationEnd: "11 Feb 2026",
        overview: "Animania Racing Challenge revs up Animania with immersive SIM racing on Gran Turismo, blending anime culture, Neo-Tokyo vibes, and high-speed competition in an electrifying motorsport experience.",
        rules: "1. All participants must follow standard Gran Turismo tournament regulations.\\n2. Clean racing is mandatory; unsportsmanlike conduct will lead to disqualification.\\n3. Decisions by the race marshals are final.\\n4. Game Mode: Time Trial\\n5. Qualification: TBA",
        schedule: "TBA"
    }
];
