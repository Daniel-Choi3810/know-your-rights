import type { SituationData } from "./types";

export const SITUATION_DATA: Record<string, SituationData> = {
  door: {
    title: "Someone at the door",
    context: "home",
    checklist: [
      { text: "Step 1 placeholder" },
      {
        text: "Step 2 placeholder",
        script: "I do not consent to a search.",
      },
      {
        text: "Step 3 placeholder",
        script: "I want to see your warrant.",
        conditionals: [
          {
            heading: "If they say they have a warrant",
            steps: [
              { text: "Step placeholder" },
              { text: "Step placeholder" },
              { text: "Step placeholder" },
              { text: "Step placeholder" },
            ],
          },
          {
            heading: "If they ask for permission to enter",
            steps: [
              { text: "Step placeholder", script: "I do not consent to a search." },
              { text: "Step placeholder" },
              { text: "Step placeholder" },
            ],
          },
          {
            heading: "If they arrest you",
            steps: [
              { text: "Step placeholder" },
              { text: "Step placeholder", script: "I want to speak to a lawyer." },
              { text: "Step placeholder" },
            ],
          },
        ],
      },
      { text: "Step 4 placeholder" },
      {
        text: "Step 5 placeholder",
        script: "I want to speak to a lawyer.",
      },
      { text: "Step 6 placeholder" },
    ],
  },
  public: {
    title: "Stopped in public",
    context: "public",
    checklist: [
      { text: "Step placeholder" },
      {
        text: "Step placeholder",
        script: "Am I free to leave?",
      },
      {
        text: "Step placeholder",
        script: "I do not consent to a search.",
        conditionals: [
          {
            heading: "If asked for identification",
            steps: [
              { text: "Step placeholder" },
              { text: "Step placeholder" },
              { text: "Step placeholder" },
            ],
          },
          {
            heading: "If they ask to search you",
            steps: [
              { text: "Step placeholder", script: "I do not consent to a search." },
              { text: "Step placeholder" },
              { text: "Step placeholder" },
            ],
          },
        ],
      },
      {
        text: "Step placeholder",
        script: "I want to speak to a lawyer.",
      },
    ],
  },
  work: {
    title: "At work",
    context: "work",
    checklist: [
      { text: "Step placeholder" },
      {
        text: "Step placeholder",
        script: "I am exercising my right to remain silent.",
      },
      {
        text: "Step placeholder",
        conditionals: [
          {
            heading: "If you face discrimination",
            steps: [
              { text: "Step placeholder" },
              { text: "Step placeholder" },
              { text: "Step placeholder" },
              { text: "Step placeholder" },
            ],
          },
        ],
      },
      {
        text: "Step placeholder",
        script: "I want to speak to a lawyer.",
      },
    ],
  },
  vehicle: {
    title: "In a vehicle",
    context: "vehicle",
    checklist: [
      { text: "Step placeholder" },
      {
        text: "Step placeholder",
        script: "I do not consent to a search.",
      },
      {
        text: "Step placeholder",
        script: "Am I free to leave?",
        conditionals: [
          {
            heading: "If asked to step out of the vehicle",
            steps: [
              { text: "Step placeholder" },
              { text: "Step placeholder" },
              { text: "Step placeholder" },
            ],
          },
          {
            heading: "If they ask to search your vehicle",
            steps: [
              { text: "Step placeholder", script: "I do not consent to a search." },
              { text: "Step placeholder" },
              { text: "Step placeholder" },
            ],
          },
        ],
      },
      {
        text: "Step placeholder",
        script: "I want to speak to a lawyer.",
      },
    ],
  },
  detained: {
    title: "Detained or in custody",
    context: "custody",
    checklist: [
      { text: "Step placeholder" },
      {
        text: "Step placeholder",
        script: "I am exercising my right to remain silent.",
      },
      {
        text: "Step placeholder",
        script: "I want to speak to a lawyer.",
        conditionals: [
          {
            heading: "If police try to question you",
            steps: [
              { text: "Step placeholder", script: "I am exercising my right to remain silent." },
              { text: "Step placeholder" },
              { text: "Step placeholder" },
            ],
          },
          {
            heading: "If they tell you that you must talk",
            steps: [
              { text: "Step placeholder" },
              { text: "Step placeholder", script: "I do not answer questions without my lawyer present." },
              { text: "Step placeholder" },
            ],
          },
        ],
      },
      {
        text: "Step placeholder",
        script: "I do not answer questions without my lawyer present.",
      },
    ],
  },
  help: {
    title: "Helping someone else",
    context: "witness",
    checklist: [
      { text: "Step placeholder" },
      {
        text: "Step placeholder",
        script: "I am recording for everyone's safety.",
      },
      {
        text: "Step placeholder",
        script: "I do not consent to a search.",
        conditionals: [
          {
            heading: "If police ask what you saw",
            steps: [
              { text: "Step placeholder" },
              { text: "Step placeholder" },
              { text: "Step placeholder" },
            ],
          },
        ],
      },
      {
        text: "Step placeholder",
        script: "I want to speak to a lawyer.",
      },
    ],
  },
};

export const DEFAULT_SITUATION_ID = "door";
