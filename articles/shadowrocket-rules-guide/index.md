---
title: Shadowrocket（小火箭）订阅导入、规则分流与AI策略组配置步骤
description: iPhone与iPad用户Shadowrocket完整实操教程：正版美区下载安全红线、Subscribe订阅添加、配置模式防国内绕路、AI独立分流及自动更新设置。
date: 2026-12-01
updated: 2026-12-01
parentTopic: 客户端软件
primaryKeyword: Shadowrocket小火箭订阅导入与AI分流规则配置
searchIntent: How-to
---

# Shadowrocket（小火箭）订阅导入、规则分流与 AI 策略组配置步骤

> **核心结论（Answer-First）**：在 iPhone / iPad 上用好 **Shadowrocket（小火箭）** 的核心是三件事：**① 仅在 App Store 内部用非国区 Apple ID 购买下载正版（绝不登录系统 iCloud）；② 使用 `Subscribe` 类型添加机场订阅并开启自动更新；③ 首页「全局路由」必须设为「配置（Config）」而非「代理（全局）」，确保国内 App 直连流畅且不浪费机场流量。**

## 一、分步操作流程

### 1. 正版获取与安全边界
Shadowrocket 为非中国大陆区 App Store 付费买断应用（售价以所属商店为准）。若无海外 Apple ID 或不想付费，可参考 [iOS 客户端指南](/clients/ios/) 了解 Hiddify / Karing / Streisand 等免费替代工具。

### 2. 添加机场订阅链接
1. 在 Safari 登录机场面板，复制通用订阅或 Shadowrocket 专用订阅链接（先在 [兼容矩阵](/clients/) 核实品牌支持第三方订阅，如 [光速云](/brands/airport/guangsu/)、[小明 Cloud](/brands/airport/xiaoming-cloud/)）。
2. 打开 Shadowrocket，点击右上角 **`+`** 号。
3. 第一行「类型」选择 **`Subscribe`**。
4. 在 `URL` 栏粘贴订阅链接，「备注」填入机场名称，点击右上角「完成」。

### 3. 开启「配置」规则分流模式
1. 返回 Shadowrocket 首页，点击 **「全局路由」**，选择 **「配置（Config）」**。
2. 底部导航切到「配置」页，确认已启用内置默认规则或机场下发的分流规则文件。
3. 回到首页选中目标节点（日常选香港/台湾，使用 ChatGPT/Claude/Gemini 切日本/新加坡/美国），打开顶部连接开关并同意 iOS 系统添加 VPN 配置。

### 4. 开启自动后台更新
进入「设置 → 订阅」，打开「打开时更新」与「自动后台更新」，确保节点维护后手机端自动同步。

## 二、常见错误排查

- **导入后节点为空**：确认套餐未过期、未误复制 Clash YAML 专链，或先关闭当前连接后在 Wi-Fi / 5G 切换重试。
- **开启小火箭后微信图片发不出去 / 淘宝极慢**：99% 是首页「全局路由」选成了「代理」，改回「配置」即可秒恢复。

## 三、关联专题与延伸阅读

- **所属专题**：[Shadowrocket 小火箭专题](/clients/shadowrocket/) ｜ [iOS 客户端指南](/clients/ios/)
- **关联文章**：[ChatGPT 地区限制与降智排障](/articles/chatgpt-region-error-fix/) ｜ [所有节点超时 6 步定位](/articles/all-nodes-timeout-fix/)
