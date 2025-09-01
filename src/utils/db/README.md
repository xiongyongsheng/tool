# 数据库工具模块

该模块提供了数据处理相关的工具函数，目前包含分页和模糊搜索功能。

## 分页工具函数

### 功能介绍

提供支持关键词模糊搜索的分页功能，可对数组数据进行筛选、排序和分页处理。

### 接口说明

#### PaginationParams

分页查询参数接口
| 参数名 | 类型 | 描述 | 默认值 |
|--------|------|------|--------|
| page | number | 当前页码 | 1 |
| pageSize | number | 每页显示条数 | 10 |
| sortField | string | 排序字段 | - |
| sortOrder | 'asc' \| 'desc' | 排序方向 | 'asc' |
| keyword | string | 模糊搜索关键词 | - |
| searchFields | string[] | 搜索字段列表 | [] |
| ...filters | any | 其他自定义筛选条件 | - |

#### PaginationResult<T>

分页结果接口
| 参数名 | 类型 | 描述 |
|--------|------|------|
| list | T[] | 分页数据列表 |
| page | number | 当前页码 |
| pageSize | number | 每页显示条数 |
| total | number | 总条数 |
| totalPages | number | 总页数 |

#### paginate<T>(data: T[], params: PaginationParams): PaginationResult<T>

同步分页函数

#### asyncPaginate<T>(fetchData: () => Promise<T[]>, params: PaginationParams): Promise<PaginationResult<T>>

异步分页函数

### 使用示例

#### 基本用法

```typescript
import { paginate } from "@xiongyongsheng/tool";

const data = [
  /* 原始数据 */
];
const result = paginate(data, { page: 1, pageSize: 10 });
console.log(result.list); // 当前页数据
console.log(result.total); // 总条数
```

#### 带关键词搜索

```typescript
// 搜索name字段包含'测试'的记录
const result = paginate(data, {
  keyword: "测试",
  searchFields: ["name"],
  page: 1,
  pageSize: 10,
});
```

#### 带排序

```typescript
// 按price字段降序排列
const result = paginate(data, {
  sortField: "price",
  sortOrder: "desc",
});
```

#### 异步用法

```typescript
import { asyncPaginate } from "@xiongyongsheng/tool";

// 异步获取数据
const fetchData = async () => {
  const response = await fetch("/api/data");
  return response.json();
};

// 分页查询
const result = await asyncPaginate(fetchData, { page: 2, pageSize: 10 });
```
