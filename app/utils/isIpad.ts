import {Platform, PlatformIOSStatic} from 'react-native';

const isIPad = () => {
  return (
    (Platform as PlatformIOSStatic).constants.systemName === 'iPadOS' ||
    (Platform as PlatformIOSStatic).isPad
  );
};

export default isIPad;
