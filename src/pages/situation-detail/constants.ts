import type { SituationData } from "./types";

export const SITUATION_DATA: Record<string, SituationData> = {
  door: {
    title: "Someone at the door",
    context: "home",
    checklist: [
      {
        text: "Stay calm. Keep the door closed and speak through the door if possible.",
      },
      {
        text: "Ask who they are and why they are there. Ask them to show ID through a window or camera.",
      },
      {
        text: "Do not open the door just because they ask. If they say they have a warrant, ask to see it.",
        script: "I want to see your warrant.",
        conditionals: [
          {
            heading: "If they say they have a warrant",
            steps: [
              {
                text: "Ask them to slide it under the door or hold it up to a window/camera so you can read it.",
              },
              {
                text: "Check the name and address, what areas can be searched, and whether it is signed by a judge.",
              },
              {
                text: "If it does not match you/your address, or is not signed by a judge, say you do not consent to entry.",
              },
              {
                text: "If they enter anyway, do not resist. Say you do not consent and keep your hands visible.",
              },
            ],
          },
        ],
      },
      {
        text: "If they ask for permission to enter, you can say no. You do not have to let them in without a valid warrant.",
        conditionals: [
          {
            heading: "If they ask for permission to enter",
            steps: [
              { text: "Say clearly that you do not give permission to enter." },
              {
                text: "Repeat your refusal if needed, and keep the door closed.",
              },
              {
                text: "Avoid answering questions beyond identifying yourself if required in your area.",
              },
              {
                text: "If you feel safe, consider recording for your safety and theirs.",
                script: "I am recording for everyone’s safety.",
              },
            ],
          },
        ],
      },
      {
        text: "If they ask to search you, your home, or your belongings, you can refuse. Say it clearly.",
        script: "I do not consent to a search.",
        conditionals: [
          {
            heading: "If they want to search you or your belongings",
            steps: [
              {
                text: "Say you do not consent to any search.",
                script: "I do not consent to a search.",
              },
              {
                text: "Do not physically block them. If they search anyway, keep repeating that you do not consent.",
              },
              { text: "Do not sign anything you do not understand." },
              {
                text: "Note details you can remember: names, agency, badge numbers, time, and what they searched.",
              },
            ],
          },
        ],
      },
      { text: "Step 4 placeholder" },
      {
        text: "If you are arrested or taken into custody, do not resist. Ask for a lawyer and use your right to remain silent.",
        conditionals: [
          {
            heading: "If they arrest you",
            steps: [
              { text: "Keep your hands visible and do not resist." },
              {
                text: "Say you want to speak to a lawyer.",
                script: "I want to speak to a lawyer.",
              },
              {
                text: "Say you are exercising your right to remain silent.",
                script: "I am exercising my right to remain silent.",
              },
              {
                text: "Do not answer questions or sign documents without your lawyer present.",
              },
            ],
          },
        ],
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
