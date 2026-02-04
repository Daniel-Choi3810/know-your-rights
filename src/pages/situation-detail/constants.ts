import type { SituationData } from "./types";

export const SITUATION_DATA: Record<string, SituationData> = {
  door: {
    title: "Someone at the door",
    context: "home",
    checklist: [
      {
        text: "Do not open the door.",
      },
      {
        text: "Ask them who they are and why they are there.",
        script: "Who are you, and why are you here?",
      },
      {
        text: "Ask for a warrant signed by a judge.",
        script: "Please show me a warrant signed by a judge.",
        conditionals: [
          {
            heading: "If they say they have a warrant",
            steps: [
              {
                text: "Ask them to show you the warrant.",
                script:
                  "Please show the warrant through the window, or slide it under the door so I can read it.",
              },
              {
                text: "Check that the warrant is signed by a judge.",
              },
              {
                text: "Check that your correct name and home address are on it.",
              },
              {
                text: "Do not open the door unless the warrant is valid.",
              },
            ],
          },
        ],
      },
      {
        text: "Do not consent to entry if they cannot produce a valid warrant.",
        conditionals: [
          {
            heading: "If they enter anyway",
            steps: [
              {
                text: "Remain calm.",
              },
              {
                text: "Clearly restate your non-consent, but do not resist.",
              },
              {
                text: "Do not answer questions.",
              },
              {
                text: "Do not sign any documents.",
              },
            ],
          },
        ],
      },
      {
        text: "Remain silent if they continue to ask questions or make demands.",
        script: "I am exercising my right to remain silent.",
        conditionals: [
          {
            heading: "If they detain you",
            action: { type: "route", to: "detained" },
            steps: [
              {
                text: "Navigate to the ‘Someone detained me’ section.",
              },
            ],
          },
        ],
      },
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
              {
                text: "Step placeholder",
                script: "I do not consent to a search.",
              },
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
              {
                text: "Step placeholder",
                script: "I do not consent to a search.",
              },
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
              {
                text: "Step placeholder",
                script: "I am exercising my right to remain silent.",
              },
              { text: "Step placeholder" },
              { text: "Step placeholder" },
            ],
          },
          {
            heading: "If they tell you that you must talk",
            steps: [
              { text: "Step placeholder" },
              {
                text: "Step placeholder",
                script: "I do not answer questions without my lawyer present.",
              },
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
