
import AsyncStorage from '@react-native-async-storage/async-storage';

const ACCESS_TOKEN = 'access_token';
const REFRESH_TOKEN = 'refresh_token';

export const saveTokens = async (
  access: string,
  refresh: string,
) => {
  await AsyncStorage.setItem(ACCESS_TOKEN, access);
  await AsyncStorage.setItem(REFRESH_TOKEN, refresh);
};

export const getAccessToken = async () => {
  return await AsyncStorage.getItem(ACCESS_TOKEN);
};

export const getRefreshToken = async () => {
  return await AsyncStorage.getItem(REFRESH_TOKEN);
};

export const removeTokens = async () => {
  await AsyncStorage.multiRemove([
    ACCESS_TOKEN,
    REFRESH_TOKEN,
  ]);
};
