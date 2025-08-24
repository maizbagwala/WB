import {
  Linking,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {styles} from '~/screens/ProductDetails/styles.ts';
import FastImage from 'react-native-fast-image';
import Config from '~/config';
import {Components} from '~/components';
import {useTranslation} from 'react-i18next';
import {useClient} from '~/services/client.ts';
import {IAPIBase} from '~/models/apiBase.ts';
import Utils from '~/utils';
import {
  IProduct,
  IProducts,
  transformProducts,
} from '~/models/mapper/product.ts';
import AppLoader from '~/components/AppLoader';

export default function ProductDetails({
  navigation,
  route,
}: {
  navigation: any;
  route: any;
}) {
  const {t} = useTranslation();
  const [data, setData] = useState<IProduct>();
  const [productImage, setProductImage] = useState();
  const [_, setOutcome] = useState();
  const [showImageModal, setShowImageModal] = useState(false);
  const [images, setImages] = useState([]);
  const [canOpen, setCanOpen] = useState(false);

  const {get} = useClient();

  //use effect
  useEffect(() => {
    if (route.params?.id) {
      getProductDetail(route.params?.id).then();
    }
  }, [route.params?.id]);

  const getProductDetail = async (id: string) => {
    const obj = {
      id: id,
    };
    AppLoader.show('Fetching product details', true);
    const res = await get<IAPIBase>(
      Config.ApiConfig.PRODUCT_LIST + '?' + Utils.objToQueryString(obj),
      false,
    );
    AppLoader.hide();
    if (res) {
      const response: IProducts = transformProducts(res.data);
      setData(response.data[0]);
      console.log(response.data);
    }
  };
  const visitWebsite = (url?: string) => {
    if (url) {
      Linking.openURL(url).then();
    }
  };

  const searchOther = () => {
    navigation.navigate(Config.Routes.SearchProduct);
  };

  useEffect(() => {
    setProductImage(
      data?.images && data?.images[0]
        ? {uri: data?.images[0]}
        : Config.Images.images.image_placeholder,
    );
    if (data?.images && data?.images[0]) {
      setCanOpen(true);
    } else {
      setCanOpen(false);
    }

    setImages([{url: data?.images?.[0] ?? ''}]);

    setOutcome(
      data?.bannedIngredientDetails &&
        data?.bannedIngredientDetails.length > 0 &&
        data?.bannedIngredientDetails[0].outcome,
    );
  }, [data]);
  const productStatus =
    data?.status === 'safe'
      ? 'PROCEED'
      : data?.status === 'caution'
      ? 'CAUTION'
      : data?.status === 'stop'
      ? 'STOP'
      : '';

  const PrescriptionView = () => {
    if (data?.status === 'safe') {
      return <SafeProductView />;
    } else if (
      data?.status === 'caution' &&
      data?.bannedIngredientDetails[0].outcome === 2
    ) {
      return <CautionProductView1 />;
    } else if (
      data?.status === 'caution' &&
      data?.bannedIngredientDetails[0].outcome === 3
    ) {
      return <CautionProductView2 />;
    } else if (
      data?.status === 'caution' &&
      data?.bannedIngredientDetails[0].outcome === 4
    ) {
      return <CautionProductView3 />;
    } else if (data?.status === 'stop') {
      return <StopProductView />;
    } else {
      return <View />;
    }
  };

  const SafeProductView = () => {
    return (
      <View style={styles.productPrescription}>
        <FastImage
          style={styles.icon}
          source={Config.Images.icons.ic_tick}
          resizeMode={FastImage.resizeMode.contain}
        />
        <View style={styles.productPrescriptionTextContainer}>
          <Text style={styles.prescriptionTitle}>{'PROCEED'}</Text>
          {data?.bannedIngredientDetails &&
          data?.bannedIngredientDetails[0]?.outcome === 6 ? (
            <Text style={styles.prescriptionDescription}>
              {
                'Cannabidiol (CBD) is permitted in and out of competition according to '
              }
              <Text
                style={{
                  ...styles.prescriptionDescription,
                  textDecorationLine: 'underline',
                }}
                onPress={() => {
                  Linking.openURL(
                    'https://www.wada-ama.org/sites/default/files/2023-09/2024list_en_final_22_september_2023.pdf',
                  ).then();
                }}>
                {"WADA's Prohibited List"}
              </Text>
              {
                ' for 2024. However, be aware that other cannabinoids are prohibited, and there is a risk of contamination in CBD products. Ensure that the product is third-party tested and contains only CBD.'
              }
            </Text>
          ) : (
            <Text style={styles.prescriptionDescription}>
              {
                'the ingredients in this product are permitted in and out of competition, in accordance with '
              }
              <Text
                style={{
                  ...styles.prescriptionDescription,
                  textDecorationLine: 'underline',
                }}
                onPress={() => {
                  Linking.openURL(
                    'https://www.wada-ama.org/sites/default/files/2023-09/2024list_en_final_22_september_2023.pdf',
                  ).then();
                }}>
                {"WADA's Prohibited List"}
              </Text>
              {' for 2024.'}
            </Text>
          )}

          <Components.WBClickableText
            text={'What does this mean?'}
            onPress={() => {
              navigation.navigate(Config.Routes.WhatDoesMean);
            }}
            textStyle={styles.prescriptionLink}
          />
        </View>
      </View>
    );
  };
  const StopProductView = () => {
    return (
      <View
        style={[
          styles.productPrescription,
          {borderColor: Config.AppStyles.color.COLOR_PRIMARY},
        ]}>
        <FastImage
          style={styles.icon}
          source={Config.Images.icons.ic_stop}
          resizeMode={FastImage.resizeMode.contain}
        />
        <View style={styles.productPrescriptionTextContainer}>
          <Text
            style={[
              styles.prescriptionTitle,
              {color: Config.AppStyles.color.COLOR_PRIMARY},
            ]}>
            {productStatus}
          </Text>
          <Text
            style={[
              styles.prescriptionDescription,
              {color: Config.AppStyles.color.COLOR_PRIMARY},
            ]}>
            {'this product contains ingredients that are banned '}
            <U>
              <B>{'in'}</B>
            </U>{' '}
            {'and'}
            <U>
              <B>{' out'}</B>
              {' of competition'}
            </U>
            {
              ' in accordance with WADA’s Prohibited List for 2024. Consumption of this product may result in a positive doping test. Please visit '
            }
            <Text
              style={{
                ...styles.prescriptionDescription,
                textDecorationLine: 'underline',
                color: Config.AppStyles.color.COLOR_PRIMARY,
              }}
              onPress={() => {
                Linking.openURL(
                  'https://www.wada-ama.org/sites/default/files/2023-09/2024list_en_final_22_september_2023.pdf',
                ).then();
              }}>
              {"WADA's Prohibited List"}
            </Text>
            {' for more information.'}
          </Text>
          <Components.WBClickableText
            text={'What does this mean?'}
            onPress={() => {
              navigation.navigate(Config.Routes.WhatDoesMean);
            }}
            textStyle={[
              styles.prescriptionLink,
              {color: Config.AppStyles.color.COLOR_PRIMARY},
            ]}
          />
          <Components.WBButton
            containerStyle={styles.buttonContainer}
            label={
              <Text>
                {'Apply for a '}
                <Text style={{fontWeight: 'bold'}}>{'TUE'}</Text>
              </Text>
            }
            onPress={() => {
              Linking.openURL(
                'https://www.ukad.org.uk/sites/default/files/2021-07/2106_Standard_TUE_Application_Form_v7.2.pdf',
              ).then();
            }}
          />
        </View>
      </View>
    );
  };
  const CautionProductView1 = () => {
    return (
      <View
        style={[
          styles.productPrescription,
          {borderColor: Config.AppStyles.color.COLOR_CAUTION},
        ]}>
        <FastImage
          style={styles.icon}
          source={Config.Images.icons.ic_caution2}
          resizeMode={FastImage.resizeMode.contain}
        />
        <View style={styles.productPrescriptionTextContainer}>
          <Text
            style={[
              styles.prescriptionTitle,
              {color: Config.AppStyles.color.COLOR_CAUTION},
            ]}>
            {productStatus}
          </Text>
          <Text
            style={[
              styles.prescriptionDescription,
              {color: Config.AppStyles.color.COLOR_CAUTION},
            ]}>
            {'This product contains ingredients that are '}
            <Text style={{fontWeight: '800', textDecorationLine: 'underline'}}>
              {'only permitted Out of Competition'}
            </Text>
            {', but banned '}{' '}
            <U>
              <B>in competition</B>
            </U>
            {
              ' in accordance with WADA’s Prohibited List for 2024. Consumption of this product may result in a positive doping test.'
            }
          </Text>
          <Text
            style={[
              styles.prescriptionLink,
              {
                color: Config.AppStyles.color.COLOR_CAUTION,
                textDecorationLine: 'none',
                fontWeight: '700',
              },
            ]}>
            {'Please visit '}
            <Text
              style={{
                ...styles.prescriptionLink,
                textDecorationLine: 'underline',
                fontWeight: '700',
                color: Config.AppStyles.color.COLOR_CAUTION,
              }}
              onPress={() => {
                Linking.openURL(
                  'https://www.wada-ama.org/sites/default/files/2023-09/2024list_en_final_22_september_2023.pdf',
                ).then();
              }}>
              {"WADA's Prohibited List. "}
            </Text>
            {' for more information.'}
          </Text>
          <Components.WBClickableText
            text={'What does this mean?'}
            onPress={() => {
              navigation.navigate(Config.Routes.WhatDoesMean);
            }}
            textStyle={[
              styles.prescriptionLink,
              {
                color: Config.AppStyles.color.COLOR_CAUTION,
                marginTop: Utils.normalize(10),
              },
            ]}
          />

          {data?.tue === 1 && (
            <Components.WBButton
              containerStyle={styles.buttonContainer}
              label={
                <Text>
                  {'Apply for a '}
                  <Text style={{fontWeight: 'bold'}}>{'TUE'}</Text>
                </Text>
              }
              onPress={() => {
                Linking.openURL(
                  'https://www.ukad.org.uk/sites/default/files/2021-07/2106_Standard_TUE_Application_Form_v7.2.pdf',
                ).then();
              }}
            />
          )}
        </View>
      </View>
    );
  };
  const CautionProductView2 = () => {
    return (
      <View
        style={[
          styles.productPrescription,
          {borderColor: Config.AppStyles.color.COLOR_CAUTION},
        ]}>
        <FastImage
          style={styles.icon}
          source={Config.Images.icons.ic_caution2}
          resizeMode={FastImage.resizeMode.contain}
        />
        <View style={styles.productPrescriptionTextContainer}>
          <Text
            style={[
              styles.prescriptionTitle,
              {color: Config.AppStyles.color.COLOR_CAUTION},
            ]}>
            {productStatus}
          </Text>
          <Text
            style={[
              styles.prescriptionDescription,
              {color: Config.AppStyles.color.COLOR_CAUTION},
            ]}>
            {'this product contains ingredients that are only permitted '}
            <U>
              <B>{'up to certain thresholds'}</B>
            </U>
            {' / '}
            <U>
              <B>{'via certain means of consumption'}</B>
            </U>
            {', in accordance with '}
            <B>{'‘exceptions’'}</B>
            {' on WADA’s Prohibited List for 2024.'}
          </Text>
          <Text
            style={[
              styles.prescriptionLink,
              {
                color: Config.AppStyles.color.COLOR_CAUTION,
                textDecorationLine: 'none',
                fontWeight: '700',
              },
            ]}>
            {'Please visit '}
            <Text
              style={{
                ...styles.prescriptionLink,
                textDecorationLine: 'underline',
                fontWeight: '700',
                color: Config.AppStyles.color.COLOR_CAUTION,
              }}
              onPress={() => {
                Linking.openURL(
                  'https://www.wada-ama.org/sites/default/files/2023-09/2024list_en_final_22_september_2023.pdf',
                ).then();
              }}>
              {"WADA's Prohibited List. "}
            </Text>
            {' for more information.'}
          </Text>
          <Components.WBClickableText
            text={'What does this mean?'}
            onPress={() => {
              navigation.navigate(Config.Routes.WhatDoesMean);
            }}
            textStyle={[
              styles.prescriptionLink,
              {
                color: Config.AppStyles.color.COLOR_CAUTION,
                marginTop: Utils.normalize(10),
              },
            ]}
          />

          {data?.tue === 1 && (
            <Components.WBButton
              containerStyle={styles.buttonContainer}
              label={
                <Text>
                  {'Apply for a '}
                  <Text style={{fontWeight: 'bold'}}>{'TUE'}</Text>
                </Text>
              }
              onPress={() => {
                Linking.openURL(
                  'https://www.ukad.org.uk/sites/default/files/2021-07/2106_Standard_TUE_Application_Form_v7.2.pdf',
                ).then();
              }}
            />
          )}
        </View>
      </View>
    );
  };
  const CautionProductView3 = () => {
    return (
      <View
        style={[
          styles.productPrescription,
          {borderColor: Config.AppStyles.color.COLOR_CAUTION},
        ]}>
        <FastImage
          style={styles.icon}
          source={Config.Images.icons.ic_caution2}
          resizeMode={FastImage.resizeMode.contain}
        />
        <View style={styles.productPrescriptionTextContainer}>
          <Text
            style={[
              styles.prescriptionTitle,
              {color: Config.AppStyles.color.COLOR_CAUTION},
            ]}>
            {productStatus}
          </Text>
          <Text
            style={[
              styles.prescriptionDescription,
              {color: Config.AppStyles.color.COLOR_CAUTION},
            ]}>
            {'his product is '}
            <B>
              <U>{'permitted both in and out of competition'}</U>
            </B>
            {', however, contains ingredients that are listed on '}
            <U>
              <B>{'WADA’s Monitoring Program'}</B>
            </U>
            {
              ', meaning it is under close observation and could be subject to future changes in status. For further information and guidance on consumption, visit WADA’s Monitoring Program and '
            }
            <Text
              style={{
                textDecorationLine: 'underline',
                color: Config.AppStyles.color.COLOR_CAUTION,
              }}
              onPress={() => {
                Linking.openURL(
                  'https://www.wada-ama.org/sites/default/files/2023-09/2024list_en_final_22_september_2023.pdf',
                ).then();
              }}>
              {"WADA's Prohibited List. "}
            </Text>
          </Text>
          <Components.WBClickableText
            text={'What does this mean?'}
            onPress={() => {
              navigation.navigate(Config.Routes.WhatDoesMean);
            }}
            textStyle={[
              styles.prescriptionLink,
              {
                color: Config.AppStyles.color.COLOR_CAUTION,
                marginTop: Utils.normalize(10),
              },
            ]}
          />

          {data?.tue === 1 && (
            <Components.WBButton
              containerStyle={styles.buttonContainer}
              label={
                <Text>
                  {'Apply for a '}
                  <Text style={{fontWeight: 'bold'}}>{'TUE'}</Text>
                </Text>
              }
              onPress={() => {
                Linking.openURL(
                  'https://www.ukad.org.uk/sites/default/files/2021-07/2106_Standard_TUE_Application_Form_v7.2.pdf',
                ).then(() => {});
              }}
            />
          )}
        </View>
      </View>
    );
  };

  const B = (props: any) => (
    <Text style={{fontWeight: '900'}}>{props.children}</Text>
  );
  const U = (props: any) => (
    <Text style={{textDecorationLine: 'underline'}}>{props.children}</Text>
  );
  return (
    <SafeAreaView style={styles.container}>
      <Components.WBHeader
        onBackPress={navigation.pop}
        showRightImage={true}
        rightButtonPress={() => navigation.navigate(Config.Routes.Profile)}
        title={t('PRODUCT_DETAILS')}
      />
      {/* Header close */}

      <ScrollView>
        <View style={styles.body}>
          {/*Product Image*/}
          <TouchableOpacity
            onPress={() => {
              if (canOpen) {
                setShowImageModal(true);
              }
            }}>
            <FastImage
              style={styles.productImage}
              source={productImage}
              resizeMode={FastImage.resizeMode.contain}
              onError={() => {
                setProductImage(Config.Images.images.image_placeholder);
                console.log('error');
              }}
              onLoad={e => {
                console.log(e);
              }}
            />
          </TouchableOpacity>

          {/*Prescription*/}
          <PrescriptionView />
          {/*Prescription close*/}

          <Text style={styles.productTitle}>{data?.name}</Text>
          <Text style={styles.productDescription}>
            {data?.ingredientString}
          </Text>
          {data?.dataSourceUrl && (
            <TouchableOpacity
              onPress={() => {
                visitWebsite(data?.dataSourceUrl);
              }}
              style={styles.linkRow}>
              <Text style={styles.productWebsite}>
                Visit the Product website
              </Text>
              <FastImage
                source={Config.Images.icons.ic_open}
                style={styles.linkIcon}
              />
            </TouchableOpacity>
          )}
          {data?.links?.length > 0 && (
            <Components.WBButton
              hideBG={data?.status !== 'safe'}
              containerStyle={
                data?.status === 'safe' ? styles.button : styles.button2
              }
              labelStyle={
                data?.status === 'safe' ? undefined : styles.button2Text
              }
              label={t('BUY_THIS_PRODUCT')}
              onPress={() => {
                let url;
                if (data?.dataSource && data?.dataSource === 'emc') {
                  url = 'https://www.medicines.org.uk' + data?.links?.[0]?.href;
                } else {
                  url = data?.links?.[0];
                }
                try {
                  Linking.openURL(url).then(() => {});
                } catch (error) {
                  console.log('error', error);
                }
              }}
            />
          )}
          <TouchableOpacity
            onPress={() => {
              searchOther();
            }}
            style={styles.linkRow}>
            <FastImage
              source={Config.Images.icons.ic_search2}
              style={styles.linkIcon2}
            />
            <Text style={styles.searchAnotherText}>
              {t('SEARCH_FOR_ANOTHER_PRODUCT')}
            </Text>
          </TouchableOpacity>
          <View style={{height: Utils.normalize(20)}} />
        </View>
      </ScrollView>
      <Components.ImageZoomModal
        images={images}
        showModal={showImageModal}
        onClose={() => setShowImageModal(false)}
      />
    </SafeAreaView>
  );
}
