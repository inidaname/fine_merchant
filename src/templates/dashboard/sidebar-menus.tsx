"use client";

import React, { memo } from "react";

import { usePathname } from "next/navigation";

import { VStack } from "@components";
import SidebarLink from "@components/util/sidebar-link";
import {
  dashboardList,
  productList,
  resourceNavList,
  settingsNavList,
} from "@constant/list-items";

export const ProductsMenu: React.FC = memo(() => {
  const pathName = usePathname();
  return productList.map(({ children, ...product }, index) => (
    <React.Fragment key={`${product.link}-${index}`}>
      <SidebarLink
        key={`${product.link}-index-${index}`}
        {...product}
        hasIcon
      />
      {children &&
        pathName.includes(product.link) &&
        children.map((child, index) => (
          <VStack key={`${child.link}-index-${index}`} className="w-full pl-4">
            <SidebarLink {...child} isChild />
          </VStack>
        ))}
    </React.Fragment>
  ));
});

export const SettingsMenu: React.FC = memo(() => {
  return settingsNavList.map((product, index) => (
    <SidebarLink key={`${product.link}-index-${index}`} {...product} />
  ));
});

const OverviewMenu: React.FC = memo(() => {
  return dashboardList.map((product, index) => (
    <SidebarLink key={`${product.link}-index-${index}`} {...product} />
  ));
});
const Resources: React.FC = memo(() => {
  return resourceNavList.map((product, index) => (
    <SidebarLink key={`${product.link}-index-${index}`} {...product} />
  ));
});

ProductsMenu.displayName = "ProductsMenu";
SettingsMenu.displayName = "SettingsMenu";
OverviewMenu.displayName = "OverviewMenu";
Resources.displayName = "Resources";

const SideMenuList = [
  { title: "overview", Child: OverviewMenu },
  { title: "product", Child: ProductsMenu },
  { title: "business", Child: SettingsMenu },
  { title: "resources", Child: Resources },
];

export default SideMenuList;
