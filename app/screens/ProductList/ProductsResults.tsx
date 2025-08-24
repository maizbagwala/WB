import {
  ActivityIndicator,
  Animated,
  FlatList,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {Components} from '~/components';
import Config from '~/config';
import Utils from '~/utils';
import {useTranslation} from 'react-i18next';
import {useClient} from '~/services/client.ts';
import {
  IProduct,
  IProducts,
  transformProducts,
} from '~/models/mapper/product.ts';
import {IAPIBase} from '~/models/apiBase.ts';
import Collapsible from 'react-native-collapsible';
import FastImage from 'react-native-fast-image';

export default function ProductsResults({
  navigation,
  route,
  onScroll,
}: {
  navigation: any;
  route: any;
  onScroll: Function;
}) {
  const [data, setData] = useState<IProduct[]>([]);
  const [page, setPage] = useState(1);
  const [pharmaPage, setPharmaPage] = useState(1);
  const [text, setText] = useState('');
  const [collapsed, setCollapsed] = useState(true);
  const [isPharma, setIsPharma] = useState<boolean | undefined>(undefined);
  const [count, setCount] = useState<number | undefined>(undefined);
  const [showBottomLoader, setShowBottomLoader] = useState<boolean>(false);

  const {t} = useTranslation();
  const [display, setDisplay] = useState<'flex' | 'none'>('flex');
  const [prevRef, setPrevRef] = useState(0);
  const [callOnScrollEnd, setCallOnScrollEnd] = useState(false);
  const {get} = useClient();

  //use effects

  useEffect(() => {
    if (route.params?.data) {
      setIsPharma(true);
    }
  }, [route.params?.data]);

  useEffect(() => {
    if (!isPharma) {
      setText(route.params?.searchText);
      if (route.params?.searchText) {
        getProductList(route.params?.searchText, page).then();
      }
    } else {
      getPharmaProducts(route.params?.data, pharmaPage).then();
    }
  }, [isPharma]);

  function arrayToString(array: any) {
    return array
      .map((item: any) => `search[]=${encodeURIComponent(item)}`)
      .join('&');
  }

  const getPharmaProducts = async (
    arrayData: any,
    pageno?: number,
    showLoader = true,
  ) => {
    const limit = 10;
    // if (!showLoader && (count ?? 0) <= (pageno ?? 0) * limit) {
    //   setShowBottomLoader(false);
    //   return;
    // }

    const obj = {
      page: pageno,
      limit: limit,
    };
    setShowBottomLoader(!showLoader);
    const res = await get<IAPIBase>(
      Config.ApiConfig.PHARMA_ASSIST +
        '?' +
        arrayToString(arrayData) +
        '&' +
        Utils.objToQueryString(obj),
      showLoader,
    );
    if (res) {
      setPharmaPage(pageno ?? 1);
      const response: IProducts = transformProducts(res.data);
      setCount(response.count);
      setData([...data, ...response.data]);
      console.log(response);
    }
    setShowBottomLoader(false);
  };

  const getProductList = async (
    query: string,
    pageno?: number,
    showLoader = true,
  ) => {
    const limit = 10;
    const obj = {
      page: pageno,
      search: query,
      limit: limit,
    };

    // if (!showLoader && (count ?? 0) <= (pageno ?? 0) * limit) {
    //   setShowBottomLoader(false);
    //   return;
    // }

    setShowBottomLoader(!showLoader);
    const res = await get<IAPIBase>(
      Config.ApiConfig.PRODUCT_LIST + '?' + Utils.objToQueryString(obj),
      showLoader,
    );
    if (res) {
      setPage(pageno ?? 1);
      const response: IProducts = transformProducts(res.data);
      setCount(response.count);
      setData([...data, ...response.data]);
      console.log(response);
    }
    setShowBottomLoader(false);
  };

  const renderItem = ({item}: {item: IProduct}) => {
    return (
      <Components.WbProductItem
        onPress={() => {
          navigation.navigate(Config.Routes.ProductDetails, {
            id: item.id,
          });
        }}
        item={item}
        key={item.id}
      />
    );
  };
  const extraLoaderStyle: any = {display: showBottomLoader ? 'flex' : 'none'};

  return (
    <View style={{...styles.container}}>
      <View style={{flexGrow: 1}}>
        <FlatList
          ListHeaderComponent={() => (
            <>
              <Text style={styles.text1}>
                {isPharma ? t('APP_NAME') : t('SEARCHING_FOR')}
              </Text>
              <View style={styles.rowContainer}>
                <Text style={styles.searchTerm}>
                  {isPharma
                    ? t('RECOMMENDED_LIST')
                    : `‘${route.params?.searchText}’`}
                </Text>
                <Text style={styles.resultsText}>{`(${count ?? 0}) ${t(
                  'RESULTS',
                )}`}</Text>
              </View>
            </>
          )}
          columnWrapperStyle={{justifyContent: 'space-between'}}
          style={styles.list}
          data={data}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          // ListFooterComponentStyle={{backfaceVisibility: 'hidden'}}
          // ListFooterComponent={() => (
          //   <ActivityIndicator
          //     color={Config.AppStyles.color.COLOR_PRIMARY}
          //     size={'large'}
          //     style={[styles.bottomLoader, extraLoaderStyle]}
          //   />
          // )}
          onScroll={e => {
            if (
              prevRef > e.nativeEvent.contentOffset.y ||
              e.nativeEvent.contentOffset.y < 50
            ) {
              if (!callOnScrollEnd) {
                onScroll('flex');
                setDisplay('flex');
                console.log('flex');
              }
            } else {
              if (!callOnScrollEnd) {
                onScroll('none');
                setDisplay('none');
                console.log('none');
              }
            }
            setPrevRef(e.nativeEvent.contentOffset.y);
          }}
          // onEndReachedThreshold={5}
          onEndReached={() => {
            setCallOnScrollEnd(true);
            // setShowBottomLoader(true);

            console.log('page', page);
          }}
          onMomentumScrollEnd={() => {
            if (callOnScrollEnd) {
              setShowBottomLoader(true);
              if (!isPharma) {
                getProductList(text, page + 1, false).then();
              } else {
                getPharmaProducts(
                  route.params?.data,
                  pharmaPage + 1,
                  false,
                ).then();
              }
            }
            setCallOnScrollEnd(false);
          }}
          numColumns={2}
        />
      </View>
      <ActivityIndicator
        color={Config.AppStyles.color.COLOR_PRIMARY}
        size={'large'}
        style={[styles.bottomLoader, extraLoaderStyle]}
      />
      <Collapsible style={styles.collapsible} collapsed={collapsed}>
        <View style={styles.collapsibleView}>
          <Text style={styles.collapsibleText1}>
            {t('DO_YOU_NEED_SOME_ASSISTANCE')}
          </Text>
          <Text style={styles.collapsibleText2}>
            {t('DO_YOU_NEED_SOME_ASSISTANCE_TEXT')}
          </Text>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate(Config.Routes.PharmaAssist);
            }}
            style={styles.btnGetAssistance}>
            <FastImage
              style={styles.ic_btnGetAssistance}
              source={Config.Images.icons.ic_plus_green}
              resizeMode={FastImage.resizeMode.contain}
            />
            <Text style={styles.btnGetAssistanceText}>
              {t('GET_ASSISTANCE')}
            </Text>
          </TouchableOpacity>
        </View>
      </Collapsible>
      <Animated.View style={{display: display}}>
        <Components.WBButton
          containerStyle={styles.btnContainer}
          label={collapsed ? t('NEED_ASSISTANCE') : t('HIDE')}
          onPress={() => {
            setCollapsed(!collapsed);
          }}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1},
  list: {
    flex: 1,
    flexGrow: 1,
    marginHorizontal: Utils.normalize(16),
  },
  text1: {
    marginTop: Utils.normalize(20),
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontWeight: '400',
    fontSize: Utils.normalize(18),
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
  },
  searchTerm: {
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
    fontSize: Utils.normalize(24),
    fontWeight: '600',
  },
  resultsText: {
    marginRight: Utils.normalize(12),
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontWeight: '400',
    fontSize: Utils.normalize(18),
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
  },
  rowContainer: {
    marginTop: Utils.normalize(10),
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingRight: Utils.normalize(16),
  },
  collapsibleView: {
    flex: 1,
    backgroundColor: Config.AppStyles.color.COLOR_INPUT_BG,
  },
  collapsibleText1: {
    marginTop: Utils.normalize(17),
    fontFamily:
      Platform.OS === 'ios'
        ? Config.AppStyles.font.FONT_REGULAR
        : Config.AppStyles.font.FONT_SEMIBOLD,
    fontWeight: '600',
    fontSize: Utils.normalize(18),
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
    textAlign: 'center',
    lineHeight: Utils.normalize(32),
  },
  collapsibleText2: {
    marginTop: Utils.normalize(3),
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontWeight: '400',
    fontSize: Utils.normalize(18),
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
    textAlign: 'center',
    lineHeight: Utils.normalize(22),
    marginHorizontal: Utils.normalize(35),
    marginBottom: Utils.normalize(18),
  },
  btnGetAssistance: {
    borderRadius: Utils.normalize(16),
    borderWidth: 1,
    borderColor: Config.AppStyles.color.COLOR_GREEN,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Utils.normalize(11.5),
    marginHorizontal: Utils.normalize(16),
    marginBottom: Utils.normalize(36),
  },
  ic_btnGetAssistance: {
    height: Utils.normalize(20),
    width: Utils.normalize(20),
    marginRight: Utils.normalize(15),
  },
  btnGetAssistanceText: {
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    color: Config.AppStyles.color.COLOR_GREEN,
    fontSize: Utils.normalize(17),
    fontWeight: '500',
    lineHeight: Utils.normalize(21.08),
  },
  collapsible: {flex: 1},
  collapseBtn: {},
  btnContainer: {
    marginHorizontal: Utils.normalize(16),
    marginBottom: Utils.normalize(8),
  },
  bottomLoader: {
    marginVertical: Utils.normalize(4),
    backgroundColor: '#ffffff00',
  },
});
