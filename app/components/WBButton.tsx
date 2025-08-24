import {
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {memo, useEffect, useState} from 'react';
import Config from '~/config';
import Utils from '~/utils';
import FastImage from 'react-native-fast-image';

interface Props {
  containerStyle?: object;
  labelStyle?: object;
  label: string | JSX.Element;
  hideBG?: boolean;
  onPress: Function;
  isSocialButton?: boolean;
  socialType?: 'facebook' | 'google' | 'apple';
  disabled?: boolean;
}

const WBButton = (props: Props) => {
  const socialIcon =
    props.socialType === 'google'
      ? Config.Images.icons.ic_google
      : props.socialType === 'facebook'
      ? Config.Images.icons.ic_facebook
      : props.socialType === 'apple'
      ? Config.Images.icons.ic_apple
      : undefined;
  const socialStyle: any = props.isSocialButton
    ? {
        flexDirection: 'row',
        alignItems: 'center',
      }
    : {};

  const [hideBg, setHideBg] = useState(false);

  useEffect(() => {
    setHideBg(props.hideBG ?? false);
  }, [props.hideBG]);

  return (
    <TouchableOpacity
      disabled={props.disabled}
      onPress={() => props.onPress()}
      style={props.containerStyle}>
      <Container props={props}>
        <View style={[styles.container, socialStyle]}>
          {props.isSocialButton && (
            <FastImage
              style={styles.socialIcon}
              source={socialIcon}
              resizeMode={FastImage.resizeMode.contain}
            />
          )}
          <Text style={[styles.label, props.labelStyle]}>{props.label}</Text>
        </View>
      </Container>
    </TouchableOpacity>
  );
};
const Container = ({children, props}) => {
  const extraStyle = {
    flex: 0,
  };
  if (props.hideBG) {
    return <View style={[styles.imageStyle, extraStyle]}>{children}</View>;
  } else {
    return (
      <ImageBackground
        imageStyle={styles.imageStyle}
        source={props.hideBG ? undefined : Config.Images.images.bg_color}>
        {children}
      </ImageBackground>
    );
  }
};

export default memo(WBButton);

const styles = StyleSheet.create({
  container: {
    borderRadius: Utils.normalize(8),
    height: Utils.normalize(44),
    alignContent: 'center',
    justifyContent: 'center',
  },
  imageStyle: {
    borderRadius: Utils.normalize(8),
    flex: 1,
  },
  label: {
    color: Config.AppStyles.color.COLOR_WHITE,
    textAlign: 'center',
    fontSize: Utils.normalize(17),
    fontWeight: '600',
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
  },
  socialIcon: {
    height: Utils.normalize(24),
    width: Utils.normalize(24),
    marginRight: Utils.normalize(15),
  },
});
