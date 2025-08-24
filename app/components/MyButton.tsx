import {StyleSheet, Text, TouchableOpacity} from 'react-native';
import React from 'react';
import AppStyles from '~/config/styles.ts';
import Utils from '~/utils';

interface IMyButtonProps {
  textStyle?: any;
  style?: any;
  text: any;
  onClick: Function;
}

export default function MyButton(props: IMyButtonProps) {
  return (
    <TouchableOpacity
      onPress={() => props.onClick()}
      style={[styles.container, props.style]}>
      <Text style={[styles.text, props.textStyle]}>{props.text}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: AppStyles.color.COLOR_SECONDARY,
    width: '100%',
    alignItems: 'center',
    alignContent: 'center',
    borderRadius: Utils.normalize(5),
  },
  text: {
    color: AppStyles.color.COLOR_WHITE,
    fontFamily: AppStyles.font.FONT_REGULAR,
    paddingVertical: Utils.normalize(12),
    textTransform: 'uppercase',
  },
});
