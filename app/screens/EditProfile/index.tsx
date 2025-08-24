import {
  Platform,
  SafeAreaView,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import {styles} from '~/screens/EditProfile/styles.ts';
import {Components} from '~/components';
import {useTranslation} from 'react-i18next';
import Config from '~/config';
import Utils from '~/utils';
import {IAuthState} from '~/models/reducers/auth.ts';
import {useDispatch, useSelector} from 'react-redux';
import {
  selectFaceIdStatus,
  selectUserActivationCode,
  selectUserData,
  selectUserEmail,
  selectUserEmailMarketing,
  selectUserName,
  selectUserType,
} from '~/store/reducer/authReducer.ts';
import SimpleReactValidator from 'simple-react-validator';
import {useClient} from '~/services/client.ts';
import {IAPIBase} from '~/models/apiBase.ts';
import {useProfile} from '~/hooks/profile.ts';
import {LoaderScreenType} from '~/screens/common/LoaderScreen.tsx';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {IDropdownRef} from 'react-native-element-dropdown';

interface Props {
  navigation: any;
  route: any;
}

export default function EditProfile({navigation}: Props) {
  //state
  const [_, setFaceIDLogin] = useState(false);
  const [emailMarketingPreferences, setEmailMarketingPreferences] =
    useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [sport, setSport] = useState('');
  const [sportId, setSportId] = React.useState('');
  const [activationCode, setActivationCode] = useState('');
  const [club, setClub] = useState('');
  const [userType, setUserType] = useState('');
  const [userTypeList, setUserTypeList] = useState<any>([]);

  //selector
  const profileData: IAuthState = useSelector(selectUserData);
  const userName = useSelector(selectUserName);
  const userEmail = useSelector(selectUserEmail);
  const selectedFaceIdStatus = useSelector(selectFaceIdStatus);
  const userActivationCode = useSelector(selectUserActivationCode);
  const selectedUserType = useSelector(selectUserType);
  const selectedEmailPreference: number | undefined = useSelector(
    selectUserEmailMarketing,
  );

  //ref
  const refName = useRef<TextInput>();
  const userTypeRef = useRef<IDropdownRef>(null);

  //const
  const {t} = useTranslation();
  const validator = useRef<SimpleReactValidator>(new SimpleReactValidator());
  const dispatch = useDispatch();

  //custom hooks
  const {getProfile} = useProfile();
  const {put, get} = useClient();

  //use effects
  useEffect(() => {
    const decryptProfileData = async () => {
      const dName = await Config.EncryptionDecryption.decryptByText(
        userName ?? '',
      );
      const dEmail = await Config.EncryptionDecryption.decryptByText(
        userEmail ?? '',
      );
      const dClub = await Config.EncryptionDecryption.decryptByText(
        profileData.club ? profileData.club.name : '',
      );
      setName(dName);
      setEmail(dEmail);
      setClub(dClub);
    };

    decryptProfileData().then();
  }, [userName, userEmail, profileData.club]);

  useEffect(() => {
    setSport(profileData.sport ? profileData.sport.name : '');
    setSportId(profileData.sport ? profileData.sport.id : '');
    setActivationCode(userActivationCode ?? '');
    setFaceIDLogin(selectedFaceIdStatus);
    setEmailMarketingPreferences(selectedEmailPreference === 1);
    setUserType(selectedUserType);
  }, [
    userActivationCode,
    selectedFaceIdStatus,
    selectedEmailPreference,
    profileData.sport,
    selectedUserType,
  ]);

  useEffect(() => {
    const getUserType = async () => {
      const res = await get<IAPIBase>(Config.ApiConfig.USER_TYPE);
      if (res?.success) {
        const list = res.data.data as Array<string>;
        console.log(res?.data.data);
        const tempList = [];
        for (const listKey of list) {
          console.log(listKey);
          tempList.push({name: listKey});
        }
        setUserTypeList(tempList);
      }
    };
    getUserType();
  }, []);

  const onSave = async () => {
    validator.current.message(t('EMAIL'), email.trim(), 'required|email');
    validator.current.message(t('NAME'), name.trim(), 'required');
    validator.current.message(t('SPORT'), sport.trim(), 'required');
    validator.current.message(t('YOUR_USER_TYPE'), userType.trim(), 'required');
    validator.current.message(
      t('ACTIVATION_CODE'),
      activationCode.trim(),
      'required',
    );

    if (!Utils.isAllFieldValid(validator.current)) {
      return;
    }

    const data = {
      name: name,
      email: email,
      sport: sport,
      sport_id: sportId,
      user_type: userType,
      email_marketing: emailMarketingPreferences ? 1 : 0,
      activation_code: activationCode,
    };

    const res = await put<IAPIBase>(Config.ApiConfig.PROFILE, data);
    if (res?.success) {
      navigation.pop();
      navigation.navigate(Config.Routes.LoaderScreen, {
        type: LoaderScreenType.EDIT_PROFILE,
      });
      await getProfile();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Components.WBHeader
        title={t('EDIT_PROFILE')}
        onBackPress={navigation.pop}
        rightButtonPress={navigation.pop}
      />

      <KeyboardAwareScrollView style={styles.body}>
        <Components.WBInput
          value={name}
          inputRef={refName}
          onchange={(text: string) => setName(text)}
          placeholder={t('YOUR_NAME_PLACEHOLDER')}
          label={t('YOUR_NAME')}
          containerStyle={styles.inputMargin}
        />
        <Components.WBInput
          value={email}
          onchange={(text: string) => setEmail(text)}
          placeholder={t('EMAIL_PLACEHOLDER')}
          label={t('YOUR_EMAIL')}
          containerStyle={styles.inputMargin}
        />

        <Components.WBInput
          value={sport}
          onchange={(text: string) => setSport(text)}
          placeholder={t('YOUR_SPORT_PLACEHOLDER')}
          label={t('YOUR_SPORT')}
          isDisabled={true}
          containerStyle={styles.inputMargin}
          rightIcon={Config.Images.icons.ic_dropdown_right}
          onPress={() =>
            navigation.navigate(Config.Routes.SelectSport, {
              value: sport,
              callback: (text: any, id: any) => {
                console.log('clicked', text, id);
                setSport(text);
                setSportId(id);
              },
            })
          }
        />

        <Components.WBInput
          inputRef={userTypeRef}
          value={userType}
          onchange={(text: string) => setUserType(text)}
          rightIcon={Config.Images.icons.ic_dropdown}
          placeholder={t('SELECT_USER_TYPE')}
          label={t('YOUR_USER_TYPE')}
          isDropDown={true}
          dropdownData={userTypeList}
          onDropdownChange={(text: any) => setUserType(text.name)}
          containerStyle={styles.inputMargin}
          searchPlaceholder={t('SEARCH_USER_TYPE')}
        />

        <Components.WBInput
          value={activationCode}
          onchange={(text: string) => setActivationCode(text)}
          placeholder={t('ACTIVATION_CODE_PLACEHOLDER')}
          label={t('ACTIVATION_CODE')}
          containerStyle={styles.inputMargin}
          autoCapitalize={true}
        />
        <Components.WBInput
          value={club}
          onchange={(text: string) => setClub(text)}
          isDisabled={true}
          label={t('CLUB_NAME')}
          containerStyle={styles.inputMargin}
        />
        <View style={{...styles.rowContainer, marginTop: Utils.normalize(24)}}>
          <Text style={styles.rowItemText}>
            {Platform.OS === 'ios'
              ? t('FACE_ID_LOGIN')
              : t('FACE_ID_LOGIN_ANDROID')}
          </Text>
          <Switch
            onChange={v => {
              if (v.nativeEvent.value) {
                navigation.navigate(Config.Routes.EnableFaceId);
              } else {
                dispatch({
                  type: Config.ActionType.FACE_ID_STATUS_UPDATE,
                  payload: false,
                });
              }
            }}
            trackColor={
              Platform.OS === 'ios'
                ? {
                    true: Config.AppStyles.color.COLOR_PRIMARY,
                    false: Config.AppStyles.color.COLOR_PRIMARY,
                  }
                : undefined
            }
            thumbColor={
              Platform.OS === 'android'
                ? Config.AppStyles.color.COLOR_PRIMARY
                : undefined
            }
            style={styles.rowItemSwitch}
            value={selectedFaceIdStatus}
          />
        </View>
        <View style={{...styles.rowContainer, marginTop: Utils.normalize(28)}}>
          <Text style={styles.rowItemText}>
            {t('EMAIL_MARKETING_PREFERENCE')}
          </Text>
          <Switch
            onChange={v => {
              setEmailMarketingPreferences(v.nativeEvent.value);
            }}
            trackColor={
              Platform.OS === 'ios'
                ? {
                    true: Config.AppStyles.color.COLOR_PRIMARY,
                    false: Config.AppStyles.color.COLOR_PRIMARY,
                  }
                : undefined
            }
            style={styles.rowItemSwitch}
            value={emailMarketingPreferences}
            thumbColor={
              Platform.OS === 'android'
                ? Config.AppStyles.color.COLOR_PRIMARY
                : undefined
            }
          />
        </View>
        <Components.WBButton
          containerStyle={{marginTop: Utils.normalize(34)}}
          label={t('SAVE')}
          onPress={onSave}
        />
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
}
