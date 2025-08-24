import {
  ActivityIndicator,
  ImageBackground,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import Config from '~/config';
import FastImage from 'react-native-fast-image';
import Utils from '~/utils';
import {useTranslation} from 'react-i18next';

export enum LoaderScreenType {
  ACCOUNT_CREATED = 'ACCOUNT_CREATED',
  SEARCH_PRODUCT = 'SEARCH_PRODUCT',
  SUBMIT_PRODUCT = 'SUBMIT_PRODUCT',
  EDIT_PROFILE = 'EDIT_PROFILE',
  FORGOT_PASSWORD = 'FORGOT_PASSWORD',
  CHANGE_PASSWORD = 'CHANGE_PASSWORD',
}

export default function LoaderScreen({
  navigation,
  route,
}: {
  navigation: any;
  route: any;
}) {
  //const
  const {t} = useTranslation();

  //state
  const [type, setType] = useState<LoaderScreenType>();
  const [text, setText] = useState<string>();
  const [text2, setText2] = useState<string>();

  const searchingTextStyle: any =
    route.params.type === LoaderScreenType.SEARCH_PRODUCT
      ? {
          fontWeight: '400',
          fontSize: Utils.normalize(24),
        }
      : {};

  //use effect
  useEffect(() => {
    if (route.params.type === LoaderScreenType.ACCOUNT_CREATED) {
      setTimeout(() => {
        navigation.pop();
        navigation.navigate(Config.Routes.EnableFaceId);
      }, 1000);
    } else if (route.params.type === LoaderScreenType.SEARCH_PRODUCT) {
      setTimeout(() => {
        navigation.navigate(Config.Routes.ScannedProduct);
      }, 2000);
    } else if (route.params.type === LoaderScreenType.SUBMIT_PRODUCT) {
      setTimeout(() => {
        navigation.navigate(Config.Routes.Home);
      }, 2000);
    } else if (route.params.type === LoaderScreenType.EDIT_PROFILE) {
      setTimeout(() => {
        navigation.pop();
      }, 1000);
    } else if (route.params.type === LoaderScreenType.FORGOT_PASSWORD) {
      setTimeout(() => {
        navigation.popToTop();
      }, 5000);
    } else if (route.params.type === LoaderScreenType.CHANGE_PASSWORD) {
      setTimeout(() => {
        navigation.pop();
      }, 1000);
    }
  }, [navigation, route.params.type]);

  useEffect(() => {
    setType(route.params.type);
    if (route.params.type === LoaderScreenType.ACCOUNT_CREATED) {
      setText(t('ACCOUNT_CREATED'));
    } else if (route.params.type === LoaderScreenType.SEARCH_PRODUCT) {
      setText(t('SEARCHING_PRODUCT'));
    } else if (route.params.type === LoaderScreenType.SUBMIT_PRODUCT) {
      setText(t('PRODUCT_DETAILS_SUBMITTED'));
      setText2(t('PRODUCT_DETAILS_SUBMITTED_TEXT'));
    } else if (route.params.type === LoaderScreenType.EDIT_PROFILE) {
      setText(t('PROFILE_UPDATED'));
    } else if (route.params.type === LoaderScreenType.FORGOT_PASSWORD) {
      setText(t('RESET_PASSWORD_LINK_SEND'));
      setText2(t('RESET_PASSWORD_LINK_SEND_TEXT'));
    } else if (route.params.type === LoaderScreenType.CHANGE_PASSWORD) {
      setText(t('PASSWORD_CHANGED_SUCCESS'));
    }
  }, [route.params.type, t]);

  return (
    <View style={styles.container}>
      <ImageBackground
        source={Config.Images.images.bg_color}
        style={styles.imageBg}>
        <View style={styles.centerContainer}>
          {type === LoaderScreenType.SEARCH_PRODUCT ? (
            <ActivityIndicator size={'large'} />
          ) : (
            <FastImage
              style={styles.centerImage}
              source={Config.Images.icons.ic_ok_white}
              resizeMode={FastImage.resizeMode.contain}
            />
          )}
          <Text style={{...styles.centerText, ...searchingTextStyle}}>
            {text}
          </Text>
          {text2 && <Text style={styles.text2}>{text2}</Text>}
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {},
  imageBg: {
    height: '100%',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerImage: {
    height: Utils.normalize(70),
    width: Utils.normalize(70),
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
});
