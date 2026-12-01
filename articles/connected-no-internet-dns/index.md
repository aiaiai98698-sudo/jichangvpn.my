---
title: 节点已连接但打不开网页怎么办？系统代理冲突与DNS异常修复指南
description: 解决代理节点延迟正常却无法加载网页、浏览器提示ERR_CONNECTION_REFUSED或DNS_PROBE_FINISHED_NXDOMAIN以及关闭代理后电脑断网的系统排障步骤。
date: 2026-12-01
updated: 2026-12-01
parentTopic: 故障排查
primaryKeyword: 代理节点已连接但打不开网页与DNS异常修复
searchIntent: Troubleshooting
---

# 节点已连接但打不开网页怎么办？系统代理冲突与 DNS 修复

> **核心结论（Answer-First）**：客户端测速有 30ms 延迟，说明**你和海外节点之间的隧道是通的**；网页打不开几乎 100% 是**本地流量没有正确交给客户端（系统代理未开/插件冲突）**，或者**本机 DNS 解析异常**所致。

## 一、四步定位与修复操作

### 1. 检查客户端「系统代理」总开关
选中节点不等于开启代理！在 Clash Verge Rev / v2rayN 中务必确认 **「系统代理（System Proxy）」** 处于开启状态，且顶部模式为 **「规则（Rule）」**。

### 2. 用浏览器无痕模式排查扩展插件冲突
如果 Chrome/Edge 安装了旧版 SwitchyOmega、去广告代理扩展或其他 VPN 浏览器插件，它们会强行覆盖系统代理端口（例如指向已经关闭的 10809 端口）导致报错 `ERR_CONNECTION_REFUSED`。
- **修复**：打开浏览器无痕窗口（默认禁用扩展）测试；若无痕正常，停用冲突的代理插件即可。

### 3. 修复本地 DNS 污染与缓存异常
若浏览器提示 `DNS_PROBE_FINISHED_NXDOMAIN`：
- 将系统网卡 IPv4/IPv6 的 DNS 恢复为 **「自动获取」**，不要填写已经失效的冷门静态 DNS。
- 保持 Clash 订阅自带的 `Fake-IP` 默认配置，切勿随意删改配置文件中的 DNS 段。
- Windows 用户可在命令行执行 `ipconfig /flushdns` 清理本地 DNS 缓存。

### 4. 解决“关掉代理软件后电脑直接断网”
软件异常崩溃退出时可能残留系统代理开关：
- **Windows**：打开「设置 → 网络和 Internet → 代理」→ 手动关闭「使用代理服务器」。
- **macOS**：打开「系统设置 → 网络 → 详细信息 → 代理」→ 取消勾选 HTTP/HTTPS/SOCKS 代理。

## 二、关联专题与延伸阅读

- **所属专题**：[故障排查诊断中心](/help/troubleshooting/)
- **关联文章**：[所有机场节点突然超时 6 步定位](/articles/all-nodes-timeout-fix/) ｜ [Clash Verge Rev 完整配置指南](/articles/clash-verge-rev-setup/)
