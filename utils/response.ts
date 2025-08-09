import { Response } from "../core/types/response"
// interface Response {
//   status?: "success" | "error"
//   error_message?: string | null
//   data?: Object | Array<any> | null | string
//   version?: Object
// }

export const ParseResponse = ({
  status = "success",
  error_message = null,
  data = null,
}: Response) => ({
  status,
  error_message,
  data,
})
