import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {NavigationContainer} from '@react-navigation/native';
import {Login} from '~/screens/Auth/Login';
import {SignUp} from '~/screens/Auth/SignUp';
import ForgotPassword from '~/screens/Auth/ForgotPassword';
import LoaderScreen from '~/screens/common/LoaderScreen.tsx';
import Home from '~/screens/Home';
import Profile from '~/screens/Profile';
import EditProfile from '~/screens/EditProfile';
import LinkSend from '~/screens/Auth/ForgotPassword/LinkSend.tsx';
import Barcode from '~/screens/Barcode';
import ScannedProduct from '~/screens/ScannedProduct';
import ProductDetails from '~/screens/ProductDetails';
import ProductList from '~/screens/ProductList';
import ProductNotFound from '~/screens/ProductNotFound';
import EnableFaceId from '~/screens/EnableFaceId';
import Config from '~/config';
import TermsOfUse from '~/screens/TermsOfUse';
import SearchProduct from '~/screens/ProductList/SearchProduct.tsx';
import {useSelector} from 'react-redux';
import {
  selectInitRoute,
  selectIsLoggedIn,
} from '~/store/reducer/authReducer.ts';
import ChangePassword from '~/screens/ChangePassword';
import SelectSport from '~/screens/SelectSport';
import WhatDoesMean from '~/screens/WhatDoesMean';
import AuthenticationRequired from '~/components/AuthenticationRequired.tsx';
import PharmaAssist from '~/screens/PharmaAssist';
import ProductSearchHistory from '~/screens/ProductList/ProductSearchHistory.tsx';

const Stack = createNativeStackNavigator();

export const AppRoute = () => {
  const initRoute = useSelector(selectInitRoute);
  const isLoggedIn = useSelector(selectIsLoggedIn);
  console.log('route', initRoute);

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={initRoute}
        screenOptions={{headerShown: false}}>
        {isLoggedIn ? (
          <>
            <Stack.Screen name={Config.Routes.Home} component={Home} />
            <Stack.Screen name={Config.Routes.Profile} component={Profile} />
            <Stack.Screen
              name={Config.Routes.EditProfile}
              component={EditProfile}
            />
            <Stack.Screen name={Config.Routes.LinkSend} component={LinkSend} />
            <Stack.Screen name={Config.Routes.Barcode} component={Barcode} />
            <Stack.Screen
              name={Config.Routes.ScannedProduct}
              component={ScannedProduct}
            />
            <Stack.Screen
              name={Config.Routes.ProductDetails}
              component={ProductDetails}
            />
            <Stack.Screen
              name={Config.Routes.ProductList}
              component={ProductList}
            />
            <Stack.Screen
              name={Config.Routes.ProductNotFound}
              component={ProductNotFound}
            />
            <Stack.Screen
              name={Config.Routes.EnableFaceId}
              component={EnableFaceId}
            />
            <Stack.Screen
              name={Config.Routes.ChangePassword}
              component={ChangePassword}
            />
            <Stack.Screen
              name={Config.Routes.SearchProduct}
              component={SearchProduct}
              options={{animation: 'fade'}}
            />
            <Stack.Screen
              name={Config.Routes.WhatDoesMean}
              component={WhatDoesMean}
            />
            <Stack.Screen
              name={Config.Routes.PharmaAssist}
              component={PharmaAssist}
            />
            <Stack.Screen
              name={Config.Routes.SavedSearches}
              component={ProductSearchHistory}
            />
            <Stack.Screen
              name={Config.Routes.AuthenticationRequired}
              component={AuthenticationRequired}
              options={{animation: 'fade', gestureEnabled: false}}
            />
          </>
        ) : (
          <>
            <Stack.Screen name={Config.Routes.Login} component={Login} />
            <Stack.Screen name={Config.Routes.Signup} component={SignUp} />
            <Stack.Screen
              name={Config.Routes.ForgotPassword}
              component={ForgotPassword}
            />
          </>
        )}

        <Stack.Screen
          navigationKey={isLoggedIn ? 'LoggedIn' : 'LoggedOut'}
          name={Config.Routes.TermsOfUse}
          component={TermsOfUse}
        />
        <Stack.Screen
          navigationKey={isLoggedIn ? 'LoggedIn' : 'LoggedOut'}
          name={Config.Routes.LoaderScreen}
          component={LoaderScreen}
          options={{animation: 'none', gestureEnabled: false}}
        />
        <Stack.Screen
          navigationKey={isLoggedIn ? 'LoggedIn' : 'LoggedOut'}
          name={Config.Routes.SelectSport}
          component={SelectSport}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
