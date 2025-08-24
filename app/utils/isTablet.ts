import {Dimensions} from 'react-native';

import DeviceInfo from 'react-native-device-info';

const isTablet = () => {
  let windowRatio =
    Dimensions.get('window').width / Dimensions.get('window').height;
  return windowRatio >= 0.6 && DeviceInfo.isTablet();
};

export default isTablet;
