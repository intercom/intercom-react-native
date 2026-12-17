import { setOpenCustomSchemeLinksInScene } from '../src/expo-plugins/withIosCustomSchemeLinks';

describe('setOpenCustomSchemeLinksInScene', () => {
  it('sets IntercomOpenCustomSchemeLinksInScene to a Boolean true', () => {
    const result = setOpenCustomSchemeLinksInScene({});

    expect(result.IntercomOpenCustomSchemeLinksInScene).toBe(true);
  });

  it('keeps the existing Info.plist entries', () => {
    const result = setOpenCustomSchemeLinksInScene({
      IntercomRegion: 'EU',
      CFBundleURLTypes: [{ CFBundleURLSchemes: ['myapp'] }],
    });

    expect(result.IntercomRegion).toBe('EU');
    expect(result.CFBundleURLTypes).toEqual([
      { CFBundleURLSchemes: ['myapp'] },
    ]);
  });

  it('overrides an app that set the key to false', () => {
    const result = setOpenCustomSchemeLinksInScene({
      IntercomOpenCustomSchemeLinksInScene: false,
    });

    expect(result.IntercomOpenCustomSchemeLinksInScene).toBe(true);
  });
});
