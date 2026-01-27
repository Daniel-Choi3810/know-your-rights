import type { SituationData } from "./types";

export const SITUATION_DATA: Record<string, SituationData> = {
  door: {
    title: "Someone at the door",
    context: "home",
    checklist: [
      "Step 1 placeholder",
      "Step 2 placeholder",
      "Step 3 placeholder",
      "Step 4 placeholder",
      "Step 5 placeholder",
      "Step 6 placeholder",
    ],
    scripts: [
      "I do not consent to a search.",
      "I want to speak to a lawyer.",
      "Am I free to go?",
      "I do not answer questions without my lawyer present.",
      "I want to see your warrant.",
    ],
    conditionals: [
      {
        heading: "If they say they have a warrant",
        steps: [
          "Step placeholder",
          "Step placeholder",
          "Step placeholder",
          "Step placeholder",
        ],
      },
      {
        heading: "If they ask for permission to enter",
        steps: [
          "Step placeholder",
          "Step placeholder",
          "Step placeholder",
          "Step placeholder",
        ],
      },
      {
        heading: "If they want to search you or your belongings",
        steps: [
          "Step placeholder",
          "Step placeholder",
          "Step placeholder",
          "Step placeholder",
        ],
      },
      {
        heading: "If they arrest you",
        steps: [
          "Step placeholder",
          "Step placeholder",
          "Step placeholder",
          "Step placeholder",
        ],
      },
    ],
    rights: [
      "Rights bullet placeholder",
      "Rights bullet placeholder",
      "Rights bullet placeholder",
      "Rights bullet placeholder",
      "Rights bullet placeholder",
    ],
  },
  public: {
    title: "Stopped in public",
    context: "public",
    checklist: [
      "Step placeholder",
      "Step placeholder",
      "Step placeholder",
      "Step placeholder",
    ],
    scripts: [
      "I do not answer questions without my lawyer.",
      "I do not consent to a search.",
      "Am I free to leave?",
      "I want to speak to a lawyer.",
    ],
    conditionals: [
      {
        heading: "If asked for identification",
        steps: ["Step placeholder", "Step placeholder", "Step placeholder"],
      },
      {
        heading: "If they ask to search you",
        steps: ["Step placeholder", "Step placeholder", "Step placeholder"],
      },
    ],
    rights: ["Rights bullet placeholder", "Rights bullet placeholder"],
  },
  work: {
    title: "At work",
    context: "work",
    checklist: [
      "Step placeholder",
      "Step placeholder",
      "Step placeholder",
      "Step placeholder",
    ],
    scripts: [
      "I want to file a formal complaint about this.",
      "I need reasonable accommodations for my disability.",
      "I want to speak with a union representative.",
      "I want this conversation documented.",
    ],
    conditionals: [
      {
        heading: "If you face discrimination",
        steps: [
          "Step placeholder",
          "Step placeholder",
          "Step placeholder",
          "Step placeholder",
        ],
      },
    ],
    rights: ["Rights bullet placeholder", "Rights bullet placeholder"],
  },
  vehicle: {
    title: "In a vehicle",
    context: "vehicle",
    checklist: [
      "Step placeholder",
      "Step placeholder",
      "Step placeholder",
      "Step placeholder",
    ],
    scripts: [
      "I do not consent to a search.",
      "I want to speak to a lawyer.",
      "I do not answer questions about where I am going.",
      "Am I free to go?",
    ],
    conditionals: [
      {
        heading: "If asked to step out of the vehicle",
        steps: ["Step placeholder", "Step placeholder", "Step placeholder"],
      },
      {
        heading: "If they ask to search your vehicle",
        steps: ["Step placeholder", "Step placeholder", "Step placeholder"],
      },
    ],
    rights: ["Rights bullet placeholder", "Rights bullet placeholder"],
  },
  detained: {
    title: "Detained or in custody",
    context: "custody",
    checklist: [
      "Step placeholder",
      "Step placeholder",
      "Step placeholder",
      "Step placeholder",
    ],
    scripts: [
      "I want to speak to a lawyer.",
      "I do not answer questions without my lawyer present.",
      "I want to remain silent.",
    ],
    conditionals: [
      {
        heading: "If police try to question you",
        steps: ["Step placeholder", "Step placeholder", "Step placeholder"],
      },
      {
        heading: "If they tell you that you must talk",
        steps: ["Step placeholder", "Step placeholder", "Step placeholder"],
      },
    ],
    rights: ["Rights bullet placeholder", "Rights bullet placeholder"],
  },
  help: {
    title: "Helping someone else",
    context: "witness",
    checklist: [
      "Step placeholder",
      "Step placeholder",
      "Step placeholder",
      "Step placeholder",
    ],
    scripts: [
      "I am recording for safety and documentation.",
      "I am a witness and want to provide my information.",
      "I do not answer questions about other people.",
    ],
    conditionals: [
      {
        heading: "If police ask what you saw",
        steps: ["Step placeholder", "Step placeholder", "Step placeholder"],
      },
    ],
    rights: ["Rights bullet placeholder", "Rights bullet placeholder"],
  },
};

export const DEFAULT_SITUATION_ID = "door";
