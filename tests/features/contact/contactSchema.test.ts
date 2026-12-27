import { describe, expect, it } from "vitest";
import { contactSchema } from "@/features/contact/contactSchema";

const valid = {
  name: "Tom",
  subject: "Bag",
  email: "tommy@pier.com",
  message: "Ten chars!",
  "bot-field": "",
};

/** The error messages for the valid values with some of them replaced. */
function errorsFor(changes: Partial<typeof valid>) {
  const result = contactSchema.safeParse({ ...valid, ...changes });
  return result.error?.issues.map((issue) => issue.message) ?? [];
}

describe("contactSchema", () => {
  it("accepts values that are exactly long enough", () => {
    expect(errorsFor({})).toEqual([]);
  });

  it.each([
    ["name", "To", "Name must be at least 3 characters"],
    ["subject", "Hi", "Subject must be at least 3 characters"],
    ["email", "tommy@pier", "Enter a valid email address"],
    ["message", "Too short", "Message must be at least 10 characters"],
  ])("rejects an invalid %s with its own message", (field, value, message) => {
    expect(errorsFor({ [field]: value })).toEqual([message]);
  });

  it("does not count spaces at the start and end", () => {
    expect(errorsFor({ name: "  T  " })).toEqual([
      "Name must be at least 3 characters",
    ]);
    expect(contactSchema.parse({ ...valid, name: " Tom " }).name).toBe("Tom");
  });
});
