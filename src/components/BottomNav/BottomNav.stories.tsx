import type { Meta, StoryObj } from "@storybook/preact";
import { LocationProvider } from "preact-iso";
import { BottomNavBar } from "./BottomNavBar";

const meta: Meta<typeof BottomNavBar> = {
  title: "Components/BottomNavBar",
  component: BottomNavBar,
  parameters: {
    layout: "fullscreen",
  },
  decorators: [
    (Story) => (
      <LocationProvider>
        <div style={{ paddingBottom: "80px", minHeight: "200px" }}>
          <p style={{ padding: "16px", color: "#666" }}>
            Page content goes here. The navigation bar is fixed at the bottom.
          </p>
          <Story />
        </div>
      </LocationProvider>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof BottomNavBar>;

export const Default: Story = {};
