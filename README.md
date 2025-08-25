# @xiongyongsheng/tool

微信小程序和H5开发工具库，提供微信环境判断、授权、菜单控制等常用功能。

## 安装

```bash
# 使用npm
npm install @xiongyongsheng/tool

# 使用pnpm
pnpm add @xiongyongsheng/tool
```

## 功能

- 微信环境判断
- 微信H5授权
- 微信菜单控制
- 企业微信环境支持

## API文档

### 微信环境判断

#### `isWeiXin()`

判断当前环境是否为微信客户端

```typescript
import { isWeiXin } from '@xiongyongsheng/tool';

if (isWeiXin()) {
  console.log('当前在微信环境中');
} else {
  console.log('非微信环境');
}
```

#### `isQYWeiXin()`

判断当前环境是否为企业微信客户端

```typescript
import { isQYWeiXin } from '@xiongyongsheng/tool';

if (isQYWeiXin()) {
  console.log('当前在企业微信环境中');
}
```

### 微信授权

#### `wxAuth(params: WxAuthParams)`

发起微信H5授权

**参数:**

| 参数 | 类型 | 必填 | 描述 |
|------|------|------|------|
| appId | string | 是 | 微信公众号AppID |
| redirectUri | string | 是 | 授权后重定向URL |
| scope | string | 否 | 授权作用域，默认`snsapi_base` |
| state | string/number | 否 | 授权状态参数 |
| corpId | string | 否 | 企业微信企业ID |
| agentId | string | 否 | 企业微信应用AgentID |
| qyRedirectUri | string | 否 | 企业微信授权重定向URL |
| oauth2 | string | 否 | OAuth2授权地址 |
| responseType | string | 否 | 响应类型，默认`code` |
| urlSearch | string | 否 | URL查询参数 |

**示例:**

```typescript
import { wxAuth } from '@xiongyongsheng/tool';

// 普通微信授权
wxAuth({
  appId: 'YOUR_APP_ID',
  redirectUri: 'https://your-domain.com/auth-callback',
  scope: 'snsapi_userinfo',
  state: 'STATE'
}).catch(err => {
  console.error('授权失败:', err);
});

// 企业微信授权
wxAuth({
  corpId: 'YOUR_CORP_ID',
  agentId: 'YOUR_AGENT_ID',
  qyRedirectUri: 'https://your-domain.com/qy-auth-callback',
  scope: 'snsapi_base'
});
```

### 微信菜单控制

#### `hideMenu()`

隐藏微信右上角菜单

```typescript
import { hideMenu } from '@xiongyongsheng/tool';

hideMenu();
```

#### `showMenu()`

显示微信右上角菜单

```typescript
import { showMenu } from '@xiongyongsheng/tool';

showMenu();
```

## 类型定义

```typescript
interface WxAuthParams {
  appId?: string;
  corpId?: string;
  agentId?: string;
  redirectUri?: string;
  qyRedirectUri?: string;
  state?: string | number | null;
  scope?: string;
  oauth2?: string;
  responseType?: string;
  urlSearch?: string;
}
```

## License

ISC