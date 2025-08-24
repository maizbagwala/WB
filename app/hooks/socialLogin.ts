import {Components} from '~/components';
import appleAuth from '@invertase/react-native-apple-authentication';
import jwt_decode from 'jwt-decode';
import {
  GoogleSignin,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import ApiConfig from '~/config/api-config.ts';
import {
  AccessToken,
  GraphRequest,
  GraphRequestManager,
  LoginManager,
} from 'react-native-fbsdk-next';
import AppAlertDialog from '~/components/AppAlertDialog';
import {useTranslation} from 'react-i18next';

const useSocialLogin = () => {
  const {t} = useTranslation();
  const appleLogin = async (
    onSocialLogin: (
      providerId: string,
      name: string,
      email: string,
      avatar: string,
      type: string,
    ) => void,
  ) => {
    try {
      Components.AppLoader.show();
      const appleAuthRequestResponse = await appleAuth.performRequest({
        requestedOperation: appleAuth.Operation.LOGIN,
        requestedScopes: [appleAuth.Scope.EMAIL, appleAuth.Scope.FULL_NAME],
      });
      const credentialState = await appleAuth.getCredentialStateForUser(
        appleAuthRequestResponse.user,
      );
      console.log('state', credentialState);
      const tokenData1 = jwt_decode(
        appleAuthRequestResponse.identityToken ?? '',
      );
      console.log('token data', tokenData1);
      console.log(tokenData1.email);
      console.log(appleAuthRequestResponse);

      if (credentialState === appleAuth.State.AUTHORIZED) {
        Components.AppLoader.hide();
        let userEmail =
          appleAuthRequestResponse.email != null
            ? appleAuthRequestResponse.email
            : tokenData1.email;
        let name1 = `${
          appleAuthRequestResponse.fullName?.givenName !== null
            ? appleAuthRequestResponse.fullName?.givenName
            : ''
        } ${
          appleAuthRequestResponse.fullName?.familyName !== null
            ? appleAuthRequestResponse.fullName?.familyName
            : ''
        }`;
        let provider_id =
          appleAuthRequestResponse.authorizationCode?.split('.')[2] !==
          undefined
            ? appleAuthRequestResponse.authorizationCode?.split('.')[2]
            : '';
        let avatar = '';

        onSocialLogin(provider_id, name1, userEmail, avatar, 'apple');
      } else {
        console.log('AUTHORIZED Failed');
        Components.AppLoader.hide();
      }
    } catch (error: any) {
      Components.AppLoader.hide();
      console.log(error);
    }
  };

  const googleSignIn = async (
    onSocialLogin: (
      providerId: string,
      name: string,
      email: string,
      avatar: string,
      type: string,
    ) => void,
  ) => {
    // It will prompt google SignIn Widget
    try {
      Components.AppLoader.show();
      GoogleSignin.configure({
        scopes: ['profile', 'email'], // what API you want to access on behalf of the user, default is email and profile
        webClientId: ApiConfig.WEB_CLIENT_ID, // client ID of type WEB for your server (needed to verify user ID and offline access)
        offlineAccess: true, // if you want to access Google API on behalf of the user FROM YOUR SERVER
        forceCodeForRefreshToken: true, // [Android] related to `serverAuthCode`, read the docs link below *.
        iosClientId: ApiConfig.IOS_CLIENT_ID,
      });
      await GoogleSignin.hasPlayServices({
        showPlayServicesUpdateDialog: true,
      });
      Components.AppLoader.hide();
      const userInfo = await GoogleSignin.signIn();
      const givenUserName =
        userInfo.user.givenName !== null &&
        userInfo.user.givenName !== 'null' &&
        userInfo.user.givenName !== 'null null'
          ? userInfo.user.givenName
          : '';
      const familyUserName =
        userInfo.user.familyName !== null &&
        userInfo.user.familyName !== 'null' &&
        userInfo.user.familyName !== 'null null'
          ? userInfo.user.familyName
          : '';
      const userNameInfo = `${givenUserName} ${familyUserName}`;
      const avtar = userInfo.user.photo != null ? userInfo.user.photo : '';
      onSocialLogin(
        userInfo.user.id,
        userNameInfo,
        userInfo.user.email,
        avtar,
        'google',
      );
    } catch (error: any) {
      console.log('Message', JSON.stringify(error));
      if (error.code === statusCodes.SIGN_IN_CANCELLED) {
        console.log('User Cancelled the Login Flow');
        Components.AppLoader.hide();
      } else if (error.code === statusCodes.IN_PROGRESS) {
        console.log('Signing In');
        Components.AppLoader.hide();
      } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        console.log('Play Services Not Available or Outdated');
        Components.AppLoader.hide();
      } else {
        console.log(error.message);
        Components.AppLoader.hide();
      }
    }
  };

  const facebookLogin = (
    onSocialLogin: (
      providerId: string,
      name: string,
      email: string,
      avatar: string,
      type: string,
    ) => void,
  ) => {
    Components.AppLoader.show();
    LoginManager.logInWithPermissions(['public_profile', 'email']).then(
      function (value) {
        if (value.isCancelled) {
          Components.AppLoader.hide();
        } else {
          try {
            AccessToken.getCurrentAccessToken().then((data: any) => {
              let accessToken = data.accessToken;
              const responseInfoCallback = (error: string, result: any) => {
                if (error) {
                  Components.AppLoader.hide();
                  setTimeout(() => {
                    AppAlertDialog.showErrorMessage(
                      t('APPNAME'),
                      error.toString(),
                    );
                  }, 500);
                } else {
                  if (result.id) {
                    Components.AppLoader.hide();
                    onSocialLogin(
                      result.id,
                      result.name,
                      result.email,
                      result.picture.data.url,
                      'facebook',
                    );
                  } else {
                    Components.AppLoader.hide();
                  }
                }
              };

              const infoRequest = new GraphRequest(
                '/me',
                {
                  accessToken: accessToken,
                  parameters: {
                    fields: {
                      string:
                        'email,name,first_name,middle_name,last_name,picture.height(480)',
                    },
                  },
                },
                responseInfoCallback,
              );

              new GraphRequestManager().addRequest(infoRequest).start();
            });
          } catch (error: any) {
            Components.AppLoader.hide();
            setTimeout(() => {
              AppAlertDialog.showErrorMessage(t('APPNAME'), error);
            }, 500);
          }
        }
      },
      function (error) {
        Components.AppLoader.hide();
        setTimeout(() => {
          AppAlertDialog.showErrorMessage(
            t('APPNAME'),
            'Login fail with error:' + error,
          );
        }, 500);
      },
    );
  };

  const checkMissingValues = (res: any, resName: any) => {
    const a = [];
    if (!resName || resName.trim().length < 1) {
      a.push('name');
    }
    if (!(res.data.sport && res.data.sport.length > 0)) {
      a.push('sport');
    }
    if (!res.data.activation_code || res.data.activation_code === '') {
      a.push('code');
    }
    if (!res.data.terms) {
      a.push('term');
    }
    return a;
  };

  return {appleLogin, googleSignIn, facebookLogin, checkMissingValues};
};

export default useSocialLogin;
