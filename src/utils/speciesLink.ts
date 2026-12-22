/** Species id of a shared link, such as https://asfabelhasdobrasil.com.br/species/jatai */
export function speciesIdFromUrl(url: string | null): string | null {
  return url?.match(/^[a-z]+:\/\/(?:[^/?#]*\/)?species\/([a-z0-9-]+)\/?(?:[?#]|$)/)?.[1] ?? null;
}

/**
 * Species id kept by Google Play through the install, such as `species=jatai`.
 * The site adds it to the store link (scripts/build-species-pages.js).
 */
export function speciesIdFromReferrer(referrer: string | null): string | null {
  return referrer?.match(/(?:^|&)species=([a-z0-9-]+)(?:&|$)/)?.[1] ?? null;
}
