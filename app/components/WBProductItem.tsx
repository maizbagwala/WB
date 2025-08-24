import {StyleSheet, Text, TouchableOpacity} from 'react-native';
import React, {useRef} from 'react';
import FastImage from 'react-native-fast-image';
import Utils from '~/utils';
import Config from '~/config';
import {IProduct} from '~/models/mapper/product.ts';
import TextMore from '@duonghaidang/react-native-text-more';
import moment from 'moment';

interface Props {
  item: IProduct;
  onPress: Function;
  showDate?: boolean;
  mKey?: string;
}

export default function WbProductItem(props: Props) {
  const onPress = () => {
    if (props.onPress) {
      props.onPress();
    }
  };

  const image = useRef(
    props.item.images && props.item.images[0]
      ? {uri: props.item.images[0]}
      : Config.Images.images.image_placeholder,
  );

  return (
    <TouchableOpacity
      key={props.mKey}
      onPress={onPress}
      style={styles.container}>
      <FastImage
        style={styles.image}
        source={image.current}
        resizeMode={FastImage.resizeMode.contain}
        onError={() => {
          image.current = Config.Images.images.image_placeholder;
        }}
      />
      <Text style={styles.title}>{props.item.name}</Text>
      <TextMore
        titleMore={'Read more'}
        titleLess={'Read less'}
        styleTextMore={styles.readMore}
        styleTextLess={styles.readLess}
        style={styles.description}
        numberOfLines={2}>
        {props.item.ingredientString}
      </TextMore>
      {props.showDate && (
        <Text style={styles.date}>
          {moment(props.item.searchedAt).format('DD/MM/YYYY hh:mm A')}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '49%',
    marginBottom: Utils.normalize(20),
  },
  image: {
    height: Utils.normalize(194),
    marginBottom: Utils.normalize(10),
    backgroundColor: Config.AppStyles.color.COLOR_WHITE,
  },
  title: {
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
    fontSize: Utils.normalize(16),
    fontWeight: '600',
    marginBottom: Utils.normalize(5),
  },
  description: {
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    color: Config.AppStyles.color.COLOR_BLACK,
    fontSize: Utils.normalize(14),
    fontWeight: '400',
  },
  readMore: {
    fontWeight: '400',
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    color: Config.AppStyles.color.COLOR_PRIMARY,
    fontSize: Utils.normalize(14),
    textDecorationLine: 'underline',
  },
  readLess: {
    fontWeight: '400',
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    color: Config.AppStyles.color.COLOR_PRIMARY,
    fontSize: Utils.normalize(14),
    textDecorationLine: 'underline',
  },
  container1: {
    marginVertical: 10,
  },
  text: {
    fontSize: 16,
    lineHeight: 24,
  },
  readMoreLessText: {
    color: 'blue',
    marginTop: 5,
  },
  date: {
    marginTop: Utils.normalize(5),
    fontWeight: '400',
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    color: Config.AppStyles.color.COLOR_TEXT_GRAY,
    fontSize: Utils.normalize(14),
  },
});
