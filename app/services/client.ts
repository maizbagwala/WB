import axios, {AxiosInstance} from 'axios';
import Config from '~/config';
import {IAPIBase} from '~/models/apiBase.ts';
import {Components} from '~/components';
import {store} from '~/store/store';
import AppAlertDialog from '~/components/AppAlertDialog';
import ReactNativeBlobUtil, {FetchBlobResponse} from 'react-native-blob-util';

export const appApiClient = axios.create({
  baseURL: Config.ApiConfig.BASE_API_URL,
  responseType: 'json',
  withCredentials: true,
  headers: {'Api-Key': Config.ApiConfig.AUTH_HEADER, IsDevice: 1},
  timeout: 60000,
  validateStatus: status => {
    return status < 500;
  },
});

export const useClient = () => {
  const get = async <Type>(
    path: string,
    showLoader: boolean = true,
    isBlob: boolean = false,
    apiClient: AxiosInstance = appApiClient,
  ): Promise<Type | null> => {
    //Redux

    const storeState = store.getState();

    //Const
    const userSessionToken = storeState.AUTH.token;
    // const userSessionToken = undefined;

    try {
      if (Config.ApiConfig.SHOW_CONSOLE_LOGS) {
        console.log('GET: URL ENC', path);
        console.log('GET: TOKEN', `Bearer ${userSessionToken ?? ''}`);
      }

      if (showLoader) {
        Components.AppLoader.show();
      }
      const config = {
        headers: {
          Authorization: userSessionToken ? `Bearer ${userSessionToken}` : null,
        },
      };
      const responseType: any = isBlob ? {responseType: 'blob'} : {};
      let rawResponse = await apiClient.get(path, {...config, ...responseType});

      if (Config.ApiConfig.SHOW_CONSOLE_LOGS) {
        console.log('rawResponse: ', rawResponse.data);
      }
      let decryptedResponse;
      if (testJSON(rawResponse.data)) {
        decryptedResponse = rawResponse.data;
      } else {
        decryptedResponse = <IAPIBase>(
          JSON.parse(Config.EncryptionDecryption.decrypt(rawResponse.data))
        );
      }

      if (Config.ApiConfig.SHOW_CONSOLE_LOGS) {
        console.log('GET: API RESPONSE:', path, decryptedResponse.data);
      }
      if (showLoader) {
        Components.AppLoader.hide(200);
      }

      return manageResponse(decryptedResponse) as unknown as Type;
    } catch (err: any) {
      console.log(`GET: API ${path} ERROR: `, err);
      const error = err;
      if (showLoader) {
        Components.AppLoader.hide(100);
      }

      setTimeout(() => {
        AppAlertDialog.showMessage(
          'Error',
          error.message,
          Config.Images.icons.ic_error,
          'OK',
          () => {},
          null,
          null,
          true,
          true,
        );
        // Toast.show({
        //     type: 'error',
        //     text1: 'Error',
        //     text2: error.message,
        //     visibilityTime: 1500,
        // });
      }, 400);
      return null;
    }
  };

  const getBlob = (
    path: string,
    onProgress: any,
  ): Promise<FetchBlobResponse> => {
    const storeState = store.getState();

    //Const
    const userSessionToken = storeState.AUTH.token;
    // const userSessionToken = undefined;
    return new Promise((resolve, reject) => {
      ReactNativeBlobUtil.config({
        fileCache: true,
        path:
          ReactNativeBlobUtil.fs.dirs.DocumentDir +
          '/WhatsBanned_History_' +
          new Date().getUTCMilliseconds() +
          '.pdf',
      })
        .fetch('get', Config.ApiConfig.BASE_API_URL + path, {
          'Api-Key': Config.ApiConfig.AUTH_HEADER,
          Authorization: userSessionToken ? `Bearer ${userSessionToken}` : '',
          'Content-Type': 'application/pdf',
        })
        .progress((received, total) => {
          onProgress(received, total);
          console.log('progress', received, total);
        })
        .then(res => {
          console.log(res);
          resolve(res);
        })
        .catch(err => {
          console.log(err);
          reject(err);
        });
    });
  };

  const post = async <Type>(
    path: string,
    formData: object,
    showLoader: boolean = true,
    token?: string,
    multipart: boolean = false,
    apiClient: AxiosInstance = appApiClient,
  ): Promise<Type | null> => {
    //Redux
    const storeState = store.getState();
    //Const
    const userSessionToken = storeState.AUTH.token;

    try {
      if (Config.ApiConfig.SHOW_CONSOLE_LOGS) {
        console.log('------------------POST API CALL------------------');
        console.log('POST: URL:', path);
        console.log('POST: FORM DATA:', formData);
        console.log('POST: TOKEN param', `${token}`);
        console.log('POST: TOKEN', `${userSessionToken}`);
      }

      if (showLoader) {
        Components.AppLoader.show();
      }
      const config = {
        headers: {
          Authorization: token
            ? `Bearer ${token}`
            : userSessionToken
            ? `Bearer ${userSessionToken}`
            : null,
          'Content-Type': multipart
            ? 'multipart/form-data'
            : 'application/json',
        },
      };

      let encryptedData;
      if (!multipart) {
        encryptedData = Config.EncryptionDecryption.encrypt(
          JSON.stringify(formData),
        );
      }

      const reqObj = {
        data: encryptedData,
      };

      if (Config.ApiConfig.SHOW_CONSOLE_LOGS) {
        console.log('encryptedData: ', reqObj);
      }
      const rawResponse = await apiClient.post(
        path,
        multipart ? formData : reqObj,
        config,
      );

      if (Config.ApiConfig.SHOW_CONSOLE_LOGS) {
        console.log('rawResponse: ', rawResponse.data);
      }
      let decryptedResponse;
      if (testJSON(rawResponse.data)) {
        decryptedResponse = rawResponse.data;
      } else {
        decryptedResponse = <IAPIBase>(
          JSON.parse(Config.EncryptionDecryption.decrypt(rawResponse.data))
        );
      }

      if (Config.ApiConfig.SHOW_CONSOLE_LOGS) {
        console.log(
          'POST: API HTTP DECRYPTED RESPONSE:',
          path,
          decryptedResponse,
        );
        console.log(
          'POST: API HTTP STATUS CODE:',
          path,
          decryptedResponse.status_code,
        );
        console.log('POST: API RESPONSE:', path, decryptedResponse.data);
      }
      if (showLoader) {
        Components.AppLoader.hide(100);
      }

      if (decryptedResponse === undefined || decryptedResponse === null) {
        return null;
      }

      return manageResponse(decryptedResponse) as unknown as Type;
    } catch (err: any) {
      console.log(`POST: API ${path} ERROR: `, err);
      const error = err;
      if (showLoader) {
        Components.AppLoader.hide(100);
      }

      setTimeout(() => {
        console.log(JSON.stringify(error));
        AppAlertDialog.showMessage(
          'Error',
          error.message,
          Config.Images.icons.ic_error,
          'OK',
          () => {},
          null,
          null,
          true,
          true,
        );
        // Toast.show({
        //     type: 'error',
        //     text1: error.message,
        //     visibilityTime: 1500,
        // });
      }, 400);
      return null;
    }
  };

  const put = async <Type>(
    path: string,
    formData: any,
    showLoader: boolean = true,
    multipart: boolean = false,
    apiClient: AxiosInstance = appApiClient,
  ): Promise<Type | null> => {
    //Redux
    const storeState = store.getState();
    //Const
    const userSessionToken = storeState.AUTH.token;

    try {
      if (Config.ApiConfig.SHOW_CONSOLE_LOGS) {
        console.log('------------------POST API CALL------------------');
        console.log('PUT: URL:', path);
        console.log('PUT: FORM DATA:', formData);
        console.log('PUT: TOKEN', `${userSessionToken}`);
      }

      if (showLoader) {
        Components.AppLoader.show();
      }
      const config = {
        headers: {
          Authorization: userSessionToken ? `Bearer ${userSessionToken}` : null,
          'Content-Type': multipart
            ? 'multipart/form-data'
            : 'application/json',
        },
      };

      const encryptedData = Config.EncryptionDecryption.encrypt(
        JSON.stringify(formData),
      );
      const reqObj = {
        data: encryptedData,
      };
      if (Config.ApiConfig.SHOW_CONSOLE_LOGS) {
        console.log('encryptedData: ', reqObj);
      }
      let rawResponse = await apiClient.put(path, reqObj, config);

      if (Config.ApiConfig.SHOW_CONSOLE_LOGS) {
        console.log('rawResponse: ', rawResponse.data);
      }
      let decryptedResponse;
      if (testJSON(rawResponse.data)) {
        decryptedResponse = rawResponse.data;
      } else {
        decryptedResponse = <IAPIBase>(
          JSON.parse(Config.EncryptionDecryption.decrypt(rawResponse.data))
        );
      }

      if (Config.ApiConfig.SHOW_CONSOLE_LOGS) {
        console.log(
          'PUT: API HTTP DECRYPTED RESPONSE:',
          path,
          decryptedResponse,
        );
        console.log(
          'PUT: API HTTP STATUS CODE:',
          path,
          decryptedResponse.status_code,
        );
        console.log('PUT: API RESPONSE:', path, decryptedResponse.data);
      }
      if (showLoader) {
        Components.AppLoader.hide(100);
      }

      return manageResponse(decryptedResponse) as unknown as Type;
    } catch (err: any) {
      console.log('catch');
      console.log(`PUT: API ${path} ERROR: `, err);
      const error = err;
      if (showLoader) {
        Components.AppLoader.hide(100);
      }

      setTimeout(() => {
        AppAlertDialog.showMessage(
          'Error',
          error.message,
          Config.Images.icons.ic_error,
          'OK',
          () => {},
          null,
          null,
          true,
          true,
        );
        // Toast.show({
        //     type: 'error',
        //     text1: error.message,
        //     visibilityTime: 1500,
        // });
      }, 400);
      return error;
    }
  };

  const Delete = async <Type>(
    path: string,
    formData: object,
    showLoader: boolean = true,
    token?: string,
    apiClient: AxiosInstance = appApiClient,
  ): Promise<Type | null> => {
    //Redux
    const storeState = store.getState();
    //Const
    const userSessionToken = storeState.AUTH.token;

    try {
      if (Config.ApiConfig.SHOW_CONSOLE_LOGS) {
        console.log('------------------DELETE API CALL------------------');
        console.log('DELETE: URL:', path);
        console.log('DELETE: FORM DATA:', formData);
        console.log('DELETE: TOKEN param', `${token}`);
        console.log('DELETE: TOKEN', `${userSessionToken}`);
      }

      if (showLoader) {
        Components.AppLoader.show();
      }
      const config = {
        headers: {
          Authorization: token
            ? `Bearer ${token}`
            : userSessionToken
            ? `Bearer ${userSessionToken}`
            : null,
          'Content-Type': 'application/json',
        },
        data: {},
      };

      const encryptedData = Config.EncryptionDecryption.encrypt(
        JSON.stringify(formData),
      );
      const reqObj = {
        data: encryptedData,
      };
      if (Config.ApiConfig.SHOW_CONSOLE_LOGS) {
        console.log('encryptedData: ', reqObj);
      }
      config.data = reqObj;

      const rawResponse = await apiClient.delete(path, config);

      if (Config.ApiConfig.SHOW_CONSOLE_LOGS) {
        console.log('rawResponse: ', rawResponse.data);
      }
      let decryptedResponse;
      if (testJSON(rawResponse.data)) {
        decryptedResponse = rawResponse.data;
      } else {
        decryptedResponse = <IAPIBase>(
          JSON.parse(Config.EncryptionDecryption.decrypt(rawResponse.data))
        );
      }

      if (Config.ApiConfig.SHOW_CONSOLE_LOGS) {
        console.log(
          'DELETE: API HTTP DECRYPTED RESPONSE:',
          path,
          decryptedResponse,
        );
        console.log(
          'DELETE: API HTTP STATUS CODE:',
          path,
          decryptedResponse.status_code,
        );
        console.log('DELETE: API RESPONSE:', path, decryptedResponse.data);
      }
      if (showLoader) {
        Components.AppLoader.hide(100);
      }

      if (decryptedResponse === undefined || decryptedResponse === null) {
        return null;
      }

      return manageResponse(decryptedResponse) as unknown as Type;
    } catch (err: any) {
      console.log(`DELETE: API ${path} ERROR: `, err);
      const error = err;
      if (showLoader) {
        Components.AppLoader.hide(100);
      }

      setTimeout(() => {
        console.log(JSON.stringify(error));
        AppAlertDialog.showMessage(
          'Error',
          error.message,
          Config.Images.icons.ic_error,
          'OK',
          () => {},
          null,
          null,
          true,
          true,
        );
      }, 400);
      return null;
    }
  };

  const manageResponse = (rawResponse: IAPIBase): IAPIBase | null => {
    const response = rawResponse;
    if (response === null) {
      return null;
    } else if (response.status_code === undefined) {
      return response;
    } else if (response.status_code === 200 || response.status_code === 201) {
      return response;
    } else {
      manageApiResponseCode(response);
      return null;
    }
  };

  const manageApiResponseCode = (res: IAPIBase) => {
    const message =
      res.error && res.error.length > 0 ? res.error[0].message : res.message;

    // const { store } = configureStore();
    const onLogout = () => {
      const storeState = store.getState();
      const token = storeState.AUTH.fcm;
      const obj = {
        fcm: token,
      };
      // post(Config.ApiConfig.LOGOUT, obj).then(result => {
      store.dispatch({type: 'auth/logout'});
      // });
    };
    // if (res.status_code === 401 || res.status_code === 402 || res.status_code === 403 || res.status_code === 404) {
    if (res.status_code === 401 || res.status_code === 402) {
      onLogout();
      setTimeout(() => {
        AppAlertDialog.showMessage(
          'Error',
          message,
          Config.Images.icons.ic_error,
          'OK',
          () => {
            // dispatch({type: "auth/logout"});
          },
          null,
          null,
          true,
          true,
        );
      }, 500);
    } else if (res.status_code === 102 || res.status_code === 103) {
      //102 = Account is not active
      //103 = Account is deleted
      // navigationRef.current?.navigate('AccountStatus', {
      //     title: 'Account',
      //     message: res.message,
      //     email: res.data.contact_email,
      // });
    } else if (res.status_code === 301) {
      // Components.AppAlertDialog.showMessage(
      //     res.data.title,
      //     res.data.message,
      //     Config.Images.icons.ic_info_primary,
      //     'UPDATE',
      //     () => {
      //         Utils.redirectToStore();
      //     },
      //     null,
      //     () => {},
      //     false,
      //     true,
      // );
    } else {
      setTimeout(() => {
        AppAlertDialog.showMessage(
          'Error',
          message,
          Config.Images.icons.ic_error,
          'OK',
          () => {},
          null,
          null,
          true,
          true,
        );
      }, 400);
    }
  };

  function testJSON(text: any) {
    if (typeof text !== 'string') {
      console.log(typeof text);
      try {
        text = JSON.stringify(text);
      } catch (e) {
        return false;
      }
    }
    try {
      JSON.parse(text);
      return true;
    } catch (error) {
      return false;
    }
  }

  return {get, post, put, Delete, getBlob};
};
