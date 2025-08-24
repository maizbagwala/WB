import {View, StyleSheet, SafeAreaView, Text} from 'react-native';
import React from 'react';
import {Components} from '~/components';
import {useTranslation} from 'react-i18next';
import Config from '~/config';
import Utils from '~/utils';

export default function TermsOfUse({
  navigation,
  route,
}: {
  navigation: any;
  route: any;
}) {
  const {t} = useTranslation();
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.container}>
        <Components.WBHeader onBackPress={navigation.pop} />
        <View style={styles.body}>
          <Text style={styles.text1}>{t('TERMS_OF_USE')}</Text>
          <Text style={styles.text2}>{t('TERMS_OF_USE_TEXT1')}</Text>
          <Text style={styles.text3}>
            {t('TERMS_OF_USE_TEXT2_1')}
            <B>{'NOT'}</B>
            {t('TERMS_OF_USE_TEXT2_2')}
            <Text
              style={{textDecorationLine: 'underline'}}
              onPress={() => {
                console.log('');
              }}>
              {'Contact us'}
            </Text>
            {t('TERMS_OF_USE_TEXT2_3')}
            <Text
              style={{textDecorationLine: 'underline'}}
              onPress={() => {
                console.log('');
              }}>
              {'WhatsBanned Terms and Conditions'}
            </Text>
            {t('TERMS_OF_USE_TEXT2_4')}
            <Text
              style={{textDecorationLine: 'underline'}}
              onPress={() => {
                console.log('');
              }}>
              {'Privacy Policy'}
            </Text>
            {t('TERMS_OF_USE_TEXT2_5')}
          </Text>
          <Components.WBButton
            containerStyle={styles.button}
            label={t('ACCEPT')}
            onPress={() => {
              route.params.callback && route.params.callback();
              navigation.pop();
            }}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
const B = (props: any) => (
  <Text style={{fontWeight: 'bold'}}>{props.children}</Text>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Config.AppStyles.color.COLOR_WHITE,
  },
  body: {
    flex: 1,
    marginHorizontal: Utils.normalize(16),
  },
  text1: {
    marginTop: Utils.normalize(40),
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontSize: Utils.normalize(24),
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
    fontWeight: '600',
  },
  text2: {
    marginTop: Utils.normalize(15),
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontSize: Utils.normalize(18),
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
    fontWeight: '400',
  },
  text3: {
    marginTop: Utils.normalize(15),
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontSize: Utils.normalize(14),
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
    fontWeight: '400',
    lineHeight: Utils.normalize(19.6),
  },
  button: {
    marginTop: Utils.normalize(28),
  },
});
