import {
  ActivityIndicator,
  FlatList,
  ImageBackground,
  InputAccessoryView,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import Config from '~/config';
import FastImage from 'react-native-fast-image';
import Utils from '~/utils';
import {useTranslation} from 'react-i18next';
import {Components} from '~/components';
import {useClient} from '~/services/client.ts';
import {IAPIBase} from '~/models/apiBase.ts';
import {PERMISSIONS, RESULTS} from 'react-native-permissions';
import {showPermissionSettingPopup} from '~/utils/permissionSettingPopup.ts';
import {ITag, transformTags} from '~/models/mapper/tags.ts';
import moment from 'moment';
import {commonStyles} from '~/screens/common/styles.ts';

export default function SearchProduct({
  navigation,
  route,
}: {
  navigation: any;
  route: any;
}) {
  // state
  const [text, setText] = useState('');
  const [data, setData] = useState([]);
  const [rawData, setRawData] = useState([]);
  const [page, setPage] = useState(1);
  const [showBottomLoader, setShowBottomLoader] = useState<boolean>(false);
  const [resCount, setResCount] = useState<number>(0);
  const [endReached, setEndReached] = useState(false);

  const {t} = useTranslation();
  const inputRef = useRef<TextInput>();
  const {Delete, get} = useClient();

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, [inputRef]);

  useEffect(() => {
    if (route.params && route.params.searchText) {
      setText(route.params.searchText);
    }
  }, [route.params]);

  useEffect(() => {
    getTagHistory(page, false).then();
  }, []);

  useEffect(() => {
    const arrData = convertToObjectsArray(groupTags([...rawData]));
    setData(arrData);
  }, [rawData]);

  const getTagHistory = async (pageNo?: number, showLoader = true) => {
    const obj = {
      limit: 15,
      tag_of: 'product',
      page: pageNo,
    };
    const res = await get<IAPIBase>(
      Config.ApiConfig.SEARCH_TAGS + '?' + Utils.objToQueryString(obj),
      showLoader,
    );
    if (res) {
      setResCount(res.data.count);
      setPage(pageNo ?? 1);
      const response = transformTags(res.data);
      console.log(response.data);
      if (pageNo === 1) {
        setRawData([...response.data]);
      } else {
        setRawData([...rawData, ...response.data]);
      }
    }
    setShowBottomLoader(false);
  };

  const deleteTag = async (id: string) => {
    const obj = {
      id: id,
    };
    const res = await Delete<IAPIBase>(
      Config.ApiConfig.SEARCH_TAGS,
      obj,
      false,
    );
    if (res && res.success) {
      getTagHistory(1, false);
      console.log(res);
    }
  };

  const groupTags = (tags: ITag[]) => {
    return tags.reduce(
      (groups, item) => ({
        ...groups,

        [moment(item.updatedAt).format('DD/MM/YYYY')]: [
          ...(groups[moment(item.updatedAt).format('DD/MM/YYYY')] || []),
          item,
        ],
      }),
      [],
    );
  };

  const convertToObjectsArray = (input: any) => {
    return Object.entries(input).map(([date, list]) => ({date, list}));
  };

  const checkCameraPermission = async () => {
    if (Platform.OS === 'ios') {
      const result = await Utils.checkPermission(PERMISSIONS.IOS.CAMERA);
      return checkResult(result);
    } else if (Platform.OS === 'android') {
      const result = await Utils.checkPermission(PERMISSIONS.ANDROID.CAMERA);
      return checkResult(result);
    }
    return true;
  };

  const checkResult = (result: string) => {
    if (result === RESULTS.BLOCKED || result === RESULTS.UNAVAILABLE) {
      showPermissionSettingPopup(
        t('PERMISSION_FILES_MEDIA_TITLE'),
        t('PERMISSION_FILES_MEDIA_DESCRIPTION'),
        t('PERMISSION_SETTING'),
        t('PERMISSION_CANCEL'),
      );
      return false;
    }
    return true;
  };
  const onScanBarcode = async () => {
    if (await checkCameraPermission()) {
      navigation.navigate(Config.Routes.Barcode);
    }
    // navigation.navigate('ScannedProduct');
  };

  const BottomView = () => {
    return (
      <TouchableOpacity style={styles.bottomView} onPress={onScanBarcode}>
        <FastImage
          source={Config.Images.icons.ic_camera}
          style={styles.bottomViewIcon}
          resizeMode={FastImage.resizeMode.contain}
        />
        <Text style={styles.bottomViewText}>{t('SCAN_BARCODE')}</Text>
      </TouchableOpacity>
    );
  };
  const extraLoaderStyle: any = {display: showBottomLoader ? 'flex' : 'none'};

  const RenderItem = ({item}) => {
    const [list, setList] = useState<ITag[]>(item.list);
    if (list.length === 0) {
      return <View />;
    } else {
      return (
        <View style={styles.itemContainer}>
          <Text style={styles.itemDate}>{item.date}</Text>
          <FlatList
            data={list}
            renderItem={({item}) => {
              return (
                <TouchableOpacity
                  onPress={() => {
                    navigation.pop();
                    navigation.navigate(Config.Routes.ProductList, {
                      searchText: item.tag,
                    });
                  }}
                  style={styles.itemHistoryContainer}>
                  <FastImage
                    style={styles.itemListIcon1}
                    source={Config.Images.icons.ic_history}
                    resizeMode={FastImage.resizeMode.contain}
                  />
                  <Text style={styles.itemHistoryText}>{item.tag}</Text>
                  <TouchableOpacity
                    onPress={() => {
                      setList(list.filter(i => i.id !== item.id));
                      deleteTag(item.id);
                    }}>
                    <FastImage
                      style={styles.itemListIcon2}
                      source={Config.Images.icons.ic_close_black}
                      resizeMode={FastImage.resizeMode.contain}
                    />
                  </TouchableOpacity>
                </TouchableOpacity>
              );
            }}
          />
          <View />
        </View>
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={[styles.container, commonStyles.hideIPadBar]}>
        <View style={styles.header}>
          <ImageBackground
            source={Config.Images.images.bg_color}
            style={styles.bgImage}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => {
                navigation.pop();
              }}>
              <FastImage
                style={styles.icBack}
                source={Config.Images.icons.ic_back}
                resizeMode={FastImage.resizeMode.contain}
              />
            </TouchableOpacity>
            <Components.WBInput
              value={text}
              onchange={(txt: string) => setText(txt)}
              inputRef={inputRef}
              inputAccessory={'id123'}
              showSearchIcon={true}
              containerStyle={styles.searchButton}
              placeholder={t('ENTER_PRODUCT_NAME')}
              returnKeyType={'search'}
              onSubmit={(txt: string) => {
                console.log(txt);
                if (txt.trim().length > 0) {
                  navigation.pop();
                  navigation.navigate(Config.Routes.ProductList, {
                    searchText: txt,
                  });
                }
              }}
              onPress={() =>
                inputRef.current?.isFocused() ? inputRef.current?.blur() : null
              }
            />
          </ImageBackground>
        </View>
        <View style={styles.body}>
          <FlatList
            data={data}
            style={styles.list}
            renderItem={({item}) => <RenderItem item={item} />}
            onMomentumScrollEnd={() => {
              if (endReached) {
                if (resCount > data.length) {
                  setShowBottomLoader(true);
                  getTagHistory(page + 1, false).then();
                }
                setEndReached(false);
              }
            }}
            onEndReached={() => {
              setEndReached(true);
            }}
          />
          <ActivityIndicator
            color={Config.AppStyles.color.COLOR_PRIMARY}
            size={'large'}
            style={[styles.bottomLoader, extraLoaderStyle]}
          />
        </View>
        {Platform.OS === 'ios' && (
          <InputAccessoryView nativeID={'id123'}>
            <BottomView />
          </InputAccessoryView>
        )}
        <BottomView />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Config.AppStyles.color.COLOR_WHITE,
  },
  header: {},
  body: {flex: 1},
  backButton: {},
  icBack: {
    height: Utils.normalize(24),
    width: Utils.normalize(24),
  },
  bgImage: {
    flexDirection: 'row',
    paddingVertical: Utils.normalize(11),
    paddingLeft: Utils.normalize(31),
    alignItems: 'center',
  },
  searchIcon: {
    height: Utils.normalize(17),
    width: Utils.normalize(17),
    marginHorizontal: Utils.normalize(18),
  },
  searchButtonText: {
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
  },
  searchButton: {
    flex: 1,
    borderRadius: Utils.normalize(8),
    backgroundColor: Config.AppStyles.color.COLOR_INPUT_BG,
    height: Utils.normalize(44),
    alignItems: 'center',
    flexDirection: 'row',
    marginHorizontal: Utils.normalize(16),
  },
  list: {
    marginTop: Utils.normalize(20),
    paddingHorizontal: Utils.normalize(16),
    flex: 1,
  },
  itemContainer: {},
  itemDate: {
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontWeight: '700',
    fontSize: Utils.normalize(17),
    color: Config.AppStyles.color.COLOR_TEXT_BUTTON,
  },
  itemHistoryContainer: {
    flexDirection: 'row',
    paddingVertical: Utils.normalize(16),
    paddingLeft: Utils.normalize(18),
    alignItems: 'center',
  },
  itemListIcon1: {
    height: Utils.normalize(24),
    width: Utils.normalize(24),
  },
  itemListIcon2: {
    height: Utils.normalize(24),
    width: Utils.normalize(24),
  },
  itemHistoryText: {
    flex: 1,
    marginLeft: Utils.normalize(25),
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontSize: Utils.normalize(17),
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
    fontWeight: '500',
  },
  bottomView: {
    flexDirection: 'row',
    backgroundColor: Config.AppStyles.color.COLOR_INPUT_BG,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: Utils.normalize(10),
    paddingBottom: Utils.normalize(10),
  },
  bottomViewIcon: {
    height: Utils.normalize(18),
    width: Utils.normalize(20),
    marginRight: Utils.normalize(17),
  },
  bottomViewText: {
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontSize: Utils.normalize(17),
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
    fontWeight: '500',
  },
  bottomLoader: {
    marginVertical: Utils.normalize(4),
    backgroundColor: '#ffffff00',
  },
});
