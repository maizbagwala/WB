import {
  Platform,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {styles} from '~/screens/Home/styles.ts';
import {Components} from '~/components';
import {useTranslation} from 'react-i18next';
import FastImage from 'react-native-fast-image';
import Config from '~/config';
import Utils from '~/utils';
import {PERMISSIONS, RESULTS} from 'react-native-permissions';
import {showPermissionSettingPopup} from '~/utils/permissionSettingPopup.ts';
import {useDispatch, useSelector} from 'react-redux';
import {
  selectFaceIdStatus,
  selectFcm,
  selectUserName,
  selectUserSport,
} from '~/store/reducer/authReducer.ts';
import {useBiometricLock} from '~/hooks/biometricLock.ts';
import {useProfile} from '~/hooks/profile.ts';
import Hooks from '~/hooks';
import {commonStyles} from '~/screens/common/styles.ts';
import {useClient} from '~/services/client.ts';

export default function Home({navigation}: {navigation: any}) {
  //state
  const [sport, setSport] = useState('');
  const [sportImage, setSportImage] = useState<any>();
  const [name, setName] = useState('');

  //selector
  const selectSport = useSelector(selectUserSport);
  const selectName = useSelector(selectUserName);
  const selectedFaceIdStatus = useSelector(selectFaceIdStatus);
  const selectedFcm = useSelector(selectFcm);

  //const
  const {t} = useTranslation();
  const dispatch = useDispatch();

  //custom hooks
  const {authenticateLogin, checkDeviceBiometricStatus} = useBiometricLock();
  const {getProfile} = useProfile();
  const {put} = useClient();

  //use effect
  useEffect(() => {
    const image = {uri: Config.ApiConfig.BASE_IMAGE_URL + selectSport?.image};
    setSportImage(image);
    setSport(selectSport);
  }, [selectSport]);

  useEffect(() => {
    const decryptProfileData = async () => {
      const dName = await Config.EncryptionDecryption.decryptByText(
        selectName ?? '',
      );
      setName(dName.split(' ')[0]);
    };

    decryptProfileData();
  }, [selectName]);

  useEffect(() => {
    getProfile(false).then();
    updateFcm().then();
  }, []);

  const updateFcm = async () => {
    const obj = {
      fcm: selectedFcm,
    };
    const a = await put(Config.ApiConfig.FCM, obj, false);
    console.log('response', a);
  };

  const handleBiometricAuth = () => {
    checkDeviceBiometricStatus()
      .then(r => {
        console.log(r);
        if (selectedFaceIdStatus) {
          authenticateLogin(() => {
            navigation.pop();
          });
          navigation.navigate(Config.Routes.AuthenticationRequired);
        }
      })
      .catch(e => {
        console.log('home biometric issue', e);
        if (
          e.name === 'FingerprintScannerNotEnrolled' ||
          e.name === 'PasscodeNotSet'
        ) {
          dispatch({
            type: Config.ActionType.FACE_ID_STATUS_UPDATE,
            payload: false,
          });
        }
      });
  };

  Hooks.useOnResume(() => {
    console.log('resume');
    handleBiometricAuth();
  });
  useEffect(() => {
    handleBiometricAuth();
  }, []);

  const onScanBarcode = async () => {
    if (await checkCameraPermission()) {
      navigation.navigate(Config.Routes.Barcode);
    }
    // navigation.navigate('ScannedProduct');
  };

  const onSavedSearches = async () => {
    navigation.navigate(Config.Routes.SavedSearches);
  };

  const onSearchProduct = () => {
    navigation.navigate(Config.Routes.SearchProduct);
    // navigation.navigate(Config.Routes.ProductNotFound);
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
  const alignCenter: any = {
    alignSelf: 'center',
  };

  return (
    <SafeAreaView style={styles.container}>
      <Components.WBHeader
        hideBack={true}
        showRightImage={true}
        homeNavigation={false}
        leftText={t('HELLO_USER_NAME', {name})}
        rightButtonPress={() => {
          console.log('clicked');
          navigation.navigate(Config.Routes.Profile);
        }}
      />
      <View style={styles.body}>
        <View style={styles.bodyContainer}>
          <Text numberOfLines={1} style={styles.getStarted}>
            {t('GET_STARTED')}
          </Text>
          {selectSport?.image ? (
            <FastImage
              source={sportImage}
              style={styles.image}
              resizeMode={FastImage.resizeMode.contain}
              onError={() => {}}
            />
          ) : (
            <Text style={styles.sportText}>{selectSport?.name}</Text>
          )}
          <Components.WBButton
            containerStyle={styles.scanButton}
            label={t('SCAN_BARCODE')}
            onPress={onScanBarcode}
          />
          <Text
            style={{
              ...styles.text,
              ...alignCenter,
            }}>
            {t('OR')}
          </Text>
          <TouchableOpacity
            style={styles.searchButton}
            onPress={onSearchProduct}>
            <FastImage
              style={styles.searchIcon}
              source={Config.Images.icons.ic_search}
              resizeMode={FastImage.resizeMode.contain}
            />
            <Text style={styles.searchButtonText}>
              {t('ENTER_PRODUCT_NAME')}
            </Text>
          </TouchableOpacity>
          <Components.WBClickableText
            style={styles.historyButton}
            iconStyle={styles.historyIcon}
            textStyle={styles.historyText}
            leftIcon={Config.Images.icons.ic_history}
            text={t('HISTORY')}
            onPress={onSavedSearches}
          />
        </View>
        <View style={commonStyles.flex1} />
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
      </View>
    </SafeAreaView>
  );
}
