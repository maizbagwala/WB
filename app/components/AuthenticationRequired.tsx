import {
  BackHandler,
  ImageBackground,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, {useEffect} from 'react';
import Config from '~/config';
import FastImage from 'react-native-fast-image';
import {useTranslation} from 'react-i18next';
import Utils from '~/utils';
import {Components} from '~/components/index.ts';
import {useBiometricLock} from '~/hooks/biometricLock.ts';
import useAuth from '~/hooks/auth.ts';

export default function AuthenticationRequired({
  navigation,
}: {
  navigation: any;
}) {
  const {t} = useTranslation();
  const {authenticateLogin} = useBiometricLock();
  const {logout} = useAuth();

  const handleBackButtonClick = () => true;

  useEffect(() => {
    BackHandler.addEventListener('hardwareBackPress', handleBackButtonClick);
    return () => {
      BackHandler.removeEventListener(
        'hardwareBackPress',
        handleBackButtonClick,
      );
    };
  }, []);

  return (
    <View style={styles.container}>
      <ImageBackground
        source={Config.Images.images.bg_color}
        style={styles.imageBg}>
        <View style={styles.centerContainer}>
          <FastImage
            style={styles.centerImage}
            source={Config.Images.icons.ic_face_id_lock}
            resizeMode={FastImage.resizeMode.contain}
          />
          <Text style={styles.centerText}>{t('AUTH_REQUIRED')}</Text>
          <Text style={styles.text2}>{t('AUTH_REQUIRED_TEXT')}</Text>
        </View>
        <Components.WBButton
          labelStyle={styles.unlockButtonText}
          containerStyle={styles.unlockButton}
          hideBG={true}
          label={t('UNLOCK')}
          onPress={async () => {
            await authenticateLogin(() => {
              navigation.pop();
            });
          }}
        />
        <Components.WBButton
          containerStyle={styles.closeButton}
          label={t('LOGIN')}
          onPress={() => {
            logout();
          }}
        />
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {},
  imageBg: {
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    width: '100%',
  },
  centerImage: {
    height: Utils.normalize(134),
    width: Utils.normalize(134),
  },
  centerText: {
    marginTop: Utils.normalize(20),
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontSize: Utils.normalize(24),
    color: Config.AppStyles.color.COLOR_WHITE,
    fontWeight: '600',
  },
  centerContainer: {
    alignItems: 'center',
  },
  text2: {
    alignSelf: 'center',
    marginBottom: Utils.normalize(40),
    textAlign: 'center',
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontSize: Utils.normalize(16),
    color: Config.AppStyles.color.COLOR_WHITE,
    fontWeight: '400',
    marginHorizontal: Utils.normalize(30),
    marginTop: Utils.normalize(20),
  },
  unlockButtonText: {
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontSize: Utils.normalize(17),
    color: Config.AppStyles.color.COLOR_PRIMARY,
    fontWeight: '600',
  },
  unlockButton: {
    marginTop: Utils.normalize(140),
    backgroundColor: Config.AppStyles.color.COLOR_WHITE,
    width: '90%',
    borderRadius: Utils.normalize(8),
  },
  closeButton: {
    marginTop: Utils.normalize(24),
    borderWidth: 1,
    borderColor: Config.AppStyles.color.COLOR_WHITE,
    borderRadius: Utils.normalize(8),
    width: '90%',
  },
});
