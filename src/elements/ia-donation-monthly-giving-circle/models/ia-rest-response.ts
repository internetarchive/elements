/** The envelope petabox's REST endpoints answer with. */
export interface IARestResponse<T> {
  /** Was the request successful? */
  success: boolean;

  /** The value of the response if `success` is `true`. */
  value?: T;

  /** An error message if `success` is `false`. */
  error?: string;
}
