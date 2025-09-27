import {
  Box,
  Center,
  Divider,
  HStack,
  Progress,
  SkeletonCircle,
  SkeletonText,
  Spinner,
  Stack,
  VStack,
} from '@components';

export const runtime = 'edge';

const Loading = () => {
  return (
    <>
      <Stack width="745px" height={['auto', '166px']} spacing="4">
        <HStack
          height={['166px', 'full']}
          className="border-gray-200 border p-6 rounded-[8px]"
          width={['500px', 'auto']}
          justifyContent="flex-start"
          flex={['unset', '0.5']}
          divider={<Divider orientation="vertical" />}
        >
          <VStack
            alignItems="flex-start"
            justifyContent="center"
            className="h-full space-y-2 w-[160px]"
          >
            <SkeletonCircle />
            <SkeletonText noOfLines={1} width="full" />
            <SkeletonText noOfLines={1} width="full" />
          </VStack>
          <VStack
            alignItems="flex-start"
            justifyContent="center"
            className="h-full space-y-4 px-4 py-2"
            flex={1}
          >
            <Box className="space-y-1 w-full">
              <SkeletonText noOfLines={1} width="full" />
              <SkeletonText noOfLines={1} width="full" />
            </Box>
            <Box className="space-y-1 w-full">
              <SkeletonText noOfLines={1} width="full" />
              <SkeletonText noOfLines={1} width="full" />
            </Box>
          </VStack>
        </HStack>
        <HStack
          height={['166px', 'full']}
          className="border-gray-200 border p-6 rounded-[8px]"
          width={['500px', 'auto']}
          justifyContent="flex-start"
          flex={['unset', '0.5']}
          divider={<Divider orientation="vertical" />}
        >
          <VStack
            alignItems="flex-start"
            justifyContent="center"
            className="h-full space-y-2 w-[160px]"
          >
            <SkeletonCircle />
            <SkeletonText noOfLines={1} width="full" />
            <SkeletonText noOfLines={1} width="full" />
          </VStack>
          <VStack
            alignItems="flex-start"
            justifyContent="center"
            className="h-full space-y-4 px-4 py-2"
            flex={1}
          >
            <Box className="space-y-1 w-full">
              <SkeletonText noOfLines={1} width="full" />
              <SkeletonText noOfLines={1} width="full" />
            </Box>
            <Box className="space-y-1 w-full">
              <SkeletonText noOfLines={1} width="full" />
              <SkeletonText noOfLines={1} width="full" />
            </Box>
          </VStack>
        </HStack>
      </Stack>
      <Stack width="full" spacing={4} align={['unset', 'stretch']} mt={6}>
        <Box width="353px" p="6" className="border border-[#E4E4E7] rounded-md">
          <VStack spacing={4} align="stretch">
            <SkeletonText noOfLines={1} width="7" />
            {[...Array(4)].map((item) => (
              <Box className="space-y-2 py-1" key={item}>
                <HStack justify="space-between">
                  <SkeletonText noOfLines={1} width={4} />
                  <SkeletonText noOfLines={1} width={4} />
                </HStack>
                <Progress colorScheme="gray" size="xs" value={80} isIndeterminate />
              </Box>
            ))}
          </VStack>
        </Box>
        <Center flex={1} p="6" className="border border-[#E4E4E7] rounded-md">
          <Spinner width="28" height="28" />
        </Center>
      </Stack>
    </>
  );
};

export default Loading;
