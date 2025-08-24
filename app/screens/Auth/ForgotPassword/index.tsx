import {
  ImageBackground,
  Keyboard,
  SafeAreaView,
  Text,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import React, {useRef, useState} from 'react';
import {styles} from '~/screens/Auth/ForgotPassword/styles.ts';
import Config from '~/config';
import FastImage from 'react-native-fast-image';
import {useTranslation} from 'react-i18next';
import {Components} from '~/components';
import SimpleReactValidator from 'simple-react-validator';
import Utils from '~/utils';
import {IAPIBase} from '~/models/apiBase.ts';
import {LoaderScreenType} from '~/screens/common/LoaderScreen.tsx';
import {commonStyles} from '~/screens/common/styles.ts';
import {useClient} from '~/services/client.ts';

export default function ForgotPassword({navigation}: {navigation: any}) {
  //state
  const [email, setEmail] = useState('');

  //const
  const {t} = useTranslation();
  const validator = useRef<SimpleReactValidator>(new SimpleReactValidator());

  //hook
  const {post} = useClient();

  const onSubmit = async () => {
    validator.current.message(t('EMAIL'), email.trim(), 'required|email');

    if (!Utils.isAllFieldValid(validator.current)) {
      return;
    }

    const data = {
      email: email,
    };

    const res = await post<IAPIBase>(Config.ApiConfig.FORGOT_PASSWORD, data);
    if (res?.success) {
      navigation.navigate(Config.Routes.LoaderScreen, {
        type: LoaderScreenType.FORGOT_PASSWORD,
      });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <TouchableWithoutFeedback accessible={false} onPress={Keyboard.dismiss}>
        <View style={[styles.container, commonStyles.hideIPadBar]}>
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
              <Text style={styles.headerText}>{t('FORGOT_PASSWORD_TEXT')}</Text>
            </ImageBackground>
          </View>
          <View style={styles.body}>
            <Components.WBInput
              onchange={(text: string) => setEmail(text)}
              label={t('YOUR_EMAIL')}
              placeholder={t('EMAIL_PLACEHOLDER')}
            />
            <Components.WBButton
              containerStyle={styles.button}
              label={t('SUBMIT')}
              onPress={onSubmit}
            />
            <View style={styles.flex1} />
            <Components.WBButton
              hideBG={true}
              containerStyle={styles.loginButton}
              labelStyle={styles.loginButtonText}
              label={t('BACK_TO_LOGIN')}
              onPress={() => {
                navigation.pop();
              }}
            />
          </View>
        </View>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
}
