import {Dimensions, Platform, PixelRatio} from 'react-native';
import isTablet from '~/utils/isTablet';

export var {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} =
  Dimensions.get('window');

const normalize = (size: number, based: 'width' | 'height' = 'height') => {
  let isTab = isTablet();

  // console.log(SCREEN_WIDTH+" x "+SCREEN_HEIGHT);

  if (isTab) {
    const wScale: number = SCREEN_WIDTH / 768;
    const hScale: number = SCREEN_HEIGHT / 1024;

    const newSize = based === 'height' ? size * hScale : size * wScale;

    if (Platform.OS === 'ios') {
      return Math.round(PixelRatio.roundToNearestPixel(newSize));
    } else {
      return Math.round(PixelRatio.roundToNearestPixel(newSize));
    }
  } else {
    const wScale: number = SCREEN_WIDTH / 428;
    const hScale: number = SCREEN_HEIGHT / 926;

    const newSize = based === 'height' ? size * hScale : size * wScale;

    if (Platform.OS === 'ios') {
      return Math.round(PixelRatio.roundToNearestPixel(newSize));
    } else {
      return Math.round(PixelRatio.roundToNearestPixel(newSize));
    }
  }
};

export default normalize;
