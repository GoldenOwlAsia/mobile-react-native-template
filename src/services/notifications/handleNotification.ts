import type { FirebaseMessagingTypes } from '@react-native-firebase/messaging';

import { parseNotificationPayload } from './parsePayload';
import type {
  NotificationHandler,
  NotificationHandlerContext,
  NotificationPayload,
} from './types';

/** Handlers keyed by `payload.type` from the FCM data payload. */
const handlers = new Map<string, NotificationHandler>();

/** Fallback when no handler matches `payload.type`. */
let defaultHandler: NotificationHandler | null = null;

/** Cold-start notification held until NavigationContainer is ready. */
let pendingMessage: FirebaseMessagingTypes.RemoteMessage | null = null;
let pendingContext: NotificationHandlerContext | null = null;

/**
 * Register a handler for a specific FCM `data.type` value.
 * Example: `registerNotificationHandler('order_update', handler)`.
 */
export function registerNotificationHandler(
  type: string,
  handler: NotificationHandler,
): void {
  handlers.set(type, handler);
}

/**
 * Register the fallback handler for notifications with an unknown `type`.
 * Runs when no type-specific handler is found.
 */
export function registerDefaultNotificationHandler(
  handler: NotificationHandler,
): void {
  defaultHandler = handler;
}

/**
 * Parse the message and dispatch it to the matching type handler,
 * or to the default handler if none is registered for that type.
 */
export async function handleIncomingNotification(
  message: FirebaseMessagingTypes.RemoteMessage,
  context: NotificationHandlerContext,
): Promise<void> {
  const payload = parseNotificationPayload(message);
  const handler = handlers.get(payload.type) ?? defaultHandler;

  if (!handler) {
    return;
  }

  await handler(payload, message, context);
}

/**
 * Store a quit-state notification until navigation is mounted.
 * Used by `getInitialNotification` when `navigationRef.isReady()` is false.
 */
export function queueNotificationUntilReady(
  message: FirebaseMessagingTypes.RemoteMessage,
  context: NotificationHandlerContext,
): void {
  pendingMessage = message;
  pendingContext = context;
}

/** Process the queued quit-state notification. Called from NavigationContainer `onReady`. */
export async function flushPendingNotification(): Promise<void> {
  if (!pendingMessage || !pendingContext) {
    return;
  }

  const message = pendingMessage;
  const context = pendingContext;

  pendingMessage = null;
  pendingContext = null;

  await handleIncomingNotification(message, context);
}

/** Read the queued notification payload before it is flushed, if any. */
export function getPendingNotificationPayload(): NotificationPayload | null {
  if (!pendingMessage) {
    return null;
  }

  return parseNotificationPayload(pendingMessage);
}
