import {Platform, SafeAreaView, Text, TextInput, View} from 'react-native';
import React, {useEffect, useRef} from 'react';
import {useTranslation} from 'react-i18next';
import {Components} from '~/components';
import {styles} from '~/screens/Auth/SignUp/styles.ts';
import Config from '~/config';
import Utils from '~/utils';
import SimpleReactValidator from 'simple-react-validator';
import {useClient} from '~/services/client.ts';
import {transformLogin} from '~/models/mapper/login.ts';
import Hooks from '~/hooks';
import {LoaderScreenType} from '~/screens/common/LoaderScreen.tsx';
import Toast from 'react-native-toast-message';
import {IAPIBase} from '~/models/apiBase.ts';
import {useDispatch} from 'react-redux';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {IDropdownRef} from 'react-native-element-dropdown';

interface props {
  navigation: any;
  route: any;
}

export const SignUp = ({navigation, route}: props) => {
  //state
  const [termsChecked, setTermsChecked] = React.useState(false);
  const [emailMarketingChecked, setEmailMarketingChecked] =
    React.useState(false);
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [sport, setSport] = React.useState('');
  const [sportId, setSportId] = React.useState('');
  const [userType, setUserType] = React.useState('');
  const [country, setCountry] = React.useState('UK');
  const [activationCode, setActivationCode] = React.useState('');
  const [disabledSignUp, setDisabledSignUp] = React.useState(false);

  // social login
  const [socialLogin, setSocialLogin] = React.useState(false);
  const [showName, setShowName] = React.useState(false);
  const [showTerm, setShowTerm] = React.useState(false);
  const [showSport, setShowSport] = React.useState(false);
  const [showCode, setShowCode] = React.useState(false);
  const [showUserType, _] = React.useState(true);
  const [userTypeList, setUserTypeList] = React.useState<any>([]);

  // custom hooks
  const {saveProfile, getProfile} = Hooks.useProfile();
  const {appleLogin, googleSignIn, facebookLogin, checkMissingValues} =
    Hooks.useSocialLogin();
  const {post, put, get} = useClient();

  //const
  const {t} = useTranslation();
  const validator = useRef<SimpleReactValidator>(new SimpleReactValidator());
  const userTypeRef = useRef<IDropdownRef>(null);
  const countryRef = useRef<IDropdownRef>(null);
  const socialValidator = useRef<SimpleReactValidator>(
    new SimpleReactValidator(),
  );
  const dispatch = useDispatch();

  const activationCodeRef = useRef<TextInput>();
  //use effects

  useEffect(() => {
    if (route.params?.type && route.params.type === 'login') {
      setSocialLogin(true);
      showHideField(route.params.missingValues);
      console.log('param name', route.params.resName);
      console.log('param email', route.params.resEmail);
      setName(route.params.resName);
      setEmail(route.params.resEmail);
    }
  }, [route.params?.type]);

  const validateField = () => {
    if (!socialLogin) {
      validator.current.message(t('NAME'), name.trim(), 'required');
      validator.current.message(t('EMAIL'), email.trim(), 'required|email');
      validator.current.message(t('PASSWORD'), password.trim(), 'required');
      validator.current.message(t('SPORT'), sport.trim(), 'required');
      validator.current.message(
        t('YOUR_USER_TYPE'),
        userType.trim(),
        'required',
      );
      validator.current.message(t('COUNTRY'), country.trim(), 'required');
      validator.current.message(
        t('ACTIVATION_CODE'),
        activationCode.trim(),
        'required',
      );
      if (!termsChecked) {
        return false;
      }
    }

    return validator.current.allValid();
  };

  useEffect(() => {
    if (socialLogin) {
      setDisabledSignUp(false);
    } else {
      setDisabledSignUp(!validateField());
    }
  }, [
    name,
    email,
    password,
    sport,
    country,
    userType,
    activationCode,
    termsChecked,
  ]);

  const onSignUpClick = async () => {
    if (!socialLogin) {
      validateField();
    }

    if (!Utils.isAllFieldValid(validator.current)) {
      return;
    }
    if (!Utils.isPasswordStrong(password)) {
      return;
    }
    if (!termsChecked) {
      Toast.show({
        type: 'error',
        text1: 'Please accept a terms!',
        visibilityTime: 2000,
      });
      return;
    }

    const data = {
      name: name,
      email: email,
      password: password,
      sport: sport,
      sport_id: sportId,
      user_type: userType,
      location: {
        country: 'United Kingdom',
      },
      activation_code: activationCode,
      terms: termsChecked ? 1 : 0,
      email_marketing: emailMarketingChecked ? 1 : 0,
    };

    const res = await post<IAPIBase>(Config.ApiConfig.REGISTER, data);
    console.log(res);
    if (res?.success) {
      const loginResponse = transformLogin(res.data);
      saveProfile(loginResponse);
      navigation.navigate(Config.Routes.LoaderScreen, {
        type: LoaderScreenType.ACCOUNT_CREATED,
      });
    }
  };

  //apple sign up
  const onAppleLogin = async () => {
    await appleLogin((providerId, name1, userEmail, avatar, _) => {
      onSocialLogin(providerId, name1, userEmail, avatar, 'apple');
    });
  };

  //facebook login
  const onFacebookLogin = () => {
    facebookLogin((providerId, name1, userEmail, avatar, _) => {
      onSocialLogin(providerId, name1, userEmail, avatar, 'facebook').then();
    });
  };

  //google signIn
  const onGoogleSignIn = async () => {
    await googleSignIn((providerId, name1, userEmail, avatar, _) => {
      onSocialLogin(providerId, name1, userEmail, avatar, 'google');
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
            setName(resName);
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
          showHideField(missingValues);
          setSocialLogin(true);
        }
      }
    }
  };
  useEffect(() => {
    const getUserType = async () => {
      const res = await get<IAPIBase>(Config.ApiConfig.USER_TYPE);
      if (res?.success) {
        const list = res.data.data as Array<string>;
        console.log(res?.data.data);
        const tempList = [];
        for (const listKey of list) {
          console.log(listKey);
          tempList.push({name: listKey});
        }
        setUserTypeList(tempList);
      }
    };
    getUserType();
  }, []);
  const showHideField = (fields: any) => {
    if (fields.includes('name')) {
      console.log('name');
      setShowName(true);
    }
    if (fields.includes('sport')) {
      console.log('sport');
      setShowSport(true);
    }
    if (fields.includes('code')) {
      console.log('code');
      setShowCode(true);
    }
    if (fields.includes('term')) {
      console.log('term');
      setShowTerm(true);
    }
  };

  const updateProfile = async () => {
    console.log('updateProfile');
    let newName = name;
    if (showName) {
      newName = name;
      socialValidator.current.message(t('NAME'), newName.trim(), 'required');
    }
    // validator.current.message(t('COUNTRY'), country.trim(), 'required');
    if (showSport) {
      console.log(sport);
      socialValidator.current.message(t('SPORT'), sport.trim(), 'required');
    }
    socialValidator.current.message(
      t('YOUR_USER_TYPE'),
      userType.trim(),
      'required',
    );
    if (showCode) {
      socialValidator.current.message(
        t('ACTIVATION_CODE'),
        activationCode.trim(),
        'required',
      );
    }
    console.log(socialValidator.current.errorMessages);

    if (!Utils.isAllFieldValid(socialValidator.current)) {
      return;
    }
    if (showTerm && !termsChecked) {
      Toast.show({
        type: 'error',
        text1: 'Please accept a terms!',
        visibilityTime: 2000,
      });
      return;
    }

    const data = {
      name: newName,
      sport: sport,
      sport_id: sportId,
      email: email,
      location: {
        country: 'United Kingdom',
      },
      email_marketing: emailMarketingChecked ? 1 : 0,
      activation_code: activationCode,
      terms: termsChecked ? 1 : 0,
      user_type: userType,
    };

    const res = await put<IAPIBase>(Config.ApiConfig.PROFILE, data);
    if (res) {
      console.log(res);
      dispatch({type: Config.ActionType.LOGIN_STATUS, payload: true});
      dispatch({
        type: Config.ActionType.SOCIAL_LOGIN_STATUS_UPDATE,
        payload: true,
      });
      navigation.navigate(Config.Routes.LoaderScreen, {
        type: LoaderScreenType.ACCOUNT_CREATED,
      });
      await getProfile();
    }
  };

  const onBack = () => {
    if (navigation.canGoBack()) {
      navigation.pop();
    } else {
      navigation.navigate(Config.Routes.Login);
    }
  };

  const alignCenter: any = {
    alignSelf: 'center',
  };
  return (
    <SafeAreaView style={styles.container}>
      <Components.WBHeader
        title={socialLogin ? t('MISSING_DETAILS') : t('CREATE_ACCOUNT')}
        onBackPress={() => {
          onBack();
        }}
      />
      <KeyboardAwareScrollView style={styles.container}>
        <View style={styles.body}>
          <Text style={styles.text}>
            {socialLogin ? `${t('MISSING_DETAILS')}...` : t('START_BY_TELLING')}
          </Text>
          {(!socialLogin || (socialLogin && showName)) && (
            <Components.WBInput
              onchange={(text: string) => setName(text)}
              placeholder={t('YOUR_NAME_PLACEHOLDER')}
              label={t('YOUR_NAME')}
              containerStyle={styles.inputMargin}
            />
          )}
          {!socialLogin && (
            <>
              <Components.WBInput
                onchange={(text: string) => setEmail(text)}
                placeholder={t('EMAIL_PLACEHOLDER')}
                label={t('YOUR_EMAIL')}
                containerStyle={styles.inputMargin}
              />
              <Components.WBInput
                onchange={(text: string) => setPassword(text)}
                isPassword={true}
                placeholder={t('PASSWORD_PLACEHOLDER')}
                label={t('SET_PASSWORD')}
                containerStyle={styles.inputMargin}
              />
            </>
          )}
          {(!socialLogin || (socialLogin && showSport)) && (
            <Components.WBInput
              value={sport}
              onchange={(text: string) => setSport(text)}
              rightIcon={Config.Images.icons.ic_dropdown_right}
              placeholder={t('YOUR_SPORT_PLACEHOLDER')}
              label={t('YOUR_SPORT')}
              isDisabled={true}
              onPress={() => {
                navigation.navigate(Config.Routes.SelectSport, {
                  value: sport,
                  callback: (text: any, id: any) => {
                    console.log('clicked', text, id);
                    setSport(text);
                    setSportId(id);
                  },
                });
              }}
              containerStyle={styles.inputMargin}
            />
          )}
          {(!socialLogin || (socialLogin && showUserType)) && (
            <Components.WBInput
              inputRef={userTypeRef}
              value={userType}
              onchange={(text: string) => setUserType(text)}
              rightIcon={Config.Images.icons.ic_dropdown}
              placeholder={t('SELECT_USER_TYPE')}
              label={t('YOUR_USER_TYPE')}
              isDropDown={true}
              dropdownData={userTypeList}
              onDropdownChange={(text: any) => setUserType(text.name)}
              containerStyle={styles.inputMargin}
              searchPlaceholder={t('SEARCH_USER_TYPE')}
            />
          )}
          {!socialLogin && (
            <Components.WBInput
              inputRef={countryRef}
              value={country}
              onchange={(text: string) => setCountry(text)}
              rightIcon={Config.Images.icons.ic_dropdown}
              placeholder={t('YOUR_COUNTRY_PLACEHOLDER')}
              label={t('YOUR_COUNTRY')}
              containerStyle={styles.inputMargin}
              isDropDown={true}
              dropdownData={[{name: 'UK'}]}
              onDropdownChange={(text: any) => setCountry(text.name)}
            />
          )}
          {(!socialLogin || (socialLogin && showCode)) && (
            <Components.WBInput
              inputRef={activationCodeRef}
              onchange={(text: string) => setActivationCode(text)}
              placeholder={t('ACTIVATION_CODE_PLACEHOLDER')}
              label={t('ACTIVATION_CODE')}
              containerStyle={styles.inputMargin}
              autoCapitalize={true}
            />
          )}
          <Components.WBCheckbox
            style={{...styles.checkbox, marginTop: Utils.normalize(20)}}
            onToggle={(v: boolean) => {
              console.log(v);
              setTermsChecked(v);
            }}
            value={termsChecked}>
            <View style={styles.termsContainer}>
              <Text style={{...styles.checkboxText}}>
                {t('AGREE_TERM_1')}
                <Text
                  onPress={() => {
                    navigation.navigate(Config.Routes.TermsOfUse, {
                      callback: () => {
                        setTermsChecked(true);
                      },
                    });
                  }}
                  style={{
                    ...styles.checkboxText,
                    ...styles.termsText,
                  }}>
                  {' ' + t('AGREE_TERM_2')}
                </Text>
              </Text>
            </View>
          </Components.WBCheckbox>

          <Components.WBCheckbox
            style={styles.checkbox}
            onToggle={(v: boolean) => {
              setEmailMarketingChecked(v);
            }}
            value={emailMarketingChecked}>
            <Text style={styles.checkboxText}>
              {t('AGREE_EMAIL_MARKETING')}
            </Text>
          </Components.WBCheckbox>
          <Components.WBButton
            disabled={disabledSignUp}
            hideBG={disabledSignUp}
            containerStyle={{...styles.button, ...styles.buttonDisabled}}
            label={t('CONTINUE')}
            onPress={socialLogin ? updateProfile : onSignUpClick}
          />
          {!socialLogin && (
            <>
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
            </>
          )}
          {!socialLogin && Platform.OS === 'ios' && (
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
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};
