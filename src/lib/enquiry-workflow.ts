export type NotificationState = "sent" | "failed";

export type PersistResult = {
  id: string;
  duplicate: boolean;
};

export type EnquiryWorkflowDependencies<T> = {
  persist: (payload: T) => Promise<PersistResult>;
  notify: (id: string, payload: T) => Promise<void>;
  markNotification: (id: string, state: NotificationState) => Promise<void>;
  onNotificationFailure?: (error: unknown, id: string) => void;
};

export async function persistEnquiryThenNotify<T>(
  payload: T,
  dependencies: EnquiryWorkflowDependencies<T>,
): Promise<{ id: string; duplicate: boolean; notification: "sent" | "failed" | "skipped" }> {
  const saved = await dependencies.persist(payload);

  if (saved.duplicate) {
    return { id: saved.id, duplicate: true, notification: "skipped" };
  }

  try {
    await dependencies.notify(saved.id, payload);
    await dependencies.markNotification(saved.id, "sent");
    return { id: saved.id, duplicate: false, notification: "sent" };
  } catch (error) {
    dependencies.onNotificationFailure?.(error, saved.id);
    try {
      await dependencies.markNotification(saved.id, "failed");
    } catch (statusError) {
      dependencies.onNotificationFailure?.(statusError, saved.id);
    }
    return { id: saved.id, duplicate: false, notification: "failed" };
  }
}
