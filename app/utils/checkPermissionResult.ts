import {check, Permission, request, RESULTS} from 'react-native-permissions';

let permissionDeniedCont = 0;

const checkPermission = async (permission: Permission): Promise<string> => {
  permissionDeniedCont = 0;
  const result = await check(permission);
  return checkPermissionResult(result, permission);
};

const requestPermission = async (permission: Permission): Promise<string> => {
  const result = await request(permission);
  return checkPermissionResult(result, permission);
};

const checkPermissionResult = (
  result: any,
  permission: Permission,
): Promise<string> => {
  return new Promise((resolve, _reject) => {
    switch (result) {
      case RESULTS.UNAVAILABLE:
        console.log(
          'This feature is not available (on this device / in this context)',
        );
        resolve(RESULTS.UNAVAILABLE);
        break;

      case RESULTS.DENIED:
        console.log('The permission is denied and not requestable anymore');
        console.log('permissionDeniedCont', permissionDeniedCont);

        if (permissionDeniedCont > 1) {
          console.log(
            'The permission has not been requested / is denied but requestable',
          );

          resolve(RESULTS.BLOCKED);
        } else {
          permissionDeniedCont += 1;
          resolve(requestPermission(permission));
        }
        break;
      case RESULTS.LIMITED:
        console.log('The permission is limited: some actions are possible');
        resolve(RESULTS.LIMITED);
        break;
      case RESULTS.GRANTED:
        console.log('The permission is granted');
        resolve(RESULTS.GRANTED);
        break;
      case RESULTS.BLOCKED:
        console.log('The permission is denied and not requestable anymore');
        resolve(RESULTS.BLOCKED);
        break;
    }
  });
};

export default checkPermission;
