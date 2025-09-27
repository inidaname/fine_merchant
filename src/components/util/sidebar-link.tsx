'use client';

import React, { useEffect, useState } from 'react';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FormattedMessage } from 'react-intl';

import { Box, HStack, LinkBox, LinkOverlay } from '@components';
import { RemixiconComponentType } from '@constant/other-icons';
import { ChevronDownIcon, ChevronRightIcon } from '@constant/outline-icons';

interface Props {
  link: string;
  text: string;
  Icon?: RemixiconComponentType | React.ElementType;
  isChild?: boolean;
  hasIcon?: boolean;
}

const SidebarLink: React.FC<Props> = ({ link, text, Icon, isChild = false, hasIcon = false }) => {
  const pathName = usePathname();
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const isMatchingPath = pathName.includes(link) && link !== '/';
    setIsActive(isMatchingPath);
  }, [pathName, link, setIsActive]);

  const renderActiveIndicator = () => {
    if ((pathName === link && link === '/') || (pathName === link && !link.endsWith('/'))) {
      return (
        <Box
          position="absolute"
          left="-20px"
          height="20px"
          bgColor="brand.900"
          width="4px"
          borderRightRadius="4px"
        />
      );
    }
    if (isChild && pathName.includes(link)) {
      return (
        <Box
          position="absolute"
          left="-35px"
          height="20px"
          bgColor="brand.900"
          width="4px"
          borderRightRadius="4px"
        />
      );
    }
    return null;
  };

  const getContainerClassNames = () => {
    if (pathName === link && link === '/') {
      return 'bg-[#F5F7FA] font-bold uppercase';
    }
    if (pathName === link && !link.endsWith('/')) {
      return 'bg-[#F5F7FA] font-bold uppercase';
    }
    return '';
  };

  return (
    <LinkBox as="div" key={link} className={`w-full rounded-md ${getContainerClassNames()}`}>
      <HStack
        position="relative"
        minHeight="36px"
        className={`space-x-1 w-full ${!isActive ? 'hover:bg-[#F5F7FA]' : ''}`}
        justifyContent="flex-start"
        py="3"
        px="2"
      >
        {renderActiveIndicator()}

        {Icon && <Icon size="20px" className="text-brand-900" />}

        <LinkOverlay
          href={link}
          color={pathName === link ? 'brand.900' : '#454545'}
          textAlign="left"
          flex={1}
          as={Link}
        >
          <FormattedMessage id={text} />
        </LinkOverlay>

        {hasIcon &&
          (isActive ? (
            <ChevronDownIcon width="20px" height="20px" />
          ) : (
            <ChevronRightIcon width="20px" height="20px" />
          ))}
      </HStack>
    </LinkBox>
  );
};

export default SidebarLink;
