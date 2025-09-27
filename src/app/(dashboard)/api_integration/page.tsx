import React from "react";

import { Box, Divider } from "@components";
import GenerateKeys from "@templates/api_integration/generate-keys";
import WebHook from "@templates/api_integration/web-hook";
import TopSectionLayout from "@templates/util/top-section-layout";

export const runtime = "edge";

export default function Page() {
  return (
    <Box px={["1", "8"]} py="4" className="space-y-4 w-screen md:w-auto">
      <TopSectionLayout
        heading="api_integration"
        subHeading="easily_generate_api"
      />
      <GenerateKeys />
      <Divider />
      <TopSectionLayout
        heading="callback_url"
        subHeading="web_hook_description"
      />
      <WebHook />
    </Box>
  );
}
