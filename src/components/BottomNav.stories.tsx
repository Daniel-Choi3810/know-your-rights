import { h } from "preact";

import { BottomNav } from "./BottomNav";

export default {
  component: BottomNav,
};

export const Default = {
  render: (args) => <BottomNav {...args} />,
  args: { activeTab: "home" },
};
