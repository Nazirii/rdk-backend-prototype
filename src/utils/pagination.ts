import { PaginationMeta } from "./response";

export interface PaginationParams {
  page: number;
  limit: number;
}

export const getPaginationParams = (
  page?: string | number,
  limit?: string | number
): PaginationParams => {
  const parsedPage = Math.max(1, Number(page) || 1);
  const parsedLimit = Math.min(100, Math.max(1, Number(limit) || 10));

  return {
    page: parsedPage,
    limit: parsedLimit,
  };
};

export const getPaginationMeta = (
  page: number,
  limit: number,
  totalItems: number
): PaginationMeta => {
  const totalPages = Math.ceil(totalItems / limit);

  return {
    page,
    limit,
    total_items: totalItems,
    total_pages: totalPages,
    has_next: page < totalPages,
    has_prev: page > 1,
  };
};

export const getSkipTake = (page: number, limit: number) => ({
  skip: (page - 1) * limit,
  take: limit,
});
