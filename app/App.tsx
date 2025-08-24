/**
 * WhatsBanned
 * @Auther Maaiz Bagwala
 *
 * @format
 */
import './locales';
import React, {useEffect, useState} from 'react';
import {AppRoute} from '~/navigation/AppRoute.tsx';
import AppAlertDialog from '~/components/AppAlertDialog';
import Toast from 'react-native-toast-message';
import {Components} from '~/components';
import AppLoader from '~/components/AppLoader';
import {toastConfig} from '~/config/toast-config.tsx';
import {persistor, store} from '~/store/store';
import {Provider} from 'react-redux';
import {PersistGate} from 'redux-persist/integration/react';
import NoInternet from '~/components/NoInternet.tsx';
import NetInfo from '@react-native-community/netinfo';
import AppManager from '~/components/AppManager.tsx';

function App(): React.JSX.Element {
  const [connectionAvailable, setConnectionAvailable] = useState(false);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      if (state.isConnected === connectionAvailable) {
        return;
      }
      console.log(state.isConnected);
      setConnectionAvailable(state.isConnected || false);
    });
    return () => unsubscribe();
  }, [connectionAvailable]);

  return (
    <>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <AppManager>
            <Components.WbStatusBar />
            <AppRoute />
            <AppAlertDialog />
            <AppLoader />
            <Toast config={toastConfig} />
          </AppManager>
          {!connectionAvailable && <NoInternet />}
        </PersistGate>
      </Provider>
    </>
  );
}

export default App;
