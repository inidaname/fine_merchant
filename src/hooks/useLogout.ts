import { useCallback } from 'react';

import { apiSlice } from '@services/apiSlice';
import { logout } from '@store/reducers/auth-slice';
import { clearDetail } from '@store/reducers/business-detail';
import { clearStep } from '@store/reducers/business-steps-slice';
import { clearFilledSteps } from '@store/reducers/form-filled-steps';
import { clearValidation } from '@store/reducers/form-validation-slice';
import { clearFormData } from '@store/reducers/formdata-slice';
import { resetNotification } from '@store/reducers/notify-verify-login';
import { clearSelectedMerchant } from '@store/reducers/set-merchant-slice';
import { clearEnvState } from '@store/reducers/switch-live';
import { useAppDispatch } from '@store/store';

export function useLogout() {
  const dispatch = useAppDispatch();
  const handleLogout = useCallback(() => {
    dispatch(clearFormData());
    dispatch(clearDetail());
    dispatch(clearFilledSteps());
    dispatch(clearValidation());
    dispatch(clearStep());
    dispatch(clearEnvState());
    dispatch(clearSelectedMerchant());
    dispatch(clearValidation());
    dispatch(resetNotification());
    dispatch(apiSlice.util.resetApiState());
    dispatch(logout());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { handleLogout };
}
