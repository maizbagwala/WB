import {
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  Text,
  View,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import {styles} from '~/screens/Auth/Login/styles.ts';
import Config from '~/config';
import {useTranslation} from 'react-i18next';
import FastImage from 'react-native-fast-image';
import {Components} from '~/components';
import SimpleReactValidator from 'simple-react-validator';
import Utils from '~/utils';
import {useClient} from '~/services/client.ts';
import {transformLogin} from '~/models/mapper/login.ts';
import Hooks from '~/hooks';
import {IAPIBase} from '~/models/apiBase.ts';
import {useDispatch} from 'react-redux';
import {commonStyles} from '~/screens/common/styles.ts';

interface props {
  navigation: any;
  route: any;
}

export const Login = ({navigation}: props) => {
  //state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // custom hooks
  const {getProfile, saveProfile} = Hooks.useProfile();
  const {appleLogin, googleSignIn, facebookLogin} = Hooks.useSocialLogin();
  const {post} = useClient();

  //variable
  const {t} = useTranslation();
  const validator = useRef<SimpleReactValidator>(new SimpleReactValidator());
  const dispatch = useDispatch();

  //use effect
  useEffect(() => {
    setEmail(__DEV__ ? 'maaiz.b+emma@3rddigital.com' : '');
    setPassword(__DEV__ ? 'Emma@1234' : '');
  }, []);

  const onLoginClick = async () => {
    validator.current.message(t('EMAIL'), email.trim(), 'required|email');
    validator.current.message(t('PASSWORD'), password.trim(), 'required');

    if (!Utils.isAllFieldValid(validator.current)) {
      return;
    }

    if (!Utils.isPasswordStrong(password)) {
      return;
    }

    const data = {
      email: email,
      password: password,
    };

    const res = await post<IAPIBase>(Config.ApiConfig.LOGIN, data);
    if (res?.success) {
      const response = res.data;
      const loginResponse = transformLogin(response);
      saveProfile(loginResponse);
      navigation.navigate(Config.Routes.Home);
    }
  };

  //apple sign up
  const onAppleLogin = async () => {
    await appleLogin((providerId, name, userEmail, avatar, _) => {
      onSocialLogin(providerId, name, userEmail, avatar, 'apple');
    });
  };

  //facebook login
  const onFacebookLogin = () => {
    facebookLogin((providerId, name, userEmail, avatar, _) => {
      onSocialLogin(providerId, name, userEmail, avatar, 'facebook').then();
    });
  };

  //google signIn

  const onGoogleSignIn = async () => {
    await googleSignIn((providerId, name, userEmail, avatar, _) => {
      onSocialLogin(providerId, name, userEmail, avatar, 'google');
    });
  };

  const onSocialLogin = async (
    providerId: string,
    username: string,
    userEmail: string,
    image: string,
    type: 'apple' | 'google' | 'facebook',
  ) => {
    const data: any = {
      social_id: providerId,
      login_type: type,
      social_email: userEmail,
    };
    if (username && username.trim().length > 0) {
      data.first_name = username.split(' ')[0];
      data.last_name = username.split(' ')[1];
    }
    if (image && image.trim().length > 0) {
      data.image = image;
    }

    const res = await post<IAPIBase>(Config.ApiConfig.SOCIAL_LOGIN, data);
    if (res) {
      if (res.status_code === 200 || res.status_code === 201) {
        dispatch({type: Config.ActionType.TOKEN, payload: res.data.token});

        let resName;
        let resEmail;

        if (res.data.name) {
          resName = await Config.EncryptionDecryption.decryptByText(
            res.data.name,
          );
          console.log('name', resName);
          if (
            resName !== null &&
            resName !== undefined &&
            resName.trim() !== ''
          ) {
            console.log(resName);
          }
        }
        resEmail = await Config.EncryptionDecryption.decryptByText(
          res.data.email,
        );
        setEmail(resEmail);
        const missingValues = checkMissingValues(res, resName);

        console.log('missing', missingValues);
        if (missingValues.length < 1) {
          dispatch({type: Config.ActionType.LOGIN_STATUS, payload: true});
          dispatch({
            type: Config.ActionType.SOCIAL_LOGIN_STATUS_UPDATE,
            payload: true,
          });
          navigation.navigate(Config.Routes.Home);
          await getProfile();
        } else {
          navigation.navigate(Config.Routes.Signup, {
            type: 'login',
            missingValues: missingValues,
            resName: resName ?? '',
            resEmail: resEmail,
          });
        }
      }
    }
  };

  const checkMissingValues = (res: any, resName: any) => {
    const a = [];
    console.log(resName);
    console.log(resName.trim().length);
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
  const alignCenter: any = {
    alignSelf: 'center',
  };
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}>
      <SafeAreaView style={styles.container}>
        <ScrollView style={[styles.container, commonStyles.hideIPadBar]}>
          <View style={styles.header}>
            <ImageBackground
              source={Config.Images.images.bg_color}
              style={styles.bgImage}>
              <FastImage
                style={styles.logo}
                resizeMode={FastImage.resizeMode.contain}
                source={Config.Images.images.small_logo}
              />
              <Text style={styles.appName}>{t('APP_NAME')}</Text>
              <Text style={styles.loginText}>{t('LOGIN_TEXT')}</Text>
            </ImageBackground>
          </View>
          <View style={styles.body}>
            <Components.WBInput
              value={email}
              onchange={(text: string) => setEmail(text)}
              placeholder={t('EMAIL_PLACEHOLDER')}
              label={t('EMAIL_ADDRESS')}
              containerStyle={styles.input}
            />
            <Components.WBInput
              value={password}
              onchange={(text: string) => setPassword(text)}
              isPassword={true}
              placeholder={t('PASSWORD_PLACEHOLDER')}
              label={t('PASSWORD')}
            />
            <Components.WBButton
              onPress={onLoginClick}
              label={t('LOGIN')}
              containerStyle={styles.loginButton}
            />
            <Components.WBClickableText
              text={t('FORGOT_PASSWORD')}
              onPress={() => {
                navigation.navigate(Config.Routes.ForgotPassword);
              }}
              style={styles.forgotPassword}
            />
            <Components.WBButton
              onPress={() => {
                navigation.navigate(Config.Routes.Signup);
              }}
              label={t('CREATE_ACCOUNT')}
              hideBG={true}
              containerStyle={styles.registerButton}
              labelStyle={styles.registerButtonText}
            />

            <Text
              style={{
                ...styles.text,
                ...styles.button,
                ...alignCenter,
              }}>
              {t('OR')}
            </Text>
            <Components.WBButton
              isSocialButton={true}
              socialType={'facebook'}
              hideBG={true}
              containerStyle={styles.facebookButton}
              onPress={() => {
                onFacebookLogin();
              }}
              label={t('SIGNUP_WITH_FACEBOOK')}
            />
            <Components.WBButton
              isSocialButton={true}
              socialType={'google'}
              hideBG={true}
              containerStyle={{...styles.googleButton, ...styles.card}}
              labelStyle={styles.googleButtonText}
              onPress={() => {
                onGoogleSignIn().then();
              }}
              label={t('SIGNUP_WITH_GOOGLE')}
            />

            {Platform.OS === 'ios' && (
              <Components.WBButton
                isSocialButton={true}
                socialType={'apple'}
                hideBG={true}
                containerStyle={{...styles.googleButton, ...styles.card}}
                labelStyle={styles.googleButtonText}
                onPress={() => {
                  onAppleLogin().then();
                }}
                label={t('SIGNUP_WITH_APPLE')}
              />
            )}
            <View style={{height: Utils.normalize(20)}} />
          </View>
        </ScrollView>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
};
