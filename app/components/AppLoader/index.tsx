import React from 'react';
import {
  ActivityIndicator,
  Platform,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import AppLoaderManager from '~/components/AppLoader/AppLoaderManager';
import Config from '~/config';
import Utils from '~/utils';
import LoaderKit from 'react-native-loader-kit';

//App modules

type AppLoaderState = {
  loading: boolean;
  message: string;
  fullscreen: boolean;
};

class AppLoader extends React.Component {
  state: AppLoaderState = {
    loading: false,
    message: '',
    fullscreen: false,
  };

  componentDidMount() {
    AppLoaderManager.register(this);
  }

  componentWillUnmount() {
    AppLoaderManager.unregister(this);
  }

  show = (message: string | null = null, fullscreen: boolean = false) => {
    this.setState({loading: true, message, fullscreen});
  };

  hide = (delayInMS: number | null) => {
    if (delayInMS) {
      setTimeout(() => {
        this.setState({loading: false, message: ''});
      }, delayInMS);
    } else {
      this.setState({loading: false, message: ''});
    }
  };

  render() {
    const extraContainerStyle: any = {
      display: this.state.loading ? 'flex' : 'none',
      backgroundColor: this.state.fullscreen
        ? Config.AppStyles.color.COLOR_PRIMARY
        : 'rgba(0,0,0,0.2)',
    };
    return (
      // <Modal visible={this.state.loading}>
      <View
        style={{
          ...styles.container,
          ...extraContainerStyle,
        }}>
        <View
          style={{
            ...styles.content,
            ...(this.state.fullscreen
              ? {}
              : {
                  maxWidth: Utils.normalize(180, 'height'),
                  backgroundColor: Config.AppStyles.color.COLOR_PRIMARY,
                }),
          }}>
          {Platform.OS === 'ios' ? (
            <LoaderKit
              style={styles.loader}
              name={'CircleStrokeSpin'} // Optional: see list of animations below
              color={Config.AppStyles.color.COLOR_WHITE} // Optional: color can be: 'red', 'green',... or '#ddd', '#ffffff',...
            />
          ) : (
            <ActivityIndicator
              size="large"
              color={Config.AppStyles.color.COLOR_WHITE}
              animating={this.state.loading}
            />
          )}

          {!!this.state.message && (
            <Text style={styles.message}>{this.state.message}</Text>
          )}
        </View>
      </View>
      // </Modal>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.2)',
    // backgroundColor: 'red',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    zIndex: 150,
  },
  content: {
    minWidth: Utils.normalize(44, 'height'),
    minHeight: Utils.normalize(44, 'height'),
    maxHeight: Utils.normalize(180, 'height'),
    borderRadius: Utils.normalize(6),
    justifyContent: 'space-around',
    alignItems: 'center',
    alignSelf: 'center',
    padding: Utils.normalize(16),
    borderColor: Config.AppStyles.color.COLOR_PRIMARY,
  },
  message: {
    fontSize: Utils.normalize(16),
    marginTop: Utils.normalize(20),
    textAlign: 'center',
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    color: Config.AppStyles.color.COLOR_WHITE,
    fontWeight: '500',
  },
  loader: {width: 36, height: 36},
});

const show = (message: string | null = null, fullscreen: boolean = false) => {
  const ref: any = AppLoaderManager.getDefault();
  if (ref) {
    ref.show(message, fullscreen);
  }
};

const hide = (delayInMS: number | null = null) => {
  const ref: any = AppLoaderManager.getDefault();
  if (ref) {
    ref.hide(delayInMS);
  }
};

export default Object.assign(AppLoader, {show, hide});
