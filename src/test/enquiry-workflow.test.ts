import { describe, expect, it, vi } from "vitest";

import { persistEnquiryThenNotify } from "@/lib/enquiry-workflow";

describe("enquiry persistence and notification workflow", () => {
  it("persists before sending a notification", async () => {
    const order: string[] = [];
    const result = await persistEnquiryThenNotify(
      { full_name: "Test Visitor" },
      {
        persist: async () => {
          order.push("persist");
          return { id: "enquiry-1", duplicate: false };
        },
        notify: async () => {
          order.push("notify");
        },
        markNotification: async (_id, status) => {
          order.push("status:" + status);
        },
      },
    );

    expect(order).toEqual(["persist", "notify", "status:sent"]);
    expect(result).toEqual({
      id: "enquiry-1",
      duplicate: false,
      notification: "sent",
    });
  });

  it("keeps a saved enquiry successful when email delivery fails", async () => {
    const markNotification = vi.fn().mockResolvedValue(undefined);
    const result = await persistEnquiryThenNotify(
      { full_name: "Test Visitor" },
      {
        persist: async () => ({ id: "enquiry-2", duplicate: false }),
        notify: async () => {
          throw new Error("provider unavailable");
        },
        markNotification,
      },
    );

    expect(result).toEqual({
      id: "enquiry-2",
      duplicate: false,
      notification: "failed",
    });
    expect(markNotification).toHaveBeenCalledWith("enquiry-2", "failed");
  });

  it("does not send a second notification for an idempotent duplicate", async () => {
    const notify = vi.fn();
    const markNotification = vi.fn();
    const result = await persistEnquiryThenNotify(
      { full_name: "Test Visitor" },
      {
        persist: async () => ({ id: "enquiry-3", duplicate: true }),
        notify,
        markNotification,
      },
    );

    expect(result.notification).toBe("skipped");
    expect(notify).not.toHaveBeenCalled();
    expect(markNotification).not.toHaveBeenCalled();
  });

  it("does not turn a saved enquiry into a failure if notification status logging fails", async () => {
    const result = await persistEnquiryThenNotify(
      { full_name: "Test Visitor" },
      {
        persist: async () => ({ id: "enquiry-4", duplicate: false }),
        notify: async () => {
          throw new Error("provider unavailable");
        },
        markNotification: async () => {
          throw new Error("status store unavailable");
        },
      },
    );

    expect(result.id).toBe("enquiry-4");
    expect(result.notification).toBe("failed");
  });
});
