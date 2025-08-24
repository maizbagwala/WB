import {
  Animated,
  SafeAreaView,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {styles} from '~/screens/ProductList/styles.ts';
import {Components} from '~/components';
import FastImage from 'react-native-fast-image';
import Config from '~/config';
import {useTranslation} from 'react-i18next';
import {SceneMap, TabView} from 'react-native-tab-view';
import ProductsResults from '~/screens/ProductList/ProductsResults.tsx';
import ProductSearchHistory from '~/screens/ProductList/ProductSearchHistory.tsx';

export default function ProductList({
  navigation,
  route,
}: {
  navigation: any;
  route: any;
}) {
  const {t} = useTranslation();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [routes] = useState([
    {key: 'first', title: t('RESULTS')},
    {key: 'second', title: t('HISTORY')},
  ]);

  useEffect(() => {
    setText(route.params?.searchText);
  }, [route.params?.searchText]);

  const renderScene = SceneMap({
    first: () => (
      <ProductsResults
        navigation={navigation}
        route={route}
        onScroll={() => {}}
      />
    ),
    second: () => (
      <ProductSearchHistory
        navigation={navigation}
        route={route}
        fromTab={true}
      />
    ),
  });

  const renderTabBar = (props: any) => {
    return (
      <View style={styles.tabBar}>
        {props.navigationState.routes.map((route1: any, i: number) => {
          const color =
            index === i
              ? Config.AppStyles.color.COLOR_PRIMARY
              : Config.AppStyles.color.COLOR_BLACK;

          const visibility: any =
            index === i ? {display: 'flex'} : {display: 'none'};

          return (
            <TouchableOpacity
              style={styles.tabItem}
              onPress={() => setIndex(i)}>
              <Animated.Text style={[{color}, styles.tabText]}>
                {route1.title}
              </Animated.Text>
              <Animated.View
                style={{
                  ...styles.tabIndicator,
                  ...visibility,
                }}
              />
            </TouchableOpacity>
          );
        })}
      </View>
    );
  };

  const layout = useWindowDimensions();
  return (
    <SafeAreaView style={styles.container}>
      <Components.WBHeader
        onBackPress={navigation.pop}
        showRightImage={true}
        rightButtonPress={() => navigation.navigate(Config.Routes.Profile)}
      />
      <TouchableOpacity
        style={styles.searchButton}
        onPress={() =>
          navigation.navigate(Config.Routes.SearchProduct, {
            searchText: text,
          })
        }>
        <FastImage
          style={styles.searchIcon}
          source={Config.Images.icons.ic_search}
          resizeMode={FastImage.resizeMode.contain}
        />
        <Text style={styles.searchButtonText}>
          {text ?? t('ENTER_PRODUCT_NAME')}
        </Text>
      </TouchableOpacity>
      <TabView
        lazy={true}
        style={styles.tabContainer}
        renderTabBar={renderTabBar}
        navigationState={{index, routes}}
        renderScene={renderScene}
        onIndexChange={setIndex}
        initialLayout={{width: layout.width}}
      />
    </SafeAreaView>
  );
}
