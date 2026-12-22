import * as Application from 'expo-application';
import * as Linking from 'expo-linking';
import { Platform } from 'react-native';

import { speciesIdFromReferrer, speciesIdFromUrl } from '@/utils/speciesLink';

const REFERRER_TIMEOUT_MS = 2000;

/**
 * Species of the link that brought the user to the app for the first time: the link that opened
 * it, or the one that led to the install on Google Play. Never rejects: onboarding must finish
 * even when Google Play is missing or slow.
 */
export async function getSharedSpeciesId(): Promise<string | null> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const fromUrl = speciesIdFromUrl(await Linking.getInitialURL());
    if (fromUrl || Platform.OS !== 'android') return fromUrl;

    const timeout = new Promise<null>((resolve) => {
      timer = setTimeout(() => resolve(null), REFERRER_TIMEOUT_MS);
    });
    return speciesIdFromReferrer(
      await Promise.race([Application.getInstallReferrerAsync(), timeout])
    );
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}
