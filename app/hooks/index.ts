import {useProfile} from '~/hooks/profile.ts';
import {useBiometricLock} from '~/hooks/biometricLock.ts';
import useOnResume from '~/hooks/onResume.ts';
import useSocialLogin from '~/hooks/socialLogin.ts';
import useAuth from '~/hooks/auth.ts';

export default {
  useProfile,
  useBiometricLock,
  useOnResume,
  useSocialLogin,
  useAuth,
};
