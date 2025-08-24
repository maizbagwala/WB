import {ILogin, transformLogin} from '~/models/mapper/login.ts';
import {useDispatch} from 'react-redux';
import Config from '~/config';
import {IAPIBase} from '~/models/apiBase.ts';
import {useClient} from '~/services/client.ts';

export const useProfile = () => {
  const dispatch = useDispatch();
  const {get} = useClient();

  const saveProfile = (data: ILogin) => {
    dispatch({type: Config.ActionType.LOGIN, payload: data});
  };

  const getProfile = async (showLoader = true) => {
    const res = await get<IAPIBase>(Config.ApiConfig.PROFILE, showLoader);
    if (res?.success) {
      const response = res?.data;
      console.log(response);
      saveProfile(transformLogin(response));
    }
  };

  return {getProfile, saveProfile};
};
