// 工具函数库入口文件 (模块化导出)

export {
  wxAuth,
  isWeiXin,
  isQYWeiXin,
  hideMenu,
  showMenu,
  type WxAuthParams,
} from "./utils/mp-weixin";

export {
  paginate,
  asyncPaginate,
  type PaginationParams,
  type PaginationResult,
} from "./utils/db/paginate";
