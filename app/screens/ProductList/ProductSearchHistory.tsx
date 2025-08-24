import {
  ActivityIndicator,
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import Utils from '~/utils';
import Config from '~/config';
import {Components} from '~/components';
import {useClient} from '~/services/client.ts';
import {IAPIBase} from '~/models/apiBase.ts';
import {
  IProduct,
  IProducts,
  transformProducts,
} from '~/models/mapper/product.ts';
import Modal from 'react-native-modal';
import DatePicker from 'react-native-date-ranges';
import Share from 'react-native-share';
import AppLoader from '~/components/AppLoader';
import moment from 'moment';
import RNFS from 'react-native-fs';

export default function ProductSearchHistory({
  navigation,
  fromTab,
}: {
  navigation: any;
  route: any;
  fromTab: boolean | undefined;
}) {
  const {t} = useTranslation();
  const [data, setData] = useState<IProduct[]>([]);
  const [page, setPage] = useState(1);
  const [showBottomLoader, setShowBottomLoader] = useState<boolean>(false);
  const [resCount, setResCount] = useState<number>(0);
  const [showDateModel, setShowDateModel] = useState<boolean>(false);
  const [dateObj, setDateObj] = useState<any>();
  const [showError, setShowError] = useState<boolean>(false);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);

  const {get, getBlob} = useClient();

  //use effect

  useEffect(() => {
    getProductHistoryList(page).then();
  }, []);

  const getProductHistoryList = async (pageNo?: number, showLoader = true) => {
    const limit = 10;
    const obj = {
      page: pageNo,
      limit: limit,
    };
    const res = await get<IAPIBase>(
      Config.ApiConfig.PRODUCT_HISTORY_LIST + '?' + Utils.objToQueryString(obj),
      showLoader,
    );
    if (res) {
      setResCount(res.data.count);
      setPage(pageNo ?? 1);
      const response: IProducts = transformProducts(res.data);
      setData([...data, ...response.data]);
    }
    setShowBottomLoader(false);
  };

  const onDownload = async () => {
    if (dateObj) {
      setShowDateModel(false);
      AppLoader.show(isDownloading ? t('DOWNLOADING') : t('PREPARING'), true);
      const obj = {
        export_data: 1,
        start_date: moment(dateObj.startDate, 'YYYY/MM/DD').utc().format(),
        end_date: moment(dateObj.endDate, 'YYYY/MM/DD').utc().format(),
      };
      console.log(obj);
      const res = await getBlob(
        Config.ApiConfig.PRODUCT_HISTORY_LIST +
          '?' +
          Utils.objToQueryString(obj),
        (value, total) => {
          console.log('callback', value, total);
          // setIsDownloading(true);
          AppLoader.show(
            t('DOWNLOADING') + ' ' + Math.floor((value / total) * 100) + '%',
            true,
          );
        },
      );
      AppLoader.hide();
      if (res) {
        Share.open({
          url: 'file://' + res.path(),
          type: 'application/pdf',
        }).then(async () => {
          await RNFS.unlink(res.path());
        });
      }
      setDateObj(undefined);
    } else {
      setShowError(true);
    }
  };

  const renderItem = ({item}: {item: any}) => {
    return (
      <Components.WbProductItem
        onPress={() => {
          navigation.navigate(Config.Routes.ProductDetails, {
            id: item.id,
          });
        }}
        item={item}
        showDate={true}
      />
    );
  };
  const extraLoaderStyle: any = {display: showBottomLoader ? 'flex' : 'none'};

  useEffect(() => {
    if (!showDateModel) {
      setShowError(false);
      setDateObj(undefined);
    }
  }, [showDateModel]);

  return (
    <>
      <SafeAreaView style={styles.container}>
        {!fromTab && (
          <Components.WBHeader
            onBackPress={navigation.pop}
            title={t('HISTORY')}
            rightButtonPress={() => setShowDateModel(true)}
            showRightImage={true}
            rightImage={Config.Images.icons.ic_download}
          />
        )}
        <Text style={styles.text1}>{t('SEARCH_HISTORY_TEXT')}</Text>
        <FlatList
          columnWrapperStyle={{justifyContent: 'space-between'}}
          style={styles.list}
          keyExtractor={(item, index) => index.toString()}
          data={data}
          renderItem={renderItem}
          numColumns={2}
          onEndReached={() => {
            if (resCount > data.length) {
              setShowBottomLoader(true);
              getProductHistoryList(page + 1, false).then();
            }
          }}
        />
        <ActivityIndicator
          color={Config.AppStyles.color.COLOR_PRIMARY}
          size={'large'}
          style={[styles.bottomLoader, extraLoaderStyle]}
        />
      </SafeAreaView>
      <Modal
        statusBarTranslucent
        hardwareAccelerated={true}
        isVisible={showDateModel}
        onSwipeComplete={() => {
          setShowDateModel(false);
        }}
        onBackdropPress={() => {
          setShowDateModel(false);
        }}>
        <View style={styles.modal}>
          <Text style={styles.modalLabel}>{t('SELECT_DATE_OR_RANGE')}</Text>
          <DatePicker
            style={{
              ...styles.datePickerInput,
              borderColor: Config.AppStyles.color.COLOR_PRIMARY,
              borderWidth: showError ? 1 : 0,
            }}
            customStyles={{
              placeholderText: {fontSize: Utils.normalize(20)}, // placeHolder style
              headerStyle: {
                backgroundColor: Config.AppStyles.color.COLOR_PRIMARY,
                paddingBottom: 6,
              }, // title container style
              headerMarkTitle: {
                fontSize: Utils.normalize(20),
                color: Config.AppStyles.color.COLOR_WHITE,
              }, // title mark style
              headerDateTitle: {
                fontSize: Utils.normalize(20),
                display: 'flex',
              }, // title Date style
              contentInput: {}, //content text container style
              contentText: {
                fontSize: Utils.normalize(16),
              }, //after selected text Style
            }} // optional
            centerAlign // optional text will align center or not
            allowFontScaling={false} // optional
            placeholder={'Pick Date'}
            mode={'range'}
            customButton={(onConfirm: Function) => (
              <View style={styles.modalCustomButton}>
                <Components.WBButton label={t('CONFIRM')} onPress={onConfirm} />
                <Components.WBClickableText
                  style={styles.cancel}
                  textStyle={styles.cancelText}
                  text={t('CANCEL')}
                  onPress={() => setShowDateModel(false)}
                />
              </View>
            )}
            markText={t('SELECT_DATE_OR_RANGE')}
            selectedBgColor={Config.AppStyles.color.COLOR_PRIMARY}
            onConfirm={(value: any) => {
              console.log(value);
              setDateObj(value);
            }}
            hideHeaderDates={true}
            statusBarStyle={{
              backgroundColor: Config.AppStyles.color.COLOR_PRIMARY,
            }}
          />

          <Components.WBButton
            label={t('DOWNLOAD')}
            onPress={() => onDownload()}
          />
          <Components.WBClickableText
            style={styles.cancel}
            textStyle={styles.cancelText}
            text={t('CANCEL')}
            onPress={() => setShowDateModel(false)}
          />
        </View>
      </Modal>
    </>
  );
}
const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: Config.AppStyles.color.COLOR_WHITE},
  text1: {
    marginTop: Utils.normalize(26),
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontWeight: '400',
    fontSize: Utils.normalize(10),
    color: Config.AppStyles.color.COLOR_BLACK,
    paddingHorizontal: Utils.normalize(16),
    marginBottom: Utils.normalize(16),
  },
  list: {
    paddingHorizontal: Utils.normalize(16),
  },
  bottomLoader: {
    marginVertical: Utils.normalize(4),
    backgroundColor: '#ffffff00',
  },
  modal: {
    backgroundColor: Config.AppStyles.color.COLOR_WHITE,
    paddingVertical: Utils.normalize(16),
    paddingHorizontal: Utils.normalize(16),
  },
  modalLabel: {
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontWeight: '400',
    fontSize: Utils.normalize(18),
    color: Config.AppStyles.color.COLOR_BLACK,
    alignSelf: 'center',
    marginBottom: Utils.normalize(16),
  },
  cancel: {
    alignSelf: 'center',
    marginTop: Utils.normalize(16),
  },
  cancelText: {
    textTransform: 'capitalize',
  },
  datePickerInput: {
    backgroundColor: Config.AppStyles.color.COLOR_INPUT_BG,
    borderRadius: Utils.normalize(8),
    borderWidth: 0,
    marginBottom: Utils.normalize(16),
  },
  modalCustomButton: {
    flex: 1,
    paddingHorizontal: Utils.normalize(16),
    marginBottom: Utils.normalize(26),
  },
});
