/**
 * 判断当前环境是否为微信客户端
 * @returns 如果是微信客户端返回 true，否则返回 false
 */
export function isWeiXin() {
  return navigator.userAgent.includes("MicroMessenger");
}

/**
 * 判断当前环境是否为企业微信客户端
 * @returns 如果是企业微信客户端返回 true，否则返回 false
 */
export function isQYWeiXin() {
  return navigator.userAgent.includes("wxwork");
}

/**
 * 隐藏微信右上角菜单
 * 监听 WeixinJSBridgeReady 事件，当事件触发时调用 onBridgeReady 函数隐藏菜单
 */
export function hideMenu() {
  document.addEventListener(
    "WeixinJSBridgeReady",
    () => {
      // @ts-ignore
      WeixinJSBridge.call("hideOptionMenu");
    },
    false
  );
}

/**
 * 显示微信右上角菜单
 */
export function showMenu() {
  // @ts-ignore
  WeixinJSBridge.call("showOptionMenu");
}

/**
 * 微信授权参数接口
 */
export interface WxAuthParams {
  /** 微信应用ID */
  appId?: string;
  /** 企业微信企业ID */
  corpId?: string;
  /** 企业微信应用AgentID */
  agentId?: string;
  /** 企业微信应用RedirectURI */
  redirectUri?: string;
  /** 企业微信应用RedirectURI */
  qyRedirectUri?: string;
  /** 微信State */
  state?: string | number | null;
  /** 企业微信应用Scope */
  scope?: string;
  /** 企业微信应用OAuth2 */
  oauth2?: string;
  /** 企业微信应用ResponseType */
  responseType?: string;
  /** 企业微信应用URLSearch */
  urlSearch?: string;
}

/**
 * 微信授权方法
 * 根据当前环境进行微信或企业微信授权，重定向到授权页面
 * @param params - 授权所需参数
 * @param params.appId - 微信应用ID
 * @param params.corpId - 企业微信企业ID
 * @param params.agentId - 企业微信应用AgentID
 * @param params.redirectUri - 微信重定向地址
 * @param params.qyRedirectUri - 企业微信重定向地址
 * @param params.state - 微信State，可选
 * @param params.scope - 企业微信应用Scope，默认为 "snsapi_base"
 * @param params.oauth2 - 企业微信应用OAuth2地址，默认为 "https://open.weixin.qq.com/connect/oauth2/authorize"
 * @param params.responseType - 企业微信应用ResponseType，默认为 "code"
 * @param params.urlSearch - 企业微信应用URLSearch，默认为当前页面的查询参数
 * @returns 成功时返回 Promise.resolve("Location.replace success!")，非微信环境返回 Promise.reject("Non-WeChat environment!")
 */
export function wxAuth(
  {
    appId,
    corpId,
    agentId,
    redirectUri,
    qyRedirectUri,
    state,
    scope = "snsapi_base",
    oauth2 = "https://open.weixin.qq.com/connect/oauth2/authorize",
    responseType = "code",
    urlSearch = location.search,
  } = {} as WxAuthParams
) {
  // 检查是否缺少必要参数
  if (!appId && !corpId) {
    throw new Error("appId or corpId is required");
  }
  if (!redirectUri && !qyRedirectUri) {
    throw new Error("redirectUri or qyRedirectUri is required");
  }
  // 判断是否在微信环境中
  if (isWeiXin()) {
    // 判断是否为企业微信
    const isWXWork = isQYWeiXin();
    // 如果 state 未传入，则尝试从 URL 查询参数中获取，若都没有则使用默认值 "STATE"
    state || (state = new URLSearchParams(urlSearch).get("state") || "STATE");
    // 根据是否为企业微信选择对应的重定向地址并进行编码
    redirectUri = encodeURIComponent(
      (isWXWork ? qyRedirectUri : redirectUri) as string
    );
    // 替换当前页面地址为重定向授权地址
    location.replace(
      `${oauth2}?appid=${
        isWXWork ? corpId : appId
      }&redirect_uri=${redirectUri}&response_type=${responseType}&scope=${scope}&agentid=${agentId}&state=${state}#wechat_redirect`
    );
    return Promise.resolve("Location.replace success!");
  } else return Promise.reject("Non-WeChat environment!");
}
