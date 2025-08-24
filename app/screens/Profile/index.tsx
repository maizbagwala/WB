import {SafeAreaView, Text, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import {styles} from '~/screens/Profile/styles.ts';
import {Components} from '~/components';
import {useTranslation} from 'react-i18next';
import Config from '~/config';
import AppAlertDialog from '~/components/AppAlertDialog';
import {useDispatch, useSelector} from 'react-redux';
import {
  selectFaceIdStatus,
  selectSocialLoginStatus,
  selectUserData,
  selectUserEmail,
  selectUserEmailMarketing,
  selectUserName,
  selectUserType,
} from '~/store/reducer/authReducer.ts';
import {IAuthState} from '~/models/reducers/auth.ts';
import {useProfile} from '~/hooks/profile.ts';
import {useClient} from '~/services/client.ts';
import {IAPIBase} from '~/models/apiBase.ts';
import useAuth from '~/hooks/auth.ts';

export default function Profile({navigation}: {navigation: any; route: any}) {
  //state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [club, setClub] = useState('');
  const [userType, setUserType] = useState('');
  const [emailPreference, setEmailPreference] = useState(false);
  const [faceIdStatus, setFaceIdStatus] = useState(false);

  //selector
  const profileData: IAuthState = useSelector(selectUserData);
  const userName = useSelector(selectUserName);
  const userEmail = useSelector(selectUserEmail);
  const selectedFaceIdStatus = useSelector(selectFaceIdStatus);
  const selectedUserType = useSelector(selectUserType);
  const selectedEmailPreference: number | undefined = useSelector(
    selectUserEmailMarketing,
  );
  const selectedSocialLoginStatus: boolean | undefined = useSelector(
    selectSocialLoginStatus,
  );

  //custom hook

  const {getProfile} = useProfile();
  const {logout} = useAuth();
  const {post} = useClient();

  //const
  const {t} = useTranslation();
  const dispatch = useDispatch();

  //useEffects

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

    decryptProfileData();
  }, [userName, userEmail, profileData.club]);

  useEffect(() => {
    setEmailPreference(selectedEmailPreference === 1);
  }, [selectedEmailPreference]);

  useEffect(() => {
    getProfile(false).then();
    console.log(profileData.token);
  }, [profileData.token]);

  useEffect(() => {
    setFaceIdStatus(selectedFaceIdStatus);
  }, [selectedFaceIdStatus]);

  useEffect(() => {
    setUserType(selectedUserType);
  }, [selectedUserType]);

  const onLogout = () => {
    AppAlertDialog.showMessage(
      t('LOGOUT'),
      t('LOGOUT_TEXT'),
      Config.Images.icons.ic_logout,
      t('LOGOUT'),
      () => {
        logout();
      },
      t('CANCEL'),
      () => {},
      true,
      true,
    );
  };

  const onEditProfile = () => {
    navigation.navigate(Config.Routes.EditProfile);
  };

  const onDeletePress = () => {
    AppAlertDialog.showMessage(
      t('DELETE_ACCOUNT'),
      t('DELETE_TEXT'),
      Config.Images.icons.ic_delete,
      t('DELETE'),
      onDeleteAccount,
      t('CANCEL'),
      () => {},
      true,
      true,
    );
  };

  const onDeleteAccount = async () => {
    const res = await post<IAPIBase>(Config.ApiConfig.DELETE_ACCOUNT, {});
    if (res?.success) {
      dispatch({type: Config.ActionType.LOGOUT});
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Components.WBHeader
        rightText={'Logout'}
        onBackPress={navigation.goBack}
        rightButtonPress={onLogout}
      />
      <View style={styles.body}>
        <View style={styles.rowContainer}>
          <Text style={styles.title}>{t('PROFILE')}</Text>
        </View>
        <ProfileItems label={t('FULL_NAME') + ':'} value={name} />
        <ProfileItems label={t('EMAIL') + ':'} value={email} />
        <ProfileItems
          label={t('PRIMARY_SPORT') + ':'}
          value={profileData.sport ? profileData.sport.name : ''}
        />
        <ProfileItems label={t('USER_TYPE') + ':'} value={userType} />
        <ProfileItems label={t('CLUB_NAME') + ':'} value={club} />
        <ProfileItems
          label={t('FACE_ID_LOGIN') + ':'}
          value={faceIdStatus ? 'Yes' : 'No'}
        />
        <ProfileItems
          label={t('MARKETING_PREFERENCE') + ':'}
          value={emailPreference ? 'Yes' : 'No'}
        />
        <Components.WBButton
          hideBG={true}
          containerStyle={styles.button}
          labelStyle={styles.buttonText}
          label={t('EDIT_PROFILE')}
          onPress={onEditProfile}
        />
        {!selectedSocialLoginStatus && (
          <Components.WBClickableText
            text={t('CHANGE_PASSWORD')}
            onPress={() => {
              navigation.navigate(Config.Routes.ChangePassword);
            }}
            style={styles.changePassword}
          />
        )}
        <View style={styles.flex1} />
        <Components.WBButton
          containerStyle={styles.deleteButton}
          label={t('DELETE_ACCOUNT')}
          onPress={onDeletePress}
        />
      </View>
    </SafeAreaView>
  );
}

interface profileItemProps {
  label: string;
  value: string;
}

const ProfileItems = (props: profileItemProps) => (
  <View style={styles.profileItemContainer}>
    <Text style={styles.profileItemLabel}>{props.label}</Text>
    <Text style={styles.profileItemValue}>{props.value}</Text>
  </View>
);
