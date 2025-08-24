import notifee, {AndroidImportance} from '@notifee/react-native';
import {Platform} from 'react-native';

export const onMessageReceived = async (
  message: any,
  fromBackground: boolean,
) => {
  console.log('ON MESSAGE=>', JSON.stringify(message));
  console.log('ON MESSAGE fromBackground=>', fromBackground);

  if (fromBackground) {
    //NO NEED TO HANDLE POST NOTIFICATION FROM BACKGROUND
    console.log(
      'ON MESSAGE=>NO NEED TO HANDLE POST NOTIFICATION FROM BACKGROUND',
      fromBackground,
    );
    return;
  }
  manageGeneralNotification(message);
};

const manageGeneralNotification = async (message: any) => {
  //Get data from notification
  const {body, title} = message.notification;
  // const { image } = message.data;

  const channelId = 'general_id';
  const channelName = 'General';
  const channelDescription = 'General Notifications';

  //FOR IOS
  if (Platform.OS === 'ios') {
    //Not supported in library so we need to remove it
    if (
      message.contentAvailable !== undefined &&
      message.contentAvailable !== null
    ) {
      delete message.contentAvailable;
    }

    if (
      message.mutableContent !== undefined &&
      message.mutableContent !== null
    ) {
      delete message.mutableContent;
    }

    // let attachments = [];
    // if (image) {
    //   attachments.push({
    //     url: image,
    //   });
    // }

    await notifee.displayNotification({
      title: title,
      body: body,
      data: message,
      ios: {
        categoryId: channelId,
        threadId: channelId,
        badgeCount: 0,
        // attachments: attachments,
      },
    });
  }

  //FOR ANDROID
  if (Platform.OS === 'android') {
    await notifee.createChannel({
      id: channelId,
      name: channelName,
      description: channelDescription,
      vibration: true,
      vibrationPattern: [300, 500],
      sound: 'default',
      importance: AndroidImportance.HIGH,
    });

    let androidNotification = {
      channelId,
      smallIcon: 'ic_launcher',
      pressAction: {
        id: 'default',
      },
    };

    // if (image) {
    //   androidNotification.largeIcon = image;
    //   androidNotification.style = {
    //     picture: image,
    //     largeIcon: null,
    //     type: AndroidStyle.BIGPICTURE,
    //   };
    // }

    await notifee.displayNotification({
      title: title,
      body: body,
      data: message,
      android: androidNotification,
      ios: {
        categoryId: channelId,
      },
    });
  }
};
