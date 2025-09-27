"use client";

import React, { memo } from "react";

import SidebarLink from "@components/util/sidebar-link";
import { productList, settingsNavList } from "@constant/list-items";

export const ProductsMenu: React.FC = memo(() => {
  return productList.map((product) => (
    <SidebarLink key={product.link} {...product} />
  ));
});

export const SettingsMenu: React.FC = memo(() => {
  return settingsNavList.map((product) => (
    <SidebarLink key={product.link} {...product} />
  ));
});

ProductsMenu.displayName = "ProductsMenu";
SettingsMenu.displayName = "SettingsMenu";

const SideMenuList = [
  // { title: "overview", Child: OverviewMenu },
  { title: "services", Child: ProductsMenu },
  // { title: "main", Child: MainMenu },
  { title: "others", Child: SettingsMenu },
];

export default SideMenuList;
