jest.mock('../src/nativeModules', () => ({
  IntercomModule: {
    setMessengerStyleId: jest.fn(() => Promise.resolve(true)),
  },
  IntercomEventEmitter: {
    addListener: jest.fn(),
    removeListeners: jest.fn(),
  },
}));

const { IntercomModule } = jest.requireMock('../src/nativeModules');
const Intercom = require('../src').default;

describe('setMessengerStyleId', () => {
  beforeEach(() => jest.clearAllMocks());

  test.each(['brand-a', null])(
    'passes %p to the native module',
    async (messengerStyleId) => {
      await expect(
        Intercom.setMessengerStyleId(messengerStyleId)
      ).resolves.toBe(true);

      expect(IntercomModule.setMessengerStyleId).toHaveBeenCalledWith(
        messengerStyleId
      );
    }
  );
});
