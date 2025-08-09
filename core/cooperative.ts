import { api } from "encore.dev/api"
import { GetListCooperative } from "./types/request"
import { Response } from "./types/response"
import { Cooperative } from "./database/models"
import { GetLimitOffset, PaginationFormatter } from "../utils/pagination"
import { Op, WhereOptions } from "sequelize"
import { ParseResponse } from "../utils/response"

export const GetListCooperatives = api(
  { expose: true, method: "GET", path: "/cooperatives" },
  async (params: GetListCooperative): Promise<Response> => {
    const { page: Page = 0, size: Size = 10, pagination: Pagination = true } = params
    const { offset } = GetLimitOffset(Page, Size)
    const where: WhereOptions<Cooperative> = {
      deleted_on: { [Op.is]: null },
      ...(params.name && { [Op.eq]: params.name }),
      ...(params.search && {
        [Op.or]: [{ name: { [Op.like]: `%${params.search}%` } }],
      }),
    }

    const exclude = ["created_on", "modified_on", "deleted_on"]
    const { count, rows } = await Cooperative.findAndCountAll({
      attributes: { exclude },
      where,
      ...(Pagination && {
        limit: Size,
        offset: offset,
      }),
    })

    return ParseResponse({
      status: "success",
      data: PaginationFormatter<Cooperative>({ count, rows }, Page, Size),
    })
  }
)
