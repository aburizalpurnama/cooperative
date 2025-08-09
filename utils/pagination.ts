export enum PaginationEnum { ACTIVE = "true", INACTIVE = "false" }

export interface IPaginationParams {
    page: Number
    size: Number
    pagination?: PaginationEnum
    limit?: number | undefined
    data?: Object | null
}

export const GetLimitOffset = (page: Number, size: Number) => {
    const limit = +size || 3
    const offset = +page ? +page * limit : 0
    return { limit, offset }
}

export const PaginationFormatter = <T>(
  data: { count: number; rows: T[] },
  page: number,
  limit: number
) => {
  const { count: total_items, rows: items } = data;
  const current_page = Number(page) || 0;
  const total_pages = limit > 0 ? Math.ceil(total_items / limit) : 0;
  
  return { total_items, items, total_pages, current_page };
};