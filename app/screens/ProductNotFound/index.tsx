import {
  Modal,
  Platform,
  SafeAreaView,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import React, {useEffect, useRef} from 'react';
import {styles} from '~/screens/ProductNotFound/styles.ts';
import {Components} from '~/components';
import {useTranslation} from 'react-i18next';
import Config from '~/config';
import SimpleReactValidator from 'simple-react-validator';
import Utils from '~/utils';
import {useClient} from '~/services/client.ts';
import {IAPIBase} from '~/models/apiBase.ts';
import {LoaderScreenType} from '~/screens/common/LoaderScreen.tsx';
import {useSelector} from 'react-redux';
import {selectUserEmail} from '~/store/reducer/authReducer.ts';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import AppLoader from '~/components/AppLoader';
import FastImage from 'react-native-fast-image';
import ImagePicker from 'react-native-image-crop-picker';

export default function ProductNotFound({
  navigation,
  route,
}: {
  navigation: any;
  route: any;
}) {
  const {t} = useTranslation();
  const [name, setName] = React.useState('');
  const [brand, setBrand] = React.useState('');
  const [barcodeNo, setBarcodeNo] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [showChooseModal, setShowChooseModal] = React.useState<boolean>(false);
  const [uploadValue, setUploadValue] = React.useState<string | undefined>(
    undefined,
  );
  const [fileData, setFileData] = React.useState<any>(undefined);
  const validator = useRef<SimpleReactValidator>(new SimpleReactValidator());

  const userEmail = useSelector(selectUserEmail);
  const {post} = useClient();

  //use effects
  useEffect(() => {
    const decryptProfileData = async () => {
      const dEmail = await Config.EncryptionDecryption.decryptByText(
        userEmail ?? '',
      );

      setEmail(dEmail);
    };

    decryptProfileData();
  }, [userEmail]);

  useEffect(() => {
    setBarcodeNo(route.params?.barcode ?? '');
  }, [route.params?.barcode]);

  const onSubmit = async () => {
    validator.current.message(t('NAME_OF_PRODUCT'), name.trim(), 'required');
    validator.current.message(t('BRAND'), brand.trim(), 'required');
    validator.current.message(t('YOUR_EMAIL'), email.trim(), 'required|email');

    if (!Utils.isAllFieldValid(validator.current)) {
      return;
    }
    const data: any = {
      name: name,
      email: email,
      brand: brand,
    };
    if (barcodeNo) {
      data.barcode_no = barcodeNo;
    }
    const formData = new FormData();
    formData.append(
      'data',
      Config.EncryptionDecryption.encrypt(JSON.stringify(data)),
    );
    if (fileData && fileData?.path) {
      formData.append('file', {
        uri: fileData?.path ?? '',
        type: fileData.mime,
        name: fileData.imageFile?.filename ?? 'image',
      });
    }

    AppLoader.show(t('CHECKING_FOR_THIS_PRODUCT'), true);
    const res = await post<IAPIBase>(
      Config.ApiConfig.PRODUCT_NOT_FOUND,
      formData,
      false,
      undefined,
      true,
    );
    console.log('my res', res);
    if (res && res.success) {
      navigation.navigate(Config.Routes.LoaderScreen, {
        type: LoaderScreenType.SUBMIT_PRODUCT,
      });
    }
    AppLoader.hide();
  };
  return (
    <SafeAreaView style={styles.container}>
      <Components.WBHeader
        onBackPress={navigation.pop}
        showRightImage={true}
        rightButtonPress={() => navigation.navigate(Config.Routes.Profile)}
      />
      <KeyboardAwareScrollView style={styles.container}>
        <View style={styles.body}>
          <Text style={styles.text1}>{t('PRODUCT_NOT_FOUND')}</Text>
          <FastImage
            style={styles.image}
            source={Config.Images.images.climate}
            resizeMode={FastImage.resizeMode.contain}
          />
          <Text style={styles.text2}>
            <Text style={[styles.text2, styles.bold]}>
              {t('PRODUCT_NOT_FOUND_TEXT1_1')}
            </Text>
            {t('PRODUCT_NOT_FOUND_TEXT1_2')}
          </Text>
          {/*<Text style={styles.text3}>{t('PRODUCT_NOT_FOUND_TEXT2')}</Text>*/}

          <Components.WBInput
            value={name}
            onchange={(text: string) => {
              setName(text);
            }}
            containerStyle={styles.marginInput}
            placeholder={t('NAME_OF_PRODUCT_PLACEHOLDER')}
            label={t('NAME_OF_PRODUCT')}
            returnKeyType={'next'}
          />
          <Components.WBInput
            value={brand}
            onchange={(text: string) => {
              setBrand(text);
            }}
            containerStyle={styles.marginInput}
            placeholder={t('BRAND_PLACEHOLDER')}
            label={t('BRAND')}
          />
          <Components.WBInput
            value={barcodeNo}
            onchange={(text: string) => {
              setBarcodeNo(text);
            }}
            containerStyle={styles.marginInput}
            placeholder={t('BARCODE_PLACEHOLDER')}
            label={t('BARCODE')}
            inputMode={'numeric'}
          />
          <UploadPhotoComponent
            label={t('UPLOAD_PHOTO_PRODUCT')}
            value={uploadValue}
            onClick={() => {
              setShowChooseModal(true);
            }}
            onClear={() => {
              setUploadValue(undefined);
              setFileData(undefined);
            }}
          />
          <Components.WBInput
            value={email}
            onchange={(text: string) => {
              setEmail(text);
            }}
            containerStyle={styles.marginInput}
            placeholder={t('EMAIL_PLACEHOLDER')}
            label={t('YOUR_EMAIL')}
            isDisabled={true}
          />
        </View>
      </KeyboardAwareScrollView>
      <Components.WBButton
        onPress={() => onSubmit()}
        label={t('CHECK_PRODUCTS')}
        containerStyle={styles.button}
      />
      {Platform.OS === 'android' && (
        <View style={{height: Utils.normalize(10)}} />
      )}
      <Modal
        visible={showChooseModal}
        transparent={true}
        onRequestClose={() => {
          setShowChooseModal(false);
        }}>
        {/*modal to choose photo from gallery or camera*/}
        <TouchableWithoutFeedback onPress={() => setShowChooseModal(false)}>
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <TouchableOpacity
                style={styles.modalCloseButton}
                onPress={() => setShowChooseModal(false)}>
                <FastImage
                  source={Config.Images.icons.ic_close_red}
                  style={styles.modalCloseButtonImage}
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.modalOption}
                onPress={async () => {
                  ImagePicker.openCamera({
                    width: 300,
                    height: 300,
                    cropping: true,
                    includeBase64: true,
                  }).then(image => {
                    setFileData(image);
                    const base64 = image.data;
                    const base64String = `data:image/jpeg;base64,${base64}`;
                    // console.log('base64String', base64String);
                    console.log('filename', image.filename);
                    console.log('filename', image);
                    setUploadValue(image.path.split('/').pop());
                    // setUploadValue(base64String);
                    setShowChooseModal(false);
                  });
                }}>
                <FastImage
                  source={Config.Images.icons.ic_camera2}
                  style={styles.modalIcon}
                  resizeMode={FastImage.resizeMode.contain}
                />
                <Text style={styles.modalText}>{t('TAKE_PHOTO')}</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.modalOption}
                onPress={() => {
                  ImagePicker.openPicker({
                    width: 300,
                    height: 300,
                    cropping: true,
                    includeBase64: true,
                  }).then(image => {
                    setFileData(image);
                    const base64 = image.data;
                    const base64String = `data:image/jpeg;base64,${base64}`;
                    // console.log('base64String', base64String);
                    console.log('filename', image.filename);
                    console.log('filename', image);
                    setUploadValue(image.path.split('/').pop());
                    // setUploadValue(base64String);
                    setShowChooseModal(false);
                  });
                }}>
                <FastImage
                  source={Config.Images.icons.ic_gallery}
                  style={styles.modalIcon}
                  resizeMode={FastImage.resizeMode.contain}
                />
                <Text style={styles.modalText}>{t('CHOOSE_FROM_GALLERY')}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </SafeAreaView>
  );
}

const UploadPhotoComponent = ({
  label,
  value,
  onClick,
  onClear,
}: {
  label: string;
  value?: string;
  onClick: () => void;
  onClear: () => void;
}) => {
  const {t} = useTranslation();
  const onPress = () => {
    onClick();
  };

  return (
    <View style={[styles.container, styles.marginInput]}>
      <Text style={styles.uploadLabel}>{label}</Text>
      <View style={styles.uploadInputContainer}>
        <View style={styles.uploadTextView}>
          <Text style={[styles.uploadText, !value && styles.placeholderText]}>
            {value ?? t('UPLOAD_PHOTO_PRODUCT_PLACEHOLDER')}
          </Text>
        </View>
        {value ? (
          <TouchableOpacity
            onPress={onClear}
            style={styles.uploadButtonContainer}>
            <FastImage
              source={Config.Images.icons.ic_close_red}
              style={styles.uploadButtonIcon}
              resizeMode={FastImage.resizeMode.contain}
            />
          </TouchableOpacity>
        ) : (
          <Text onPress={onPress} style={styles.uploadButton}>
            {t('UPLOAD')}
          </Text>
        )}
      </View>
    </View>
  );
};
