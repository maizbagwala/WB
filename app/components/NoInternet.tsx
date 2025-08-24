import {ImageBackground, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import Config from '~/config';
import FastImage from 'react-native-fast-image';
import {useTranslation} from 'react-i18next';
import Utils from '~/utils';

export default function NoInternet() {
  const {t} = useTranslation();

  return (
    <View style={styles.container}>
      <ImageBackground
        source={Config.Images.images.bg_color}
        style={styles.imageBg}>
        <View style={styles.centerContainer}>
          <FastImage
            style={styles.centerImage}
            source={Config.Images.icons.ic_no_internet}
            resizeMode={FastImage.resizeMode.contain}
          />
          <Text style={styles.centerText}>{t('NO_INTERNET')}</Text>
          <Text style={styles.text2}>{t('NO_INTERNET_TEXT')}</Text>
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
});
