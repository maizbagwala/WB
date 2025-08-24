import React from 'react';
import {
  Image,
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';
import Config from '~/config';
import Utils from '~/utils';
import FastImage from 'react-native-fast-image';

interface props {
  text: string;
  onPress: Function;
  style?: StyleProp<ViewStyle>;
  textStyle?: object;
  leftIcon?: any;
  iconStyle?: object;
}

export default function WBClickableText(props: props) {
  return (
    <TouchableOpacity
      style={[styles.container, props.style]}
      onPress={() => props.onPress()}>
      {props.leftIcon && (
        <Image
          style={[styles.icon, props.iconStyle]}
          source={props.leftIcon}
          resizeMode={FastImage.resizeMode.contain}
        />
      )}
      <Text style={[styles.text, props.textStyle]}>{props.text}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
  },
  text: {
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    textDecorationLine: 'underline',
    color: Config.AppStyles.color.COLOR_PRIMARY,
    fontWeight: '400',
    fontSize: Utils.normalize(17),
  },
  icon: {
    height: 24,
    width: 24,
  },
});
