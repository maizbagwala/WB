import {SafeAreaView, Text, View} from 'react-native';
import React from 'react';
import {styles} from '~/screens/Auth/ForgotPassword/styles.ts';
import {Components} from '~/components';
import FastImage from 'react-native-fast-image';
import Config from '~/config';
import {useTranslation} from 'react-i18next';

export default function LinkSend({navigation}: {navigation: any}) {
  const {t} = useTranslation();

  const extraStyle: any = {
    marginTop: 0,
    justifyContent: 'center',
  };
  return (
    <SafeAreaView style={styles.container}>
      <Components.WBHeader onBackPress={navigation.pop} />
      <View
        style={{
          ...styles.body,
          ...extraStyle,
        }}>
        <FastImage
          style={styles.centerImage}
          source={Config.Images.icons.ic_ok_red}
          resizeMode={FastImage.resizeMode.contain}
        />
        <Text style={styles.text1}>{t('RESET_PASSWORD_LINK_SEND')}</Text>
        <Text style={styles.text2}>{t('RESET_PASSWORD_LINK_SEND_TEXT')}</Text>
        <Components.WBButton label={t('OK')} onPress={navigation.pop} />
      </View>
    </SafeAreaView>
  );
}
