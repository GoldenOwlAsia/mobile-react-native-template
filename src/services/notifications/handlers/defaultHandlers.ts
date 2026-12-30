import { registerDefaultNotificationHandler } from '../handleNotification';

/**
 * Catch-all fallback for notifications with no matching `data.type` handler.
 *
 * For type-specific logic, add handlers in `customHandlers.ts` instead.
 * Replace this dev logger with shared fallback behavior if you need one
 * (e.g. open a generic inbox screen).
 */
registerDefaultNotificationHandler((payload, _message, context) => {
  if (__DEV__) {
    // eslint-disable-next-line no-console -- dev-only hint for unhandled types
    console.log(
      '[notifications] unhandled type — add a handler in customHandlers.ts',
      {
        type: payload.type,
        title: payload.title,
        body: payload.body,
        source: context.source,
        payload,
      },
    );
  }
});
