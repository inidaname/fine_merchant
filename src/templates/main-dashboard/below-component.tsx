import React from "react";

import { Stack } from "@components";

import RecentActivities from "./recent-activities";

const BelowComponent: React.FC = () => (
  <Stack width="full" mt="4" spacing="4">
    <RecentActivities />
  </Stack>
);

export default BelowComponent;
