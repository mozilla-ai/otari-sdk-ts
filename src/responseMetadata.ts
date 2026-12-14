export const REQUEST_ID_HEADER = "Otari-Request-ID";

/** A non-streaming inference response with gateway metadata. */
export interface OtariResponse<T> {
  readonly data: T;
  /** Gateway request ID, or null when the response did not include one. */
  readonly requestId: string | null;
}
