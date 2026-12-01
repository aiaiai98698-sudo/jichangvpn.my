---
title: Clash Verge Rev 安装、导入订阅与 TUN 模式完整配置指南（2026）
description: Windows、macOS与Linux桌面端Clash Verge Rev从官方下载、导入Clash YAML订阅、规则分流设置到TUN服务模式开启的完整分步实操教程。
date: 2026-12-01
updated: 2026-12-01
parentTopic: 客户端软件
primaryKeyword: Clash Verge Rev安装、导入订阅与TUN模式设置
searchIntent: How-to
---

# Clash Verge Rev 安装、导入订阅与 TUN 模式完整配置指南

> **核心结论（Answer-First）**：**Clash Verge Rev** 是原版 Clash for Windows 停更后最成熟的跨平台桌面继任者（内置 Mihomo 内核，支持 VLESS / Trojan / Shadowsocks / Hysteria 2）。完成配置仅需 4 步：**① 从官方 GitHub Releases 下载匹配芯片架构的安装包 → ② 在「订阅」页粘贴机场 Clash 订阅链接并选中 → ③ 在「代理」页选择「规则模式（Rule）」与可用节点 → ④ 开启「系统代理」（如需接管终端/游戏则安装服务模式后开启 TUN）。**

## 一、适用系统与准备事项

- **支持系统**：Windows 10/11（`x64` / `arm64`）、macOS（区分 Apple Silicon `aarch64` 与 Intel `x64`）、Linux（`.deb` / `.rpm` / `AppImage`）。
- **前置准备**：一条支持 Clash 格式的机场订阅链接（可先查阅 [32 家机场 × 客户端兼容矩阵](/clients/)，例如 [光速云](/brands/airport/guangsu/)、[小明 Cloud](/brands/airport/xiaoming-cloud/)、[速界](/brands/airport/sujie/) 均明确支持第三方订阅）；确保系统自动同步网络时间。

## 二、分步实操配置流程

### 步骤 1：从官方仓库安全下载安装
前往 [Windows 客户端指南](/clients/windows/) 或 [macOS 客户端指南](/clients/macos/) 提供的官方 GitHub 仓库下载最新 Release，切勿使用搜索引擎不明中文打包站。

### 步骤 2：导入机场 Clash 订阅链接
1. 登录机场面板，复制 **Clash 专用订阅链接**。
2. 打开 Clash Verge Rev，点击左侧菜单 **「订阅（Profiles）」**。
3. 将链接粘贴到顶部输入框，点击 **「导入（Import）」**。
4. 导入成功后，**单击新出现的配置卡片**使其高亮选中（未选中不会生效）。

### 步骤 3：配置规则模式与地区节点
1. 点击左侧 **「代理（Proxies）」**，确认顶部模式为 **「规则（Rule）」**（确保国内网站直连、海外网站走代理）。
2. 在「节点选择」策略组点击测速按钮，选择延迟低且稳定的香港/台湾/新加坡/日本节点；若订阅内含独立 AI 策略组，将其指向日本/新加坡/美国节点。

### 步骤 4：开启系统代理或 TUN 模式
- **日常网页浏览**：进入左侧 **「设置（Settings）」** → 打开 **「系统代理（System Proxy）」** 开关即可。
- **终端 / Git / 游戏全接管（TUN 模式）**：在设置页先点击 **「服务模式（Service Mode）」右侧安装图标** 并授权管理员权限 → 安装完成后打开 **「虚拟网卡模式（TUN Mode）」** 开关。

## 三、成功验证与 3 个高频报错处理

- **验证**：同时打开国内主流网站（验证直连不卡）与海外常用网站（验证正常加载）。
- **报错 1：导入订阅失败** → 先关闭旧代理再重试；核实该机场是否仅支持专属客户端。
- **报错 2：开启 TUN 后断网** → 退出同时运行的其他 VPN/游戏加速器（如 FortiClient / Radmin VPN）避免虚拟网卡路由冲突。
- **报错 3：关闭软件后电脑断网** → 在系统代理设置中手动关闭代理服务器。详见 [节点已连接但打不开网页排障](/articles/connected-no-internet-dns/)。

## 四、关联专题与延伸阅读

- **所属专题**：[Clash / Mihomo 客户端专题](/clients/clash/) ｜ [客户端软件中心](/clients/)
- **关联文章**：[v2rayN 与 v2rayNG 导入教程](/articles/v2rayn-v2rayng-guide/) ｜ [节点连接成功打不开网页修复](/articles/connected-no-internet-dns/)
