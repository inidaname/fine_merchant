'use client';

import React from 'react';

import { FormattedMessage } from 'react-intl';

import {
  Box,
  ChakraSelect,
  Checkbox,
  Divider,
  HStack,
  IconButton,
  Spacer,
  Text,
  VStack,
} from '@components';
import { RiArrowLeftSLine, RiArrowRightSLine, RiMoreLine } from '@constant/other-icons';

const NotificationsList: React.FC = () => {
  return (
    <VStack className="w-full" px="8" spacing={0} divider={<Divider m="0" p="0" />}>
      <HStack className="w-full" px="5">
        <Box>
          <Checkbox />
        </Box>
        <Spacer flex={1} />
        <Text fontWeight="bold">
          <FormattedMessage id="actions" />
        </Text>
      </HStack>
      <HStack
        className="w-full"
        px="5"
        py="3"
        spacing="8"
        divider={<Divider height="8" orientation="vertical" />}
      >
        <Box>
          <Checkbox />
        </Box>
        <Box flex={1}>
          <Text fontWeight="bold" color="#4F5D75" fontSize="13px">
            Congratulations, Bluecube has been approved.
          </Text>
          <Text color="#99A0AE" fontSize="11px">
            10/11/2024
          </Text>
        </Box>
        <IconButton aria-label="button" icon={<RiMoreLine />} />
      </HStack>
      <HStack
        className="w-full"
        bgColor="blackAlpha.100"
        px="5"
        py="3"
        spacing="8"
        divider={<Divider height="8" orientation="vertical" />}
      >
        <Box>
          <Checkbox />
        </Box>
        <Box flex={1}>
          <Text color="#4F5D75" fontSize="13px">
            Congratulations, Bluecube has been approved.
          </Text>
          <Text color="#99A0AE" fontSize="11px">
            10/11/2024
          </Text>
        </Box>
        <IconButton aria-label="button" icon={<RiMoreLine />} />
      </HStack>
      <HStack
        className="w-full"
        px="5"
        py="3"
        spacing="8"
        divider={<Divider height="8" orientation="vertical" />}
      >
        <Box>
          <Checkbox />
        </Box>
        <Box flex={1}>
          <Text fontWeight="bold" color="#4F5D75" fontSize="13px">
            Congratulations, Bluecube has been approved.
          </Text>
          <Text color="#99A0AE" fontSize="11px">
            10/11/2024
          </Text>
        </Box>
        <IconButton aria-label="button" icon={<RiMoreLine />} />
      </HStack>
      <HStack
        className="w-full"
        bgColor="blackAlpha.100"
        px="5"
        py="3"
        spacing="8"
        divider={<Divider height="8" orientation="vertical" />}
      >
        <Box>
          <Checkbox />
        </Box>
        <Box flex={1}>
          <Text color="#4F5D75" fontSize="13px">
            <Text as="span" color="red.400">
              Onboarding failed:
            </Text>{' '}
            Congratulations, Bluecube has been approved.
          </Text>
          <Text color="#99A0AE" fontSize="11px">
            10/11/2024
          </Text>
        </Box>
        <IconButton aria-label="button" icon={<RiMoreLine />} />
      </HStack>
      <HStack
        className="w-full"
        px="5"
        py="3"
        spacing="8"
        divider={<Divider height="8" orientation="vertical" />}
      >
        <Box>
          <Checkbox />
        </Box>
        <Box flex={1}>
          <Text fontWeight="bold" color="#4F5D75" fontSize="13px">
            Congratulations, Bluecube has been approved.
          </Text>
          <Text color="#99A0AE" fontSize="11px">
            10/11/2024
          </Text>
        </Box>
        <IconButton aria-label="button" icon={<RiMoreLine />} />
      </HStack>
      <HStack
        className="w-full"
        px="5"
        py="3"
        spacing="8"
        divider={<Divider height="8" orientation="vertical" />}
      >
        <Box>
          <Checkbox />
        </Box>
        <Box flex={1}>
          <Text fontWeight="bold" color="#4F5D75" fontSize="13px">
            Congratulations, Bluecube has been approved.
          </Text>
          <Text color="#99A0AE" fontSize="11px">
            10/11/2024
          </Text>
        </Box>
        <IconButton aria-label="button" icon={<RiMoreLine />} />
      </HStack>

      <HStack width="full" mt="8" alignItems="center" justifyContent="space-between">
        <ChakraSelect width="36">
          <option>10 record</option>
        </ChakraSelect>

        <HStack width="80" justifyContent="space-between">
          <Box className="border p-1 rounded-md">
            <RiArrowLeftSLine size="20px" />
          </Box>
          <Text className="border py-1 px-4 rounded-md">1</Text>
          <Text className="border py-1 px-4 rounded-md">2</Text>
          <Text className="border py-1 px-4 rounded-md">3</Text>
          <Box className="border p-1 rounded-md">
            <RiMoreLine />
          </Box>
          <Box className="border p-1 rounded-md">
            <RiArrowRightSLine size="20px" />
          </Box>
        </HStack>
      </HStack>
    </VStack>
  );
};

export default NotificationsList;
