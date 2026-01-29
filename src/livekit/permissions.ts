import { PermissionsAndroid, Platform } from 'react-native';

export const requestCameraAndMic = async () => {
  if (Platform.OS !== 'android') return true;

  const granted = await PermissionsAndroid.requestMultiple([
    PermissionsAndroid.PERMISSIONS.CAMERA,
    PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
  ]);

  return (
    granted['android.permission.CAMERA'] === PermissionsAndroid.RESULTS.GRANTED &&
    granted['android.permission.RECORD_AUDIO'] === PermissionsAndroid.RESULTS.GRANTED
  );
};
