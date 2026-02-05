import type { SituationData } from "./types";

export const SITUATION_DATA: Record<string, SituationData> = {
  door: {
    title: "Someone is at my door",
    context: "home",
    remember: {
      items: [
        "You do not have to open the door unless they show a valid judicial warrant.",
        "Do not lie. You can choose to remain silent.",
        "Stay calm, and do not physically resist.",
      ],
    },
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
        script: "I do not consent to your entry.",
        conditionals: [
          {
            heading: "If they enter anyway",
            steps: [
              {
                text: "Remain calm.",
              },
              {
                text: "Clearly restate your non-consent, but do not resist.",
                script: "I do not consent to your entry.",
              },
              {
                text: "Do not answer questions.",
                script: "I am exercising my right to remain silent.",
              },
              {
                text: "Do not sign any documents.",
                script: "I do not consent to signing any documents.",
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
    title: "Someone stopped me in public",
    context: "public",
    remember: {
      items: [
        "You have the right to remain silent.",
        "You do not have to consent to searches.",
        "Stay calm, and do not physically interfere.",
      ],
    },
    checklist: [
      {
        text: "Remain calm. Do not run or resist.",
      },
      {
        text: "Always keep your hands visible.",
        script: "I am keeping my hands visible.",
      },
      {
        text: "Ask them to show their badge or identification.",
        script: "Can you show me your badge or identification?",
      },
      {
        text: "Ask if you are being detained.",
        script: "Am I being detained?",
        conditionals: [
          {
            heading: "If they allow you to walk away",
            steps: [
              {
                text: "Leave calmly, and go somewhere safe.",
              },
              {
                text: "Write down what happened as soon as possible.",
              },
            ],
          },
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
      {
        text: "Do not consent to a search.",
        script: "I do not consent to a search.",
        conditionals: [
          {
            heading: "If they search you anyway",
            steps: [
              {
                text: "Clearly restate that you do not consent.",
                script: "I do not consent to a search.",
              },
              {
                text: "Do not physically interfere.",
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
            heading: "Afterwards, if you are safe",
            steps: [
              {
                text: "Ask witnesses what they saw.",
              },
              {
                text: "Ask for their contact information.",
              },
            ],
          },
        ],
      },
    ],
  },
  work: {
    title: "Someone stopped me at work",
    context: "work",
    remember: {
      items: [
        "You can ask to speak with your supervisor or employer.",
        "You do not have to answer questions.",
        "Stay calm, and avoid escalating the situation.",
      ],
    },
    checklist: [
      {
        text: "Remain calm. Do not run or resist.",
      },
      {
        text: "If possible, move to a non-public work area (example: kitchen or backroom).",
      },
      {
        text: "Ask if you are being detained.",
        script: "Am I being detained?",
        conditionals: [
          {
            heading: "If they allow you to walk away",
            steps: [
              {
                text: "Find your supervisor or manager, and share what happened.",
              },
              {
                text: "Write down what happened as soon as possible.",
              },
            ],
          },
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
      {
        text: "Remain silent if they continue to ask questions or make demands.",
        script: "I am exercising my right to remain silent.",
        conditionals: [
          {
            heading: "Afterwards, if you are safe",
            steps: [
              {
                text: "Ask coworkers what they saw.",
              },
              {
                text: "Ask for their contact information.",
              },
            ],
          },
        ],
      },
    ],
  },
  vehicle: {
    title: "Someone stopped me in my vehicle",
    context: "vehicle",
    remember: {
      items: [
        "Provide required documents when requested, but you can remain silent otherwise.",
        "You do not have to consent to a vehicle search.",
        "Do not physically resist or interfere.",
      ],
    },
    checklist: [
      {
        text: "Pull over safely. Do not drive away or resist.",
      },
      {
        text: "Turn on interior lights, and open the window.",
      },
      {
        text: "Always keep your hands visible.",
        script: "I am keeping my hands visible.",
      },
      {
        text: "Upon request, provide your identification.",
        script:
          "I will be reaching for my documents now. Please give me a moment.",
      },
      {
        text: "Ask them to show their badge or identification.",
        script: "Can you show me your badge or identification?",
      },
      {
        text: "Ask if you are free to drive away.",
        script: "Am I free to drive away?",
        conditionals: [
          {
            heading: "If they allow you to leave",
            steps: [
              {
                text: "Wait until it is safe, then drive away calmly.",
              },
            ],
          },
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
      {
        text: "Do not consent to a vehicle search.",
        script: "I do not consent to a search.",
        conditionals: [
          {
            heading: "If they search anyway",
            steps: [
              {
                text: "Clearly restate that you do not consent.",
                script: "I do not consent to a search.",
              },
              {
                text: "Do not physically interfere.",
              },
            ],
          },
          {
            heading: "If they ask you to step outside the vehicle",
            steps: [
              {
                text: "Remain calm, and do not resist.",
              },
              {
                text: "Do not answer questions.",
                script: "I am exercising my right to remain silent.",
              },
              {
                text: "Do not sign any documents.",
                script: "I do not consent to signing any documents.",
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
            heading: "Afterwards, if you are safe",
            steps: [
              {
                text: "Make sure traffic is safe before speaking with witnesses.",
              },
              {
                text: "Ask witnesses what they saw.",
              },
              {
                text: "Ask for their contact information.",
              },
            ],
          },
        ],
      },
    ],
  },
  detained: {
    title: "Someone detained me",
    context: "custody",
    remember: {
      items: [
        "You have the right to remain silent.",
        "Do not sign any documents without a lawyer.",
        "Stay calm, and do not physically resist.",
      ],
    },
    checklist: [
      {
        text: "Remain calm. Do not run or resist.",
      },
      {
        text: "Always keep your hands visible.",
        script: "I am keeping my hands visible.",
      },
      {
        text: "Do not sign any documents.",
        script: "I do not consent to signing any documents.",
      },
      {
        text: "Ask for a lawyer.",
        script: "I want to speak to a lawyer.",
        note: "You have the right to a lawyer, but the government may not provide one for free. You can ask for a list of free or low-cost legal services. Non-citizens may ask to contact their consulate.",
      },
      {
        text: "Remain silent if they continue to ask questions or make demands.",
        script: "I am exercising my right to remain silent.",
      },
    ],
  },
  help: {
    title: "I am trying to help someone else",
    context: "witness",
    remember: {
      items: [
        "You have the right to record law enforcement actions in public areas.",
        "Do not physically interfere.",
        "Stay calm, and listen to avoid escalation.",
      ],
    },
    checklist: [
      {
        text: "Remain calm, and keep your distance.",
      },
      {
        text: "Do not argue or escalate the situation.",
      },
      {
        text: "Record a video if you are safe.",
      },
      {
        text: "Avoid making demands. Ask non-confrontational questions.",
        script: "Are they being detained?",
      },
      {
        text: "Do not provide information or consent on behalf of the other person.",
      },
      {
        text: "If appropriate, give neutral reminders.",
        script:
          "Remember, you have the right to remain silent and ask for a lawyer.",
      },
      {
        text: "Write down what you observed if you are safe.",
        conditionals: [
          {
            heading: "If you recorded video",
            steps: [
              {
                text: "Save the recording.",
              },
            ],
          },
        ],
      },
    ],
  },
};

export const DEFAULT_SITUATION_ID = "door";
