import React from "react";

import { NextPage } from "next";

import { Center, VStack } from "@components";
import StartedHeader from "@templates/dashboard/started-header";
import MerchantStartForm from "@templates/forms/merchant-start-form";
import Back from "@templates/util/back-btn";

export const runtime = "edge";

const GetStarted: NextPage = () => (
  <>
    <Back />
    <Center flexDirection="column" className="w-full" flex={1} bgColor="white">
      <VStack alignItems="flex-start" className="w-[503px] h-[356px] space-y-4">
        <StartedHeader />
        <MerchantStartForm />
      </VStack>
    </Center>
  </>
);

export default GetStarted;
