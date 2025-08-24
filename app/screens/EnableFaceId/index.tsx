import {Platform, SafeAreaView, Text, View} from 'react-native';
import React from 'react';
import {styles} from '~/screens/EnableFaceId/styles.ts';
import {Components} from '~/components';
import FastImage from 'react-native-fast-image';
import {useTranslation} from 'react-i18next';
import Config from '~/config';
import Hooks from '~/hooks';
import AppAlertDialog from '~/components/AppAlertDialog';

export default function EnableFaceId({navigation}: {navigation: any}) {
  const {t} = useTranslation();
  const {authenticateLogin, checkDeviceBiometricStatus} =
    Hooks.useBiometricLock();

  const enableBiometric = async () => {
    checkDeviceBiometricStatus()
      .then(async r => {
        console.log(r);
        await authenticateLogin(() => {
          navigation.pop();
        });
        navigation.pop();
      })
      .catch(e => {
        console.log('home biometric issue', e);
        AppAlertDialog.showMessage(
          t('ALERT'),
          e.message + '\n\n Enable from device settings',
          Config.Images.icons.ic_warning,
          t('OK'),
          () => {},
          null,
          null,
          true,
          true,
        );
      });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.container}>
        <Components.WBHeader hideBack={true} />
        <View style={styles.body}>
          <FastImage
            style={styles.icon}
            source={Config.Images.icons.ic_face_id}
            resizeMode={FastImage.resizeMode.contain}
          />
          <Text style={styles.text1}>
            {Platform.OS === 'ios'
              ? t('ENABLE_FACE_ID')
              : t('ENABLE_FINGER_ID')}
          </Text>
          <Text style={styles.text2}>
            {Platform.OS === 'ios'
              ? t('ENABLE_FACE_ID_TEXT1')
              : t('ENABLE_FINGER_ID_TEXT1')}
          </Text>
          <Text style={styles.text3}>
            {Platform.OS === 'ios'
              ? t('ENABLE_FACE_ID_TEXT2')
              : t('ENABLE_FINGER_ID_TEXT2')}
          </Text>
          <Components.WBButton
            containerStyle={styles.enableButton}
            label={t('ENABLE')}
            onPress={enableBiometric}
          />
          <Components.WBButton
            hideBG={true}
            containerStyle={styles.button2}
            labelStyle={styles.button2Text}
            label={t('NOT_NOW')}
            onPress={() => {
              navigation.pop();
            }}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
