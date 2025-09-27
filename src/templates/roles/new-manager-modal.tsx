import React from 'react';

import { FormattedMessage } from 'react-intl';

import { Box, Button, Text } from '@components';
import { RiAddLine } from '@constant/other-icons';
import ModalDisplay from '@templates/util/modal-display';

const NewManagerModal: React.FC = () => {
  return (
    <ModalDisplay
      size="2xl"
      action={
        <Button width="fit-content" alignSelf="flex-end" rightIcon={<RiAddLine size="20px" />}>
          <FormattedMessage id="new_manager" />
        </Button>
      }
    >
      <Box height="full" width="full" py="6">
        <Box height="138px" width="full" bgColor="brand.900" color="white">
          <Text>Invite New User</Text>
        </Box>
      </Box>
    </ModalDisplay>
  );
};

export default NewManagerModal;
