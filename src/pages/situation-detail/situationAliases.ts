import type { SupportedLang } from "@/lib/content";

export type CanonicalSituationId =
  | "door"
  | "public"
  | "work"
  | "vehicle"
  | "detained"
  | "help";

export interface SituationAlias {
  mapsTo: CanonicalSituationId;
  title: string;
  note?: string;
}

export const SITUATION_ALIASES: Partial<Record<
  SupportedLang,
  Record<string, SituationAlias>
>> = {
  en: {
    // ───────────────
    // PUBLIC
    // ───────────────
    airport: {
      mapsTo: "public",
      title: "Stopped at the airport",
      note: "Airports may have extra screening. Stay calm and ask if you are free to leave.",
    },
    restaurant: {
      mapsTo: "public",
      title: "Stopped at a restaurant",
    },
    street: {
      mapsTo: "public",
      title: "Stopped on the street",
    },
    bus: {
      mapsTo: "public",
      title: "Stopped at a bus or train station",
    },
    school: {
      mapsTo: "public",
      title: "Stopped near a school",
    },

    // ───────────────
    // WORK
    // ───────────────
    jobsite: {
      mapsTo: "work",
      title: "Stopped at work (job site)",
    },
    warehouse: {
      mapsTo: "work",
      title: "Stopped at a warehouse",
    },
    factory: {
      mapsTo: "work",
      title: "Stopped at a factory",
    },

    // ───────────────
    // VEHICLE
    // ───────────────
    traffic: {
      mapsTo: "vehicle",
      title: "Pulled over in a vehicle",
    },
    checkpoint: {
      mapsTo: "vehicle",
      title: "Stopped at a checkpoint",
    },
    rideshare: {
      mapsTo: "vehicle",
      title: "Stopped while in a rideshare",
    },

    // ───────────────
    // DOOR
    // ───────────────
    apartment: {
      mapsTo: "door",
      title: "Someone is at my apartment door",
    },
    house: {
      mapsTo: "door",
      title: "Someone is at my house door",
    },

    // ───────────────
    // DETAINED
    // ───────────────
    jail: {
      mapsTo: "detained",
      title: "In jail or detention",
    },
    holding: {
      mapsTo: "detained",
      title: "In a holding facility",
    },

    // ───────────────
    // HELPING
    // ───────────────
    family: {
      mapsTo: "help",
      title: "Helping a family member",
    },
    friend: {
      mapsTo: "help",
      title: "Helping a friend",
    },
  },

  es: {
    // ───────────────
    // PUBLIC
    // ───────────────
    airport: {
      mapsTo: "public",
      title: "Detenido en el aeropuerto",
      note: "Los aeropuertos pueden tener controles adicionales. Mantén la calma y pregunta si eres libre de irte.",
    },
    restaurant: {
      mapsTo: "public",
      title: "Detenido en un restaurante",
    },
    street: {
      mapsTo: "public",
      title: "Detenido en la calle",
    },
    bus: {
      mapsTo: "public",
      title: "Detenido en una estación de autobús o tren",
    },
    school: {
      mapsTo: "public",
      title: "Detenido cerca de una escuela",
    },

    // ───────────────
    // WORK
    // ───────────────
    jobsite: {
      mapsTo: "work",
      title: "Detenido en el trabajo (lugar de trabajo)",
    },
    warehouse: {
      mapsTo: "work",
      title: "Detenido en un almacén",
    },
    factory: {
      mapsTo: "work",
      title: "Detenido en una fábrica",
    },

    // ───────────────
    // VEHICLE
    // ───────────────
    traffic: {
      mapsTo: "vehicle",
      title: "Detenido en un vehículo",
    },
    checkpoint: {
      mapsTo: "vehicle",
      title: "Detenido en un retén",
    },
    rideshare: {
      mapsTo: "vehicle",
      title: "Detenido en un viaje compartido",
    },

    // ───────────────
    // DOOR
    // ───────────────
    apartment: {
      mapsTo: "door",
      title: "Hay alguien en la puerta de mi apartamento",
    },
    house: {
      mapsTo: "door",
      title: "Hay alguien en la puerta de mi casa",
    },

    // ───────────────
    // DETAINED
    // ───────────────
    jail: {
      mapsTo: "detained",
      title: "En la cárcel o en detención",
    },
    holding: {
      mapsTo: "detained",
      title: "En un centro de detención",
    },

    // ───────────────
    // HELPING
    // ───────────────
    family: {
      mapsTo: "help",
      title: "Ayudando a un familiar",
    },
    friend: {
      mapsTo: "help",
      title: "Ayudando a un amigo",
    },
  },
};
