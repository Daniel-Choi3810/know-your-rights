import type { Meta, StoryObj } from "@storybook/preact";
import { Home as HomeIcon, Settings as SettingsIcon } from "lucide-react";

import { BottomNavItem } from "./BottomNavItem";

const meta: Meta<typeof BottomNavItem> = {
  title: "Components/BottomNavItem",
  component: BottomNavItem,
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <div style={{ width: "100px" }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    isActive: {
      control: "boolean",
      description: "Whether this nav item is currently active",
    },
    onNavigate: {
      action: "navigated",
      description: "Callback when the item is clicked",
    },
  },
};

export default meta;
type Story = StoryObj<typeof BottomNavItem>;

export const Active: Story = {
  args: {
    item: {
      id: "home",
      label: "Home",
      icon: HomeIcon,
      path: "/",
    },
    isActive: true,
    onNavigate: () => {},
  },
};

export const Inactive: Story = {
  args: {
    item: {
      id: "settings",
      label: "Settings",
      icon: SettingsIcon,
      path: "/settings",
    },
    isActive: false,
    onNavigate: () => {},
  },
};
