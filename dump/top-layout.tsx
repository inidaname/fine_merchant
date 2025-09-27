'use client';

import React from 'react';

import Link from 'next/link';
import { FormattedMessage } from 'react-intl';

import { HStack, LinkBox, LinkOverlay } from '@components';
import { RiArrowLeftDownLine, RiArrowRightUpLine } from '@constant/other-icons';
import { usePathname } from '@hooks';

const TopLayout: React.FC = () => {
  const pathName = usePathname();

  const links = [
    {
      link: 'payins',
      text: 'pay-ins',
      icon: RiArrowLeftDownLine,
    },
    {
      link: 'payouts',
      text: 'pay-outs',
      icon: RiArrowRightUpLine,
    },
  ];

  return (
    <HStack className="w-full h-[56px] py-1" spacing="6">
      <HStack
        width="490px"
        alignItems="center"
        className="bg-[#F5F7FA] h-full p-1 rounded-md"
        spacing="4"
      >
        {links.map((link) => (
          <LinkBox
            key={link.link}
            as={HStack}
            alignItems="center"
            justifyContent="center"
            className={`h-full flex-1 ${
              pathName.includes(link.link) ? 'bg-white rounded-md shadow' : ''
            }`}
          >
            <link.icon
              size="20px"
              className={pathName.includes(link.link) ? 'text-gray-900' : 'text-gray-300'}
            />
            <LinkOverlay
              as={Link}
              className={pathName.includes(link.link) ? 'text-gray-900' : 'text-gray-300'}
              href={link.link}
            >
              <FormattedMessage id={link.text} />
            </LinkOverlay>
          </LinkBox>
        ))}
      </HStack>
    </HStack>
  );
};

export default TopLayout;
