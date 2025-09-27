import React from "react";

import { NextPage } from "next";

import CreateMerchantForm from "@templates/forms/create-merchant-form";

export const runtime = "edge";

const CreateMerchant: NextPage = () => <CreateMerchantForm />;

export default CreateMerchant;
