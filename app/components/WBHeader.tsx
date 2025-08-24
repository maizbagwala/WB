import {
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import React from 'react';
import Config from '~/config';
import FastImage, {Source} from 'react-native-fast-image';
import Utils from '~/utils';
import {useNavigation} from '@react-navigation/native';

interface Props {
  containerStyle?: ViewStyle;
  showRightImage?: boolean;
  rightImage?: Source;
  onBackPress?: Function;
  title?: string;
  rightButtonPress?: Function;
  hideBack?: boolean;
  rightText?: string;
  homeNavigation?: boolean;
  leftText?: string;
}

export default function WBHeader({homeNavigation = true, ...props}: Props) {
  const navigationHook = useNavigation();

  const onBack = () => {
    if (props.onBackPress) {
      props.onBackPress();
    }
  };
  const rightButtonClick = () => {
    if (props.rightButtonPress) {
      props.rightButtonPress();
    }
  };

  const navigateHome = () => {
    if (homeNavigation) {
      navigationHook.reset({
        index: 0,
        routes: [{name: Config.Routes.Home}],
      });
    }
  };
  return (
    <View style={styles.container}>
      <ImageBackground
        source={Config.Images.images.bg_color}
        style={styles.bgImage}>
        {props.leftText ? (
          <Text style={styles.leftText} numberOfLines={1}>
            {props.leftText}
          </Text>
        ) : (
          <TouchableOpacity
            style={{...styles.padding5, ...styles.zIndex}}
            onPress={onBack}>
            {!props.hideBack && (
              <FastImage
                style={styles.iconBack}
                resizeMode={FastImage.resizeMode.contain}
                source={Config.Images.icons.ic_back}
              />
            )}
          </TouchableOpacity>
        )}
        {!props.title && <View style={styles.headerLogo} />}
        {props.rightText ? (
          <TouchableOpacity style={styles.zIndex} onPress={rightButtonClick}>
            {props.rightText && (
              <Text style={styles.rightText}>{props.rightText}</Text>
            )}
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            onPress={rightButtonClick}
            style={{...styles.rightImage}}>
            {props.showRightImage && (
              <FastImage
                style={styles.rightImage}
                resizeMode={FastImage.resizeMode.contain}
                source={props.rightImage ?? Config.Images.icons.ic_profile}
              />
            )}
            {props.rightText && (
              <Text style={styles.rightText}>{props.rightText}</Text>
            )}
          </TouchableOpacity>
        )}
        <View style={styles.centerContainer}>
          {props.title && <Text style={styles.headerText}>{props.title}</Text>}
          {!props.title && (
            <TouchableOpacity onPress={() => navigateHome()}>
              <FastImage
                style={styles.headerLogo}
                source={Config.Images.images.small_logo}
                resizeMode={FastImage.resizeMode.contain}
              />
            </TouchableOpacity>
          )}
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: Utils.isIPad() ? -Utils.normalize(26.8) : 0,
  },
  header: {
    height: Utils.normalize(283),
    width: '100%',
  },
  headerLogo: {
    height: Utils.normalize(29),
    width: Utils.normalize(59),
  },
  bgImage: {
    flexDirection: 'row',
    paddingVertical: Utils.normalize(18),
    paddingHorizontal: Utils.normalize(31),
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconBack: {
    height: Utils.normalize(16),
    width: Utils.normalize(18),
  },
  rightImage: {
    height: Utils.normalize(24),
    width: Utils.normalize(24),
    zIndex: 10,
  },
  rightText: {
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontWeight: '600',
    color: Config.AppStyles.color.COLOR_WHITE,
    fontSize: Utils.normalize(18),
  },
  headerText: {
    flex: 1,
    alignSelf: 'center',
    textAlign: 'center',
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontWeight: '600',
    fontSize: Utils.normalize(18),
    color: Config.AppStyles.color.COLOR_WHITE,
    lineHeight: Utils.normalize(22),
  },
  centerContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  zIndex: {
    zIndex: 10,
  },
  padding5: {
    padding: 5,
  },
  leftText: {
    fontSize: Utils.normalize(16),
    fontWeight: '600',
    color: Config.AppStyles.color.COLOR_WHITE,
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    width: Utils.normalize(150),
    textTransform: 'capitalize',
  },
});
