import {AppState, Platform} from 'react-native';
import {useEffect, useState} from 'react';

const useOnResume = (onResume: Function) => {
  const [appState, setAppState] = useState(AppState.currentState);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', nextAppState => {
      console.log(nextAppState);
      if (Platform.OS === 'ios') {
        if (appState.match(/background/) && nextAppState === 'active') {
          onResume();
        }
      } else {
        if (
          appState.match(/inactive|background/) &&
          nextAppState === 'active'
        ) {
          onResume();
        }
      }

      setAppState(nextAppState);
    });

    return () => subscription.remove();
  }, [appState, onResume]);
};

export default useOnResume;
