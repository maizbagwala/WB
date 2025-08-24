import {SafeAreaView, StyleSheet, View} from 'react-native';
import React from 'react';
import {Components} from '~/components';
import Config from '~/config';
import {useTranslation} from 'react-i18next';

export default function WhatDoesMean({navigation}: {navigation: any}) {
  const {t} = useTranslation();
  return (
    <SafeAreaView style={styles.container}>
      <Components.WBHeader
        onBackPress={navigation.pop}
        title={t('WHAT_DOES_THIS_MEANS')}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Config.AppStyles.color.COLOR_WHITE,
  },
});
