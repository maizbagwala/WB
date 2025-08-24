import {Dimensions, Platform, StatusBar, View} from 'react-native';
import React from 'react';
import FastImage from 'react-native-fast-image';
import Config from '~/config';
import {commonStyles} from '~/screens/common/styles.ts';
import Utils from '~/utils';

export default function WbStatusBar() {
  const {height} = Dimensions.get('window');

  console.log('is IPad', Utils.isIPad());
  return (
    <View>
      {Platform.OS === 'ios' && !Utils.isIPad() && (
        <FastImage
          source={Config.Images.images.bg_color}
          style={{...commonStyles.statusBar, height: height * 0.0696}}
        />
      )}
      {Platform.OS === 'android' && (
        <StatusBar
          backgroundColor={Config.AppStyles.color.COLOR_PRIMARY}
          barStyle={'light-content'}
        />
      )}
    </View>
  );
}
