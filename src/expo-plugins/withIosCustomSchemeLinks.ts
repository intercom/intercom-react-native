import {
  type ConfigPlugin,
  type InfoPlist,
  withInfoPlist,
} from '@expo/config-plugins';

export const OPEN_CUSTOM_SCHEME_LINKS_IN_SCENE_KEY =
  'IntercomOpenCustomSchemeLinksInScene';

// Expo apps receive links in scene(_:openURLContexts:), which UIKit calls instead of application(_:open:options:).
export function setOpenCustomSchemeLinksInScene(
  infoPlist: InfoPlist
): InfoPlist {
  return { ...infoPlist, [OPEN_CUSTOM_SCHEME_LINKS_IN_SCENE_KEY]: true };
}

export const withIosCustomSchemeLinks: ConfigPlugin = (_config) =>
  withInfoPlist(_config, (config) => {
    config.modResults = setOpenCustomSchemeLinksInScene(config.modResults);
    return config;
  });
