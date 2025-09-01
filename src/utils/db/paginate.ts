/**
 * 分页查询参数接口
 */
export interface PaginationParams {
  /** 当前页码 */
  page?: number;
  /** 每页显示条数 */
  pageSize?: number;
  /** 排序字段 */
  sortField?: string;
  /** 排序方向 'asc' 或 'desc' */
  sortOrder?: "asc" | "desc";
  /** 模糊搜索关键词 */
  keyword?: string;
  /** 搜索的字段列表，为空则搜索所有支持的字段 */
  searchFields?: string[];
  /** 其他自定义筛选条件 */
  [key: string]: any;
}

/**
 * 分页结果接口
 */
export interface PaginationResult<T> {
  /** 数据列表 */
  list: T[];
  /** 当前页码 */
  page: number;
  /** 每页显示条数 */
  pageSize: number;
  /** 总条数 */
  total: number;
  /** 总页数 */
  totalPages: number;
  /** 是否第一页 */
  isFirstPage: boolean;
  /** 是否最后一页 */
  isLastPage: boolean;
}

/**
 * 分页工具函数，支持模糊搜索关键词
 * @param data 原始数据列表
 * @param params 分页参数
 * @returns 分页结果
 */
export function paginate<T extends Record<string, any>>(
  data: T[],
  params: PaginationParams
): PaginationResult<T> {
  const {
    page = 1,
    pageSize = 10,
    sortField,
    sortOrder = "asc",
    keyword,
    searchFields = [],
    ...filters
  } = params;

  // 1. 应用筛选条件
  let filteredData = [...data];

  // 1.1 应用自定义筛选条件
  Object.keys(filters).forEach((key) => {
    if (filters[key] !== undefined && filters[key] !== null) {
      filteredData = filteredData.filter((item) => item[key] === filters[key]);
    }
  });

  // 1.2 应用关键词模糊搜索
  if (keyword && keyword.trim()) {
    const searchKeyword = keyword.toLowerCase().trim();
    filteredData = filteredData.filter((item) => {
      // 如果指定了搜索字段，则只在指定字段中搜索
      if (searchFields && searchFields.length > 0) {
        return searchFields.some((field) => {
          const value = item[field];
          if (value === undefined || value === null) return false;
          return String(value).toLowerCase().includes(searchKeyword);
        });
      }
      // 否则在所有字段中搜索
      return Object.values(item).some((value) => {
        if (value === undefined || value === null) return false;
        return String(value).toLowerCase().includes(searchKeyword);
      });
    });
  }

  // 2. 应用排序
  if (sortField) {
    filteredData.sort((a, b) => {
      const valueA = a[sortField];
      const valueB = b[sortField];

      // 处理 undefined 和 null 值
      if (valueA === undefined || valueA === null)
        return sortOrder === "asc" ? 1 : -1;
      if (valueB === undefined || valueB === null)
        return sortOrder === "asc" ? -1 : 1;

      // 字符串比较
      if (typeof valueA === "string" && typeof valueB === "string") {
        return sortOrder === "asc"
          ? valueA.localeCompare(valueB)
          : valueB.localeCompare(valueA);
      }

      // 数字比较
      if (typeof valueA === "number" && typeof valueB === "number") {
        return sortOrder === "asc" ? valueA - valueB : valueB - valueA;
      }

      // 日期比较
      if (valueA instanceof Date && valueB instanceof Date) {
        return sortOrder === "asc"
          ? valueA.getTime() - valueB.getTime()
          : valueB.getTime() - valueA.getTime();
      }

      // 其他类型比较（转为字符串后比较）
      return sortOrder === "asc"
        ? String(valueA).localeCompare(String(valueB))
        : String(valueB).localeCompare(String(valueA));
    });
  }

  // 3. 计算分页信息
  const total = filteredData.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const currentPage = Math.min(Math.max(1, page), totalPages);

  // 4. 截取分页数据
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedData = filteredData.slice(startIndex, endIndex);

  // 5. 返回分页结果
  return {
    list: paginatedData,
    page: currentPage,
    pageSize,
    total,
    totalPages,
    isFirstPage: currentPage === 1,
    isLastPage: currentPage === totalPages,
  };
}

/**
 * 异步分页工具函数，适用于处理异步数据源（如API请求）
 * @param fetchData 异步获取数据的函数
 * @param params 分页参数
 * @returns Promise<PaginationResult<T>>
 */
export async function asyncPaginate<T extends Record<string, any>>(
  fetchData: () => Promise<T[]>,
  params: PaginationParams
): Promise<PaginationResult<T>> {
  try {
    const data = await fetchData();
    return paginate(data, params);
  } catch (error) {
    console.error("异步分页获取数据失败:", error);
    throw error;
  }
}
