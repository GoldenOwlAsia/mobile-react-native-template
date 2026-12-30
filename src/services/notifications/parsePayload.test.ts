import type { FirebaseMessagingTypes } from '@react-native-firebase/messaging';

import { parseNotificationPayload } from './parsePayload';

const createMessage = (message: unknown) =>
  message as FirebaseMessagingTypes.RemoteMessage;

describe('parseNotificationPayload', () => {
  it('keeps strings, stringifies other values and drops nullish ones', () => {
    const payload = parseNotificationPayload(
      createMessage({
        data: {
          type: 'order_update',
          orderId: '123',
          empty: '',
          count: 0,
          meta: { a: 1 },
          missing: null,
          absent: undefined,
        },
      }),
    );

    expect(payload).toStrictEqual({
      type: 'order_update',
      orderId: '123',
      empty: '',
      count: '0',
      meta: '{"a":1}',
      title: undefined,
      body: undefined,
    });
  });

  it('falls back to the default type', () => {
    expect(parseNotificationPayload(createMessage({})).type).toBe('default');
  });

  it('prefers notification title and body over data', () => {
    const data = { title: 'Data title', body: 'Data body' };

    expect(
      parseNotificationPayload(
        createMessage({
          data,
          notification: { title: 'Title', body: 'Body' },
        }),
      ),
    ).toMatchObject({ title: 'Title', body: 'Body' });
    expect(parseNotificationPayload(createMessage({ data }))).toMatchObject(
      data,
    );
  });
});
