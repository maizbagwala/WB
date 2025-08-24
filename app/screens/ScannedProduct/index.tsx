import {
  FlatList,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {styles} from '~/screens/ScannedProduct/styles.ts';
import {Components} from '~/components';
import {useTranslation} from 'react-i18next';
import FastImage from 'react-native-fast-image';
import Config from '~/config';
import Utils from '~/utils';
import {useClient} from '~/services/client.ts';
import {IAPIBase} from '~/models/apiBase.ts';
import {
  IProduct,
  IProducts,
  transformProducts,
} from '~/models/mapper/product.ts';
import AppLoader from '~/components/AppLoader';

export default function ScannedProduct({
  navigation,
  route,
}: {
  navigation: any;
  route: any;
}) {
  const {t} = useTranslation();
  const [data, setData] = useState<IProduct[]>([]);
  const {get} = useClient();

  const renderItem = ({item}) => {
    return (
      <Components.WbProductItem
        onPress={() => {
          navigation.navigate(Config.Routes.ProductDetails, {
            id: item.id,
          });
        }}
        item={item}
      />
    );
  };

  useEffect(() => {
    if (route.params?.data) {
      getProductDetails(route.params?.data).then();
    }
  }, [route.params?.data]);

  const getProductDetails = async id => {
    const obj = {
      id: id,
    };
    AppLoader.show(t('SEARCHING_PRODUCT'), true);
    const res = await get<IAPIBase>(
      Config.ApiConfig.PRODUCT_SCAN + '?' + Utils.objToQueryString(obj),
      false,
    );
    if (res) {
      AppLoader.hide();
      const response: IProducts = transformProducts(res.data);
      if (response.data.length < 1) {
        navigation.pop(2);
        navigation.navigate(Config.Routes.ProductNotFound, {
          barcode: route.params?.data,
        });
      }
      setData(response.data);
      console.log(response.data);
    }
  };

  const image =
    data[0]?.images && data[0]?.images[0]
      ? {uri: data[0]?.images[0]}
      : Config.Images.images.image_placeholder;

  return (
    <SafeAreaView style={styles.container}>
      <Components.WBHeader
        onBackPress={navigation.pop}
        showRightImage={true}
        rightButtonPress={() => navigation.navigate(Config.Routes.Profile)}
      />
      <ScrollView style={styles.scrollView} nestedScrollEnabled={true}>
        <View style={styles.body}>
          <Text style={styles.mainText}>{t('IS_THIS_THE_PRODUCT')}</Text>
          <View style={styles.singleProductContainer}>
            <View style={styles.column}>
              <TouchableOpacity
                onPress={() => {
                  navigation.navigate(Config.Routes.ProductDetails, {
                    id: data[0]?.id,
                  });
                }}>
                <FastImage
                  style={styles.productImage}
                  source={image}
                  resizeMode={FastImage.resizeMode.contain}
                />
              </TouchableOpacity>
            </View>
            <View style={{width: Utils.normalize(8)}} />
            <View style={styles.column}>
              <Text style={styles.productName}>{data[0]?.name ?? ''}</Text>
              <Text style={styles.productDescription}>
                {data[0]?.ingredientString ?? ''}
              </Text>
            </View>
          </View>
          <View style={styles.buttonContainer}>
            <Components.WBButton
              hideBG={true}
              containerStyle={styles.borderButton}
              labelStyle={styles.borderButtonText}
              label={t('NO_THAT_S_NOT')}
              onPress={() => {
                navigation.navigate(Config.Routes.ProductNotFound);
              }}
            />
            <View style={{width: Utils.normalize(8)}} />
            <Components.WBButton
              containerStyle={styles.button}
              label={t('YES_THAT_S_IT')}
              onPress={() => {
                navigation.navigate(Config.Routes.ProductDetails, {
                  id: data[0]?.id,
                });
              }}
            />
          </View>
          <View style={styles.recommendedContainer}>
            <View style={styles.recommendTitleContainer}>
              <FastImage
                style={styles.icon}
                source={Config.Images.images.small_logo_black}
                resizeMode={FastImage.resizeMode.contain}
              />
              <Text style={styles.recommendTitleText}>
                {t('RECOMMENDS_TITLE')}
              </Text>
            </View>

            <FlatList
              scrollEnabled={false}
              columnWrapperStyle={styles.columnWrapper}
              style={styles.list}
              data={data}
              renderItem={renderItem}
              numColumns={2}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
