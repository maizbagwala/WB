import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import React, {useState} from 'react';
import Config from '~/config';
import Utils from '~/utils';
import FastImage from 'react-native-fast-image';
import {Dropdown, IDropdownRef} from 'react-native-element-dropdown';

interface Props {
  inputRef?: any;
  containerStyle?: ViewStyle;
  placeholder?: string;
  searchPlaceholder?: string;
  label?: string;
  isPassword?: boolean;
  rightIcon?: object;
  isDisabled?: boolean;
  showSearchIcon?: boolean;
  onchange: Function;
  value?: string;
  returnKeyType?: any;
  onSubmit?: Function;
  isDropDown?: boolean;
  dropdownData?: any[] | undefined;
  onDropdownChange?: Function;
  dropdownPosition?: 'auto' | 'top' | 'bottom' | undefined;
  onPress?: Function;
  inputAccessory?: string;
  onFocus?: Function;
  autoCapitalize?: boolean;
  inputMode?: 'numeric' | undefined;
}

export default function WBInput(props: Props) {
  const [showPassword, setShowPassword] = useState(false);
  const [position, setPosition] = useState<
    'auto' | 'top' | 'bottom' | undefined
  >('bottom');

  const inputContainerStyle = {
    paddingRight:
      (props.isPassword || props.rightIcon) && !props.isDropDown
        ? Utils.normalize(14)
        : Utils.normalize(0),
  };

  const value =
    props.value && props.value.length > 0 ? props.value : props.placeholder;

  return (
    <View style={[styles.container, props.containerStyle]}>
      {props.label && <Text style={styles.label}>{props.label}</Text>}
      <TouchableOpacity
        onPress={() => {
          if (props.isDropDown) {
            (props.inputRef?.current as IDropdownRef)?.open();
          }
          props.onPress && props.onPress();
        }}
        style={{...styles.inputContainer, ...inputContainerStyle}}>
        {props.showSearchIcon && (
          <FastImage
            source={Config.Images.icons.ic_search}
            style={styles.leftImage}
            resizeMode={FastImage.resizeMode.contain}
          />
        )}
        {!props.isDropDown ? (
          props.isDisabled ? (
            <View style={styles.textView}>
              <Text style={styles.text}>{value}</Text>
            </View>
          ) : (
            <TextInput
              value={props.value}
              onChangeText={text => props.onchange(text)}
              ref={props.inputRef}
              editable={!props.isDisabled}
              placeholderTextColor={Config.AppStyles.color.COLOR_INPUT_HINT}
              placeholder={props.placeholder}
              style={styles.input}
              secureTextEntry={showPassword}
              inputAccessoryViewID={props.inputAccessory}
              autoCapitalize={props.autoCapitalize ? 'characters' : 'none'}
              autoCorrect={false}
              returnKeyType={props.returnKeyType}
              inputMode={props.inputMode}
              onSubmitEditing={e =>
                props.onSubmit && props.onSubmit(e.nativeEvent.text)
              }
            />
          )
        ) : (
          <Dropdown
            ref={props.inputRef}
            value={props.value}
            style={styles.input}
            data={props.dropdownData ?? []}
            itemContainerStyle={styles.itemContainer}
            itemTextStyle={styles.dropdownText}
            selectedTextStyle={styles.dropdownText}
            search={true}
            keyboardAvoiding={true}
            labelField="name"
            valueField="name"
            placeholder={props.placeholder}
            searchPlaceholder={props.searchPlaceholder}
            dropdownPosition={position}
            onBlur={() => {
              setPosition('auto');
            }}
            onChangeText={() => {
              setPosition('top');
            }}
            renderRightIcon={() => (
              <FastImage
                source={props.rightIcon}
                style={styles.dropdownIcon}
                resizeMode={FastImage.resizeMode.contain}
              />
            )}
            onChange={item => {
              props.onDropdownChange && props.onDropdownChange(item);
            }}
            onFocus={() => {
              props.onFocus?.();
            }}
          />
        )}
        {props.isPassword && (
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            style={styles.rightButton}>
            <FastImage
              source={
                showPassword
                  ? Config.Images.icons.ic_eye_open
                  : Config.Images.icons.ic_eye_close
              }
              style={styles.rightImage}
              resizeMode={FastImage.resizeMode.contain}
            />
          </TouchableOpacity>
        )}
        {props.rightIcon && !props.isDropDown && (
          <View style={styles.dropdownIconContainer}>
            <FastImage
              source={props.rightIcon}
              style={styles.dropdownIcon}
              resizeMode={FastImage.resizeMode.contain}
            />
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {},
  inputContainer: {
    flexDirection: 'row',
    backgroundColor: Config.AppStyles.color.COLOR_INPUT_BG,
    borderRadius: Utils.normalize(8),
  },
  rightButton: {
    alignSelf: 'center',
  },
  rightImage: {
    width: Utils.normalize(27),
    height: Utils.normalize(27),
  },
  leftImage: {
    width: Utils.normalize(17.666666667),
    height: Utils.normalize(17.666666667),
    alignSelf: 'center',
    marginLeft: Utils.normalize(16),
  },
  dropdownIcon: {
    width: Utils.normalize(12),
    height: Utils.normalize(12),
  },
  dropdownIconContainer: {
    width: Utils.normalize(24),
    height: Utils.normalize(24),
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontSize: Utils.normalize(17),
    fontWeight: '400',
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
    marginBottom: Utils.normalize(10),
  },
  input: {
    flex: 1,
    height: Utils.normalize(44),
    borderRadius: Utils.normalize(8),
    paddingHorizontal: Utils.normalize(16),
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
    paddingVertical: Utils.normalize(2),
  },
  dropdownText: {
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    tintColor: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
  },
  text: {
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
    borderRadius: Utils.normalize(8),
    paddingHorizontal: Utils.normalize(16),
  },
  textView: {
    height: Utils.normalize(44),
    justifyContent: 'center',
    flex: 1,
  },
  itemContainer: {
    paddingVertical: 8,
    borderBottomColor: Config.AppStyles.color.COLOR_LIGHT_GRAY,
    borderBottomWidth: 1,
  },
});
