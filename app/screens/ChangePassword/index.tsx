import {SafeAreaView, StyleSheet, Text, View} from 'react-native';
import React, {useRef, useState} from 'react';
import {Components} from '~/components';
import Config from '~/config';
import {useTranslation} from 'react-i18next';
import Utils from '~/utils';
import SimpleReactValidator from 'simple-react-validator';
import Toast from 'react-native-toast-message';
import {useClient} from '~/services/client.ts';
import {IAPIBase} from '~/models/apiBase.ts';
import {LoaderScreenType} from '~/screens/common/LoaderScreen.tsx';

export default function ChangePassword({navigation}: {navigation: any}) {
  //state
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [newPassword2, setNewPassword2] = useState('');

  //const
  const {t} = useTranslation();
  const validator = useRef<SimpleReactValidator>(new SimpleReactValidator());

  const {put} = useClient();

  const onChangePassword = async () => {
    validator.current.message(
      t('OLD_PASSWORD'),
      oldPassword.trim(),
      'required',
    );
    validator.current.message(
      t('SET_NEW_PASSWORD'),
      newPassword.trim(),
      'required',
    );
    validator.current.message(
      t('CONFIRM_NEW_PASSWORD'),
      newPassword2.trim(),
      'required',
    );

    if (!Utils.isAllFieldValid(validator.current)) {
      return;
    }
    if (newPassword !== newPassword2) {
      Toast.show({
        type: 'error',
        text1: t('PASSWORD_AND_CONFIRM_NOT_SAME_ERROR'),
        visibilityTime: 2000,
      });
      return;
    }

    if (newPassword === oldPassword) {
      Toast.show({
        type: 'error',
        text1: t('NEW_AND_OLD_PASSWORD_SHOULD_NOT_SAME_ERROR'),
        visibilityTime: 2000,
      });
      return;
    }

    if (!Utils.isPasswordStrong(newPassword)) {
      return;
    }

    const data = {
      old_password: oldPassword,
      new_password: newPassword,
    };

    const res = await put<IAPIBase>(Config.ApiConfig.CHANGE_PASSWORD, data);
    if (res?.success) {
      navigation.pop();
      navigation.navigate(Config.Routes.LoaderScreen, {
        type: LoaderScreenType.CHANGE_PASSWORD,
      });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Components.WBHeader onBackPress={navigation.pop} />
      <View style={styles.body}>
        <Text style={styles.title}>{t('CHANGE_PASSWORD')}</Text>
        <Components.WBInput
          containerStyle={styles.input}
          onchange={(text: string) => setOldPassword(text)}
          isPassword={true}
          placeholder={t('PASSWORD_PLACEHOLDER')}
          label={t('OLD_PASSWORD')}
        />
        <Components.WBInput
          containerStyle={styles.input}
          onchange={(text: string) => setNewPassword(text)}
          isPassword={true}
          placeholder={t('PASSWORD_PLACEHOLDER')}
          label={t('SET_NEW_PASSWORD')}
        />
        <Components.WBInput
          containerStyle={styles.input}
          onchange={(text: string) => setNewPassword2(text)}
          isPassword={true}
          placeholder={t('PASSWORD_PLACEHOLDER')}
          label={t('CONFIRM_NEW_PASSWORD')}
        />
        <Components.WBButton
          containerStyle={styles.button}
          label={t('SUBMIT')}
          onPress={onChangePassword}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: Config.AppStyles.color.COLOR_WHITE},
  body: {
    flex: 1,
    paddingHorizontal: Utils.normalize(16),
    paddingTop: Utils.normalize(40),
  },
  title: {
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontWeight: '600',
    fontSize: Utils.normalize(24),
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
  },
  button: {
    marginTop: Utils.normalize(24),
  },
  input: {
    marginTop: Utils.normalize(20),
  },
});
