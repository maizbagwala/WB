import {PermissionsAndroid, Platform, View} from 'react-native';
import React, {useEffect} from 'react';
import {Settings} from 'react-native-fbsdk-next';
import messaging from '@react-native-firebase/messaging';
import AppAlertDialog from '~/components/AppAlertDialog';
import {useTranslation} from 'react-i18next';
import {onMessageReceived} from '~/utils/Notifee.ts';
import notifee, {EventType} from '@notifee/react-native';
import {useDispatch} from 'react-redux';
import Config from '~/config';
import {requestNotifications} from 'react-native-permissions';

export type Props = {
  children: JSX.Element[] | JSX.Element;
};
export default function AppManager({children}: Props) {
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const requestUserPermission = async () => {
    if (Platform.OS === 'android') {
      await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
      );
    }
    const authStatus = await messaging().requestPermission();
    console.log(authStatus);

    // enabled =
    //   authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
    //   authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    let settings = await requestNotifications(['alert', 'sound', 'badge']);
    console.log(settings);
    // enabled = settings.status === 'granted' || settings.status === 'limited';

    // if (enabled) {
    const FCM_TOKEN = await messaging().getToken();
    console.log('useEffect->USER FCM_TOKEN', FCM_TOKEN);
    dispatch({type: Config.ActionType.UPDATE_FCM, payload: FCM_TOKEN});
    // }
  };

  const showDialog = (notification: any) => {
    console.log(notification);
    AppAlertDialog.showMessage(
      notification.notification.title,
      notification.notification.body,
      null,
      t('OK'),
      () => {},
      null,
      null,
      false,
      true,
    );
  };

  useEffect(() => {
    //foreground state
    const unsubscribe = messaging().onMessage(async remoteMessage => {
      console.log('message arrived');
      onMessageReceived(remoteMessage, false);
    });

    notifee.onForegroundEvent(({type, detail}) => {
      if (type === EventType.PRESS && detail.notification) {
        console.log('notifee onForegroundEvent->type', type);
        console.log(
          'notifee onForegroundEvent->notification',
          JSON.stringify(detail.notification.data),
        );

        showDialog(detail);
      }
    });

    //click on notification from quit state
    messaging()
      .getInitialNotification()
      .then(remoteMessage => {
        if (remoteMessage) {
          showDialog(remoteMessage);
          console.log(
            'messaging->getInitialNotification->' +
              JSON.stringify(remoteMessage),
          );
        }
      });

    //click on notification from background state
    messaging().onNotificationOpenedApp(remoteMessage => {
      showDialog(remoteMessage);
      console.log(
        'messaging->onNotificationOpenedApp->' + JSON.stringify(remoteMessage),
      );
    });

    //on background state
    messaging().setBackgroundMessageHandler(async remoteMessage => {
      console.log('Message handled in the background!', remoteMessage);
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    Settings.initializeSDK();
    requestUserPermission();
  }, []);
  return <View style={styles.container}>{children}</View>;
}

const styles = {
  container: {flex: 1},
};
