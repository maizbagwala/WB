import * as React from 'react';
import {StyleSheet, Text, TouchableOpacity} from 'react-native';
import FastImage from 'react-native-fast-image';
import Utils from '~/utils';
import Config from '~/config';

interface CheckboxProps {
  multiline?: boolean;
  onToggle: Function;
  value: boolean;
  children?: any;
  text?: string;
  style?: object;
}

export default function WBCheckbox(props: CheckboxProps) {
  const numberOfLines = props.multiline ? 0 : 1;
  const onPress = () => props.onToggle && props.onToggle(!props.value);

  const textStyle = {
    marginLeft: props.children ? Utils.normalize(15) : Utils.normalize(0),
  };

  return (
    <TouchableOpacity onPress={onPress} style={[styles.container, props.style]}>
      <FastImage
        style={styles.icon}
        source={
          props.value
            ? Config.Images.icons.ic_checked
            : Config.Images.icons.ic_unchecked
        }
      />
      {props.children || (
        <Text style={[styles.text, textStyle]} numberOfLines={numberOfLines}>
          {props.text}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  text: {
    marginLeft: Utils.normalize(15),
    letterSpacing: Utils.normalize(0),
    color: Config.AppStyles.color.COLOR_BLACK,
    fontFamily: Config.AppStyles.font.FONT_MEDIUM,
    fontSize: Utils.normalize(12),
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Utils.normalize(3),
  },
  icon: {
    width: Utils.normalize(18),
    height: Utils.normalize(18),
    marginRight: Utils.normalize(10),
    marginLeft: Utils.normalize(3),
  },
});
