import Toast, {
  ErrorToast,
  InfoToast,
  SuccessToast,
} from 'react-native-toast-message';
import {Platform, TouchableOpacity, View} from 'react-native';
import Utils from '~/utils';
import FastImage from 'react-native-fast-image';
import React from 'react';
import AppStyles from '~/config/styles.ts';
import {Images} from '~/config/images.ts';

export const toastConfig: any = {
  success: (props: any) => (
    <SuccessToast
      {...props}
      contentContainerStyle={{
        backgroundColor: AppStyles.color.COLOR_TOAST_SUCCESS_SECONDARY,
        alignItems: 'flex-end',
        justifyContent: 'flex-start',
        paddingTop:
          Platform.OS === 'ios' ? Utils.normalize(16) : Utils.normalize(12),
        borderRadius: Utils.normalize(6),
      }}
      style={{
        borderLeftColor: AppStyles.color.COLOR_TOAST_SUCCESS_PRIMARY,
        borderBottomRightRadius: Utils.normalize(10),
      }}
      renderLeadingIcon={() => (
        <View
          style={{
            backgroundColor: AppStyles.color.COLOR_TOAST_SUCCESS_SECONDARY,
            paddingTop: Utils.normalize(12),
            paddingLeft: Utils.normalize(12),
          }}>
          <FastImage
            source={Images.icons.ic_toast_success}
            style={{height: Utils.normalize(24), width: Utils.normalize(24)}}
          />
        </View>
      )}
    />
  ),
  error: (props: any) => (
    <ErrorToast
      {...props}
      text1NumberOfLines={3}
      contentContainerStyle={{
        backgroundColor: AppStyles.color.COLOR_TOAST_ERROR_SECONDARY,
        alignItems: 'flex-end',
      }}
      style={{
        borderLeftColor: AppStyles.color.COLOR_TOAST_ERROR_PRIMARY,
      }}
      renderLeadingIcon={() => (
        <View
          style={{
            backgroundColor: AppStyles.color.COLOR_TOAST_ERROR_SECONDARY,
            paddingLeft: Utils.normalize(12),
            justifyContent: 'center',
          }}>
          <FastImage
            source={Images.icons.ic_toast_error}
            style={{height: Utils.normalize(24), width: Utils.normalize(24)}}
          />
        </View>
      )}
      renderTrailingIcon={() => (
        <View
          style={{
            backgroundColor: AppStyles.color.COLOR_TOAST_ERROR_SECONDARY,
            paddingTop: Utils.normalize(10),
            paddingRight: Utils.normalize(10),
            borderTopRightRadius: Utils.normalize(5),
            borderBottomRightRadius: Utils.normalize(5),
          }}>
          <TouchableOpacity onPress={() => Toast.hide()}>
            <FastImage
              source={Images.icons.ic_close_red}
              style={{height: Utils.normalize(12), width: Utils.normalize(12)}}
            />
          </TouchableOpacity>
        </View>
      )}
    />
  ),
  warning: (props: any) => (
    <InfoToast
      {...props}
      contentContainerStyle={{
        backgroundColor: AppStyles.color.COLOR_TOAST_WARNING_SECONDARY,
        alignItems: 'flex-end',
        justifyContent: 'flex-start',
        paddingTop:
          Platform.OS === 'ios' ? Utils.normalize(16) : Utils.normalize(12),
        borderRadius: Utils.normalize(6),
      }}
      style={{
        borderLeftColor: AppStyles.color.COLOR_TOAST_WARNING_PRIMARY,
      }}
      renderLeadingIcon={() => (
        <View
          style={{
            backgroundColor: AppStyles.color.COLOR_TOAST_WARNING_SECONDARY,
            paddingTop: Utils.normalize(12),
            paddingLeft: Utils.normalize(12),
          }}>
          <FastImage
            source={Images.icons.ic_toast_warning}
            style={{height: Utils.normalize(24), width: Utils.normalize(24)}}
          />
        </View>
      )}
    />
  ),
  info: (props: any) => (
    <InfoToast
      {...props}
      contentContainerStyle={{
        backgroundColor: AppStyles.color.COLOR_TOAST_INFO_SECONDARY,
        alignItems: 'flex-end',
        justifyContent: 'flex-start',
        paddingTop:
          Platform.OS === 'ios' ? Utils.normalize(16) : Utils.normalize(12),
        borderRadius: Utils.normalize(6),
      }}
      style={{
        borderLeftColor: AppStyles.color.COLOR_TOAST_INFO_PRIMARY,
      }}
      renderLeadingIcon={() => (
        <View
          style={{
            backgroundColor: AppStyles.color.COLOR_TOAST_INFO_SECONDARY,
            paddingTop: Utils.normalize(12),
            paddingLeft: Utils.normalize(12),
          }}>
          <FastImage
            source={Images.icons.ic_toast_info}
            style={{height: Utils.normalize(24), width: Utils.normalize(24)}}
          />
        </View>
      )}
    />
  ),
};
