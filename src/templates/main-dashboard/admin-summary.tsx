import React from 'react';

import { RiUser3Line } from '@constant/other-icons';
import TotalSummary from '@templates/util/total-summary';

interface Props {
  id?: string;
}

const AdminSummary: React.FC<Props> = () => {
  return (
    <TotalSummary
      listChild={[
        { title: 'admins', value: 10 },
        { title: 'merchants', value: 5000 },
      ]}
      main_details={{ value: 56093, title: 'platform_users' }}
      Icon={<RiUser3Line size="28px" className="text-brand-900" />}
      isLoading
    />
  );
};

export default AdminSummary;
