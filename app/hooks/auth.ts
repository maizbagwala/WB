import Config from '~/config';
import {useNavigation} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {IAPIBase} from '~/models/apiBase.ts';
import {useClient} from '~/services/client.ts';
import {selectFcm} from '~/store/reducer/authReducer.ts';

const useAuth = () => {
  const navigationHook = useNavigation();
  const dispatch = useDispatch();
  const {post} = useClient();
  const selectedFcm = useSelector(selectFcm);

  const logout = async () => {
    const obj = {
      fcm: selectedFcm,
    };
    const res = await post<IAPIBase>(Config.ApiConfig.LOGOUT, obj);
    if (!res?.success) {
      return;
    }
    dispatch({type: Config.ActionType.LOGOUT});
    navigationHook.reset({
      index: 0,
      routes: [{name: Config.Routes.Login}],
    });
  };

  return {logout};
};

export default useAuth;
