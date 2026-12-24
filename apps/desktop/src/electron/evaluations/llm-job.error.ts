export type LlmJobErrorReason =
  | "unauthorized"
  | "rate-limited"
  | "unreachable"
  | "invalid-response"
  | "unexpected";

export class LlmJobError extends Error {
  readonly reason: LlmJobErrorReason;

  constructor(
    reason: LlmJobErrorReason,
    message: string,
    options?: ErrorOptions,
  ) {
    super(message, options);
    this.name = "LlmJobError";
    this.reason = reason;
  }
}
