import * as Application from 'expo-application';
import * as Linking from 'expo-linking';
import { Platform } from 'react-native';

import { getSharedSpeciesId } from '@/services/sharedLinkService';

jest.mock('expo-application', () => ({ getInstallReferrerAsync: jest.fn() }));
jest.mock('expo-linking', () => ({ getInitialURL: jest.fn() }));

const initialUrl = Linking.getInitialURL as jest.Mock;
const referrer = Application.getInstallReferrerAsync as jest.Mock;

beforeEach(() => {
  Platform.OS = 'android';
  initialUrl.mockReset().mockResolvedValue(null);
  referrer.mockReset().mockResolvedValue('species=jatai');
});

it('prefers the link that opened the app', async () => {
  initialUrl.mockResolvedValue('https://asfabelhasdobrasil.com.br/species/tiuba');
  expect(await getSharedSpeciesId()).toBe('tiuba');
});

it('uses the link kept by Google Play through the install', async () => {
  expect(await getSharedSpeciesId()).toBe('jatai');
});

it('returns null when Google Play fails', async () => {
  referrer.mockRejectedValue(new Error('unavailable'));
  expect(await getSharedSpeciesId()).toBeNull();
});

it('does not wait forever for Google Play', async () => {
  jest.useFakeTimers();
  referrer.mockReturnValue(new Promise(() => {}));
  const result = getSharedSpeciesId();
  await jest.advanceTimersByTimeAsync(2000);
  expect(await result).toBeNull();
  jest.useRealTimers();
});

it('does not ask for a referrer on iOS', async () => {
  Platform.OS = 'ios';
  expect(await getSharedSpeciesId()).toBeNull();
  expect(referrer).not.toHaveBeenCalled();
});
