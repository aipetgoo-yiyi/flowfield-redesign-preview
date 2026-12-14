/* ==========================================================================
   Flowfield 流域科技 · V2 国际一线大厂级官网交互引擎
   模块：
   1. 真实 R2 7 条 MP4 样片数据 & 首屏 AI 编导 X-Ray 实时同步
   2. Flowfield AI 售前内容引擎（4 阶段多智能体实时推演 + 自定义链接解析）
   3. 16:9 真实大片左右视觉对比滑块
   4. 可筛选 9:16 样片剧场 + Cinema Lightbox 拆解弹窗
   5. 5×5×5×4=500 正交矩阵浏览器 + 交付周期测算器
   6. 3 步轻表单 + 实时飞书卡片/多维表格推送模拟器
   7. GEO / SEO 透视模式（页面实体标注 + 4 Tab 战略抽屉 + 4 大 AI 引擎引用模拟）
   8. 真实中英双语切换 + 智能避让悬浮条
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. 核心实测资产数据（100% 对齐 assets/media-manifest.json）
     ------------------------------------------------------------------------ */
  const REAL_VIDEOS = [
    {
      id: 'dzcelxyvh6-01',
      handle: '@dzcelxyvh6',
      videoUrl: 'https://pub-b8995e087ba3451b916cb8533758498a.r2.dev/flowfield/site-v1/media/tiktok/dzcelxyvh6-01.mp4',
      posterUrl: 'https://pub-b8995e087ba3451b916cb8533758498a.r2.dev/flowfield/site-v1/media/tiktok/dzcelxyvh6-01.webp',
      permalink: 'https://www.tiktok.com/@dzcelxyvh6/video/7647980616738196756',
      categoryKey: 'accessories',
      categoryZh: '配饰皮具',
      categoryEn: 'Accessories',
      titleZh: '多卡位腕带零钱包 · 第一视角现金实装演示',
      titleEn: 'Wristlet Card Wallet · POV Cash & Card Load Test',
      playsLabel: '60.3万播放',
      playsEn: '603K Views',
      likes: '1,398',
      collects: '368',
      engagement: '0.33%',
      xray: [
        { range: '0-3s', start: 0, stageZh: '痛点钩子', stageEn: 'Pain Hook', note: '手持高饱和亮粉卡包居中定帧，桌面铺开纸币与银行卡瞬间抓眼。' },
        { range: '3-8s', start: 3, stageZh: '实物锁帧', stageEn: 'Product Lock', note: '拉链顺滑开合 + 皮质压纹与缝线近景 1:1 零畸变还原。' },
        { range: '8-12s', start: 8, stageZh: '信任证明', stageEn: 'Proof', note: '实装多张卡与硬币展示容量与便携腕带，消除「太小装不下」疑虑。' },
        { range: '12-15s', start: 12, stageZh: '转化收口', stageEn: 'CTA Close', note: '利落单手拎起收尾，引导点击小黄车/独立站立即选色下单。' }
      ]
    },
    {
      id: 'hngv4riug7-01',
      handle: '@hngv4riug7',
      videoUrl: 'https://pub-b8995e087ba3451b916cb8533758498a.r2.dev/flowfield/site-v1/media/tiktok/hngv4riug7-01.mp4',
      posterUrl: 'https://pub-b8995e087ba3451b916cb8533758498a.r2.dev/flowfield/site-v1/media/tiktok/hngv4riug7-01.jpg',
      permalink: 'https://www.tiktok.com/@hngv4riug7/video/7651076166086085909',
      categoryKey: 'bags',
      categoryZh: '箱包通勤',
      categoryEn: 'Bags & Commute',
      titleZh: '莫兰迪棕大容量旅行托特包 · 居家实景开箱',
      titleEn: 'Taupe Weekender Tote · Authentic Home Unboxing',
      playsLabel: '31.4万播放',
      playsEn: '314K Views',
      likes: '954',
      collects: '316',
      engagement: '0.44%',
      xray: [
        { range: '0-3s', start: 0, stageZh: '痛点钩子', stageEn: 'Pain Hook', note: '真实居家床品自然光环境入镜，彻底消解生硬棚拍广告感。' },
        { range: '3-8s', start: 3, stageZh: '实物锁帧', stageEn: 'Product Lock', note: '手部真实按压包身展示哑光皮感与挺括廓形，配件肩带同框。' },
        { range: '8-12s', start: 8, stageZh: '信任证明', stageEn: 'Proof', note: '防尘袋与分层拉链细节呈现，建立高性价比品质信任。' },
        { range: '12-15s', start: 12, stageZh: '转化收口', stageEn: 'CTA Close', note: '短途差旅/健身一包搞定场景锚定，促成即时收藏与加购。' }
      ]
    },
    {
      id: 'fq9czyepq5-01',
      handle: '@fq9czyepq5',
      videoUrl: 'https://pub-b8995e087ba3451b916cb8533758498a.r2.dev/flowfield/site-v1/media/tiktok/fq9czyepq5-01.mp4',
      posterUrl: 'https://pub-b8995e087ba3451b916cb8533758498a.r2.dev/flowfield/site-v1/media/tiktok/fq9czyepq5-01.jpg',
      permalink: 'https://www.tiktok.com/@fq9czyepq5/video/7670716990285303048',
      categoryKey: 'apparel',
      categoryZh: '服饰穿搭',
      categoryEn: 'Apparel Try-On',
      titleZh: '欧美修身坑条背心连衣裙 · 真人镜前试穿种草',
      titleEn: 'Ribbed Bodycon Dress · Native Mirror Try-On UGC',
      playsLabel: '10.1万播放',
      playsEn: '101K Views',
      likes: '1,329',
      collects: '424',
      engagement: '2.03%',
      xray: [
        { range: '0-3s', start: 0, stageZh: '痛点钩子', stageEn: 'Pain Hook', note: '真实欧美审美博主自信镜前开场，互动率高达 2.03%。' },
        { range: '3-8s', start: 3, stageZh: '实物锁帧', stageEn: 'Product Lock', note: '肩带字母织带与收腰剪裁版型清晰锁帧，不走形不穿帮。' },
        { range: '8-12s', start: 8, stageZh: '信任证明', stageEn: 'Proof', note: '自然走动与转身展示弹力贴合度，还原真实上身效果。' },
        { range: '12-15s', start: 12, stageZh: '转化收口', stageEn: 'CTA Close', note: '收藏 424 / 转发 302 强种草结构，直接带动同款转化。' }
      ]
    },
    {
      id: 'dzcelxyvh6-02',
      handle: '@dzcelxyvh6',
      videoUrl: 'https://pub-b8995e087ba3451b916cb8533758498a.r2.dev/flowfield/site-v1/media/tiktok/dzcelxyvh6-02.mp4',
      posterUrl: 'https://pub-b8995e087ba3451b916cb8533758498a.r2.dev/flowfield/site-v1/media/tiktok/dzcelxyvh6-02.webp',
      permalink: 'https://www.tiktok.com/@dzcelxyvh6/video/7652977284600565013',
      categoryKey: 'accessories',
      categoryZh: '配饰皮具',
      categoryEn: 'Accessories',
      titleZh: '翻包杂乱痛点切入 · 零钱与小物件收纳反转',
      titleEn: 'Messy Bag Pain Hook · Coin & Essentials Organizer',
      playsLabel: '4.5万播放',
      playsEn: '45K Views',
      likes: '84',
      collects: '17',
      engagement: '0.25%',
      xray: [
        { range: '0-3s', start: 0, stageZh: '痛点钩子', stageEn: 'Pain Hook', note: '双手翻找散落硬币与杂物的经典 POV 焦虑开场，直击共鸣。' },
        { range: '3-8s', start: 3, stageZh: '实物锁帧', stageEn: 'Product Lock', note: '快速切入收纳卡包方案，展示拉链隔层井然有序。' },
        { range: '8-12s', start: 8, stageZh: '信任证明', stageEn: 'Proof', note: '收纳前后同包对比，直观呈现找东西省时省心。' },
        { range: '12-15s', start: 12, stageZh: '转化收口', stageEn: 'CTA Close', note: '高复购实用小单品收口，降低决策门槛。' }
      ]
    },
    {
      id: 'hngv4riug7-02',
      handle: '@hngv4riug7',
      videoUrl: 'https://pub-b8995e087ba3451b916cb8533758498a.r2.dev/flowfield/site-v1/media/tiktok/hngv4riug7-02.mp4',
      posterUrl: 'https://pub-b8995e087ba3451b916cb8533758498a.r2.dev/flowfield/site-v1/media/tiktok/hngv4riug7-02.jpg',
      permalink: 'https://www.tiktok.com/@hngv4riug7/video/7651300848332492053',
      categoryKey: 'bags',
      categoryZh: '箱包通勤',
      categoryEn: 'Bags & Commute',
      titleZh: '复古深棕皮质翻盖斜挎包 · 礼盒拆箱质感特写',
      titleEn: 'Espresso Leather Flap Bag · Gift Box Unboxing',
      playsLabel: '2.3万播放',
      playsEn: '23K Views',
      likes: '53',
      collects: '6',
      engagement: '0.30%',
      xray: [
        { range: '0-3s', start: 0, stageZh: '痛点钩子', stageEn: 'Pain Hook', note: '烫金礼袋与黑棕皮包同框拆箱，营造轻奢礼赠惊喜感。' },
        { range: '3-8s', start: 3, stageZh: '实物锁帧', stageEn: 'Product Lock', note: '复古按扣金属件与皮面柔光特写，放大质感价值。' },
        { range: '8-12s', start: 8, stageZh: '信任证明', stageEn: 'Proof', note: '多角度展示车线与包身厚度，打破低价廉价疑虑。' },
        { range: '12-15s', start: 12, stageZh: '转化收口', stageEn: 'CTA Close', note: '约会/送礼双场景收口，引导点击看配色。' }
      ]
    },
    {
      id: 'oolzzshnl6-01',
      handle: '@oolzzshnl6',
      videoUrl: 'https://pub-b8995e087ba3451b916cb8533758498a.r2.dev/flowfield/site-v1/media/tiktok/oolzzshnl6-01.mp4',
      posterUrl: 'https://pub-b8995e087ba3451b916cb8533758498a.r2.dev/flowfield/site-v1/media/tiktok/oolzzshnl6-01.webp',
      permalink: 'https://www.tiktok.com/@oolzzshnl6/video/7651303741018197269',
      categoryKey: 'bags',
      categoryZh: '箱包通勤',
      categoryEn: 'Bags & Commute',
      titleZh: '樱花粉通勤电脑托特包 · MacBook 装机实测',
      titleEn: 'Blush Commuter Tote · Laptop Capacity Test',
      playsLabel: '2.0万播放',
      playsEn: '20K Views',
      likes: '17',
      collects: '8',
      engagement: '0.12%',
      xray: [
        { range: '0-3s', start: 0, stageZh: '痛点钩子', stageEn: 'Pain Hook', note: '办公书桌直接将整台笔记本滑入托特包，0 废话功能验证。' },
        { range: '3-8s', start: 3, stageZh: '实物锁帧', stageEn: 'Product Lock', note: '展示内胆拉链袋与樱花粉柔和色泽，兼顾颜值与实用。' },
        { range: '8-12s', start: 8, stageZh: '信任证明', stageEn: 'Proof', note: '搭配同色系化妆包与笔记本实测，通勤人群一眼代入。' },
        { range: '12-15s', start: 12, stageZh: '转化收口', stageEn: 'CTA Close', note: '直击学生党与职场女性刚需，稳定承接搜索与推荐流量。' }
      ]
    },
    {
      id: 'oolzzshnl6-02',
      handle: '@oolzzshnl6',
      videoUrl: 'https://pub-b8995e087ba3451b916cb8533758498a.r2.dev/flowfield/site-v1/media/tiktok/oolzzshnl6-02.mp4',
      posterUrl: 'https://pub-b8995e087ba3451b916cb8533758498a.r2.dev/flowfield/site-v1/media/tiktok/oolzzshnl6-02.webp',
      permalink: 'https://www.tiktok.com/@oolzzshnl6/video/7645365149586738453',
      categoryKey: 'accessories',
      categoryZh: '配饰皮具',
      categoryEn: 'Accessories',
      titleZh: '波西米亚编织提花卡包 · 自然光面料纹路特写',
      titleEn: 'Woven Geometric Wristlet · Daylight Texture Close-Up',
      playsLabel: '1.5万播放',
      playsEn: '15K Views',
      likes: '30',
      collects: '5',
      engagement: '0.26%',
      xray: [
        { range: '0-3s', start: 0, stageZh: '痛点钩子', stageEn: 'Pain Hook', note: '自然窗光实拍美式复古编织提花纹，质感差异化一眼出挑。' },
        { range: '3-8s', start: 3, stageZh: '实物锁帧', stageEn: 'Product Lock', note: '皮革贴标、织物肌理与拉链金属扣清晰锐利。' },
        { range: '8-12s', start: 8, stageZh: '信任证明', stageEn: 'Proof', note: '原木桌面与生活化背景增强真实度，无精修失真感。' },
        { range: '12-15s', start: 12, stageZh: '转化收口', stageEn: 'CTA Close', note: '细分审美人群精准测爆样本，适合多花色矩阵放量。' }
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     2. AI 售前内容引擎预设 SKU 数据库
     ------------------------------------------------------------------------ */
  const AI_PRESETS = {
    rawbrave: {
      name: '北美重磅男装 RAWBRAVE · 420GSM 机能夹克',
      url: 'https://shop.tiktok.com/product/rawbrave-420gsm-heavyweight-jacket',
      market: '北美（英语）',
      channel: 'TikTok Shop',
      thumb: 'assets/compare-flowfield-craft.jpg',
      factSummary: '420GSM 精梳重磅棉混纺 · YKK 哑光金属拉链 · 落肩挺括剪裁 · 左胸刺绣标',
      logs: [
        { ts: '00.12s', cls: '', text: '[Agent 1] 抓取商品结构与材质参数：420GSM 重磅面料 / 哑光金属五金 / 1:1 刺绣锁定' },
        { ts: '00.46s', cls: 'log-ok', text: '[Agent 1] 《商品事实卡》生成完成（视觉校验锚点 6 项，严禁变形区 3 处）' },
        { ts: '00.92s', cls: '', text: '[Agent 2] 检索北美 1K–10K 粉男装 KOC 高完播样本 148 条，锁定「街头拉链微距 + Fit-Check」母结构' },
        { ts: '01.24s', cls: 'log-warn', text: '[Agent 3] 拦截 2 处高危宣称（"永不起球 / 绝对防水"），已自动重写为 FTC 安全实测表述' },
        { ts: '01.74s', cls: 'log-ok', text: '[Agent 4] 生成 5×5×5×4 = 500 条正交测爆矩阵 + 3 条即拍级分镜脚本（0 重复率验证通过）' }
      ],
      matrix: {
        audiences: ['22–32岁美式街头男', '健身房通勤青年', '极简工装爱好者', '秋冬季礼赠女友', '小个子显挺括人群'],
        scenes: ['SoHo 黄金时段街拍', '清晨咖啡店取餐', '室内全身镜 Fit-Check', '微风户外拉链特写', '双肩包通勤叠穿'],
        hooks: ['0-3s 微距拉链清脆声拦停', '普通薄外套对比塌肩反差', '420GSM 重磅捏感特写', '“别再买 $40 软塌夹克”', '男友衣柜开箱第一视角'],
        proofs: ['机洗 10 次领口对比实证', '手掌平压回弹挺括度', '多角度走线与五金特写', '178cm/75kg 上身尺码实测']
      },
      scripts: [
        {
          title: '脚本 #01 · 微距拉链听觉反差钩子（Fit-Check 结构）',
          badge: '预计 3s 停留 ↑ · 15s',
          body: '【0-3s】黄金时段街头近景，手指干脆拉上哑光金属拉链（收音清脆），口播："Stop buying paper-thin jackets that lose shape in two washes." 【3-8s】420GSM 面料织纹与双车线 1:1 锁帧特写。【8-12s】自然转身展示落肩挺括廓形。【12-15s】袖口收尾引导点击小黄车选尺码。'
        },
        {
          title: '脚本 #02 · 普通薄外套 vs 420GSM 挺括对比（痛点反转）',
          badge: '高转化投流型 · 15s',
          body: '【0-3s】左手拎起软塌廉价外套，右手切入深墨绿重磅夹克自然立领。【3-8s】手指轻弹肩线展示结构支撑感，左胸刺绣零变形锁定。【8-12s】搭配卫衣与工装裤 3 套日常叠穿快切。【12-15s】字幕标注真实克重参数，引导加购。'
        },
        {
          title: '脚本 #03 · 女友视角的秋冬送礼开箱（低粉 KOC 居家自然光）',
          badge: '高收藏种草型 · 12s',
          body: '【0-3s】窗边自然光拆开磨砂包装袋："Found the only heavyweight jacket my boyfriend wears every single day." 【3-8s】手指抚摸面料肌理与内里包边走线。【8-12s】实穿上身自然微笑互动收口。'
        }
      ],
      compliance: [
        { safe: false, head: '⚠ 拦截绝对化质量宣称（Gate #3 · FTC 红线）', text: '原详情页含 "100% never shrinks / indestructible" —— 已替换为可验证表述："420GSM structured cotton blend built for daily wear"。' },
        { safe: false, head: '⚠ 锁定 Logo 与拉链结构防畸变（Gate #2 · 1:1 事实卡）', text: '针对服饰类高发 AI 手指穿帮与文字乱码，强制启用《商品事实卡》逐帧审核，首批 20 条由前广电编导人工签核。' },
        { safe: true, head: '✓ TikTok AIGC 与商业披露台账就绪（Gate #6）', text: '交付台账将自动附带 TikTok Shop 美区 AIGC 标签开启建议与商用免版税音乐授权编号。' }
      ]
    },
    fireplace: {
      name: '欧美冷雾壁炉 · 3D 水雾仿真壁炉（大件家居 DTC）',
      url: 'https://www.amazon.com/dp/B09WATER-VAPOR-FIREPLACE',
      market: '北美 / 欧洲（英/德）',
      channel: '独立站 / Meta',
      thumb: 'assets/studio-command-center.jpg',
      factSummary: '超声波冷雾 LED 拟真火焰 · 可空手触碰零烫伤 · 免烟道插电即用 · 静音加湿氛围',
      logs: [
        { ts: '00.14s', cls: '', text: '[Agent 1] 识别高客单大件家居 SKU：免寄样策略启动，提取火焰光影、水箱结构与安全核心卖点' },
        { ts: '00.49s', cls: 'log-ok', text: '[Agent 1] 《商品事实卡》完成：锁定火焰冷雾颗粒质感与外壳比例，规避虚假火苗特效' },
        { ts: '00.98s', cls: '', text: '[Agent 2] 匹配欧美家居低粉 KOC 高互动结构：「手伸进火焰 0 烫伤反差」前 3 秒完播模型' },
        { ts: '01.31s', cls: 'log-warn', text: '[Agent 3] 拦截 1 处安全误导表述（"绝对无隐患取暖器"），明确标注「装饰性冷雾壁炉」边界' },
        { ts: '01.81s', cls: 'log-ok', text: '[Agent 4] 输出 500 条跨客厅/民宿/有宠家庭测试矩阵 + 3 条高网感分镜脚本' }
      ],
      matrix: {
        audiences: ['欧美公寓租房族', '有娃/有宠安全敏感家庭', '精品民宿/设计师主理人', '极简轻奢装修业主', '冬季氛围感爱好者'],
        scenes: ['雨夜暖光客厅', '宠物猫凑近火焰好奇', '现代极简卧室电视墙', '免打孔嵌入式安装实景', '朋友聚会微醺餐边柜'],
        hooks: ['0-3s 直接把手伸进熊熊火焰中', '“公寓没烟囱怎么装真壁炉感？”', '猫咪贴脸看火主人完全不慌', '加水 10 秒瞬间燃起 3D 冷雾火', '关灯前后客厅高级感一秒切换'],
        proofs: ['手指穿过冷雾不烫手实测', '纸巾靠近火焰不燃烧演示', '仅需纯净水+插座极简结构', '夜间低分贝运行氛围体验']
      },
      scripts: [
        {
          title: '脚本 #01 · 手伸进火焰视觉反差钩子（强拦停）',
          badge: '视觉冲击 No.1 · 15s',
          body: '【0-3s】暗调高级客厅，真实手掌径直穿过橘红跳动火焰："Yes, I just put my hand inside my fireplace—because it is pure cool mist." 【3-8s】俯拍水雾细腻光影与哑光金属面板 1:1 锁帧。【8-12s】拉远展现整面客厅氛围升级。【12-15s】引导独立站查看尺寸规格。'
        },
        {
          title: '脚本 #02 · 有宠有娃家庭安全痛点（情感信任）',
          badge: '高客单转化 · 15s',
          body: '【0-3s】金毛犬趴在壁炉边打盹特写，字幕："The only fireplace I trust around my dog." 【3-8s】演示仅倒入纯净水 + 一键遥控调色。【8-12s】展示零烟味、免烟道改造对比。【12-15s】引导点击领限时居家方案。'
        },
        {
          title: '脚本 #03 · 租房党 5 分钟客厅氛围改造（KOC 种草）',
          badge: '高转发结构 · 12s',
          body: '【0-3s】略显冰冷的出租屋白墙开场 → 切入开启冷雾壁炉的暖调光影反转。【3-8s】近景展示无需凿墙直接置入电视柜台面。【8-12s】雨声白噪音配乐收尾，激发收藏分享。'
        }
      ],
      compliance: [
        { safe: false, head: '⚠ 明确「非取暖火焰」真实属性（Gate #3 & #4）', text: '严禁暗示具备大功率电暖器效果或医疗加湿功效；白名单限定为 "Decorative cool-mist ambiance, safe to touch"。' },
        { safe: true, head: '✓ 零跨国寄样即可实现 500 条欧美居家实景（效率优势）', text: '省去重货海运寄样 45 天等待与海外棚拍高额费用，20 条打样校准锁定面板与火焰比例。' },
        { safe: true, head: '✓ 欧盟 CE/AIGC 披露合规核查就绪（Gate #6）', text: '针对欧洲独立站与 Meta 投流，台账附带欧盟 AI 法案第 50 条透明度标注指引。' }
      ]
    },
    curtain: {
      name: '德国定制罗马帘 · 极简透光柔纱帘（德语独立站）',
      url: 'https://de-home-store.example/products/minimalist-roman-rollo',
      market: '欧洲（德语 / 英语）',
      channel: '独立站 / Meta',
      thumb: 'assets/product-curtain-rollo.webp',
      factSummary: '德式极简亚麻感柔光织物 · 侧拉链静音升降 · 免钻孔夹装适配德式内倒窗',
      logs: [
        { ts: '00.11s', cls: '', text: '[Agent 1] 解析德国定制家纺图谱：织物透光率、免打孔窗框夹具与收拢褶皱 1:1 锚定' },
        { ts: '00.44s', cls: 'log-ok', text: '[Agent 1] 识别关键文化差异：德国消费者反感美式夸大叫卖，切换「理性克制建筑光影」基调' },
        { ts: '00.89s', cls: '', text: '[Agent 2] 匹配德语区家居 KOC 高留存结构：窗框实测安装 + 清晨自然光柔化对比' },
        { ts: '01.21s', cls: 'log-warn', text: '[Agent 3] 拦截 3 处机翻生硬德语与欧盟夸张节能宣称，切换母语级克制表达' },
        { ts: '01.68s', cls: 'log-ok', text: '[Agent 4] 生成 500 条德/英双语测爆矩阵 + 3 条建筑美学分镜脚本' }
      ],
      matrix: {
        audiences: ['德国租房免打孔刚需族', '北欧/包豪斯极简家装业主', '居家办公防眩光人群', '注重隐私的一楼住户', '翻新旧公寓年轻夫妻'],
        scenes: ['慕尼黑清晨阳光书房', '德式内倒窗免钻孔安装', '午后咖啡角柔光特写', '夜间开灯防透视实测', '客厅整面落地窗定制'],
        hooks: ['0-3s 窗框卡扣 30 秒免钻孔安装', '刺眼西晒 vs 亚麻柔光一拉切换', '“租房退租不留一个洞”德语字幕', '微距亚麻织物透光肌理呼吸感', '静音升降拉绳丝滑特写'],
        proofs: ['德式 Kipfenster 内倒窗不卡顿演示', '毫米级定制宽度贴合实测', '自然光下不发灰材质细节', '拆洗便捷结构拆解']
      },
      scripts: [
        {
          title: '脚本 #01 · 德式内倒窗免钻孔实证（刚需破冰）',
          badge: '德国高点击 · 15s',
          body: '【0-3s】干净极简白墙窗边，双手无工具卡上 Klemmfix 夹具，德语配音："Kein Bohren, keine Schäden beim Auszug." 【3-8s】顺滑拉动罗马帘呈现整齐水平褶皱，材质透光纹路 1:1 锁帧。【8-12s】打开德式内倒窗验证稳固不晃动。【12-15s】引导独立站输入窗宽测价。'
        },
        {
          title: '脚本 #02 · 刺眼强光 → 柔和漫射建筑光影对比',
          badge: '高审美品牌感 · 12s',
          body: '【0-3s】桌面笔记本屏幕反光刺眼痛点切入 → 缓缓放下透光罗马帘，室内瞬间柔和。【3-8s】微距扫过亚麻织物纹理与底部配重杆。【8-12s】克制德语字幕收口，强调定制质感。'
        },
        {
          title: '脚本 #03 · 德语区母语 KOC 居家翻新前后',
          badge: '独立站投流 · 15s',
          body: '【0-3s】空荡单调租房窗台开场。【3-8s】3 分钟换装定制暖白罗马帘过程快切。【8-12s】搭配绿植与原木桌营造包豪斯质感。【12-15s】引导领取免费面料色卡或在线定制。'
        }
      ],
      compliance: [
        { safe: false, head: '⚠ 严禁欧盟无依据“节能降耗 %”宣称（Gate #3 · EU 广告规范）', text: '删除未附第三方实验室报告的 "Sparen Sie 35% Heizkosten"，改为光影控制与免钻孔结构实证。' },
        { safe: true, head: '✓ 德语母语级文化校准通过（非机器翻译）', text: '采用地道建筑与家居德语术语（Klemmfix / Maßanfertigung / Lichtdurchlässig），消除翻译腔跳失。' },
        { safe: true, head: '✓ EU AI Act 第 50 条透明度披露就绪（Gate #6）', text: '交付清单逐条标明 AI 合成属性与独立站/Meta 投放合规披露建议。' }
      ]
    },
    socks: {
      name: '美区渐变压缩运动袜 · 20-30mmHg 梯度支撑（Amazon + TK）',
      url: 'https://www.amazon.com/dp/B08COMPRESSION-PRO-SOCKS',
      market: '北美（英语）',
      channel: 'Amazon 站内外',
      thumb: 'https://pub-b8995e087ba3451b916cb8533758498a.r2.dev/flowfield/site-v1/media/tiktok/fq9czyepq5-01.jpg',
      factSummary: '分区渐进式弹力针织 · 透气网眼脚背 · 加厚防磨足弓支撑 · 多配色 3 双装',
      logs: [
        { ts: '00.13s', cls: '', text: '[Agent 1] 拆解功能性纺织品卖点：足弓环状加压纹路、透气网格与多配色 SKU 锁帧' },
        { ts: '00.47s', cls: 'log-ok', text: '[Agent 1] 识别多受众跨场景高潜力（医护 12h 班次 / 长途飞行 / 跑步健身 / 教师站立）' },
        { ts: '00.94s', cls: '', text: '[Agent 2] 匹配美区低粉 KOC 真实体验口吻：下班脱鞋瞬间脚踝舒适感叙事' },
        { ts: '01.29s', cls: 'log-warn', text: '[Agent 3] 高危拦截 4 处 FDA 医疗器械禁词（"治疗静脉曲张/消除水肿"），已切换日常舒适支撑表述' },
        { ts: '01.76s', cls: 'log-ok', text: '[Agent 4] 生成 500 条分人群正交测试矩阵 + 3 条即拍级合规分镜脚本' }
      ],
      matrix: {
        audiences: ['12小时轮班护士/医护', '10km+ 晨跑与健身人群', '跨洲长途出差飞行党', '餐饮/零售久站工作者', '户外徒步中老年人群'],
        scenes: ['医院夜班更衣室换鞋', '清晨公园跑道系鞋带', '机场登机前长途穿搭', '下班回家沙发放松', '洗衣机洗后弹力回弹测试'],
        hooks: ['0-3s “12小时夜班后唯一救了双脚的袜子”', '双手横向强力拉扯展示高弹不松垮', '跑鞋+压缩袜透气网眼微距', '长途 11 小时航班随身包必备', '普通棉袜滑落 vs 贴合防滑对比'],
        proofs: ['脚背透气网眼透光特写', '足弓分区加厚针织细节', '多次拉伸迅速回弹实测', '3双高颜值配色开箱']
      },
      scripts: [
        {
          title: '脚本 #01 · 12 小时轮班医护人群痛点共鸣',
          badge: '高复购主力人群 · 15s',
          body: '【0-3s】穿磨砂工装与运动鞋准备上班第一视角："If you are on your feet for 12-hour shifts, stop wearing flat cotton socks." 【3-8s】近景展示足弓分区编织纹路与跟腱防磨护垫 1:1 还原。【8-12s】上脚穿脱顺滑不勒小腿演示。【12-15s】引导 Amazon / 小黄车选 3-Pack 配色。'
        },
        {
          title: '脚本 #02 · 晨跑防滑与透气网眼微距实测',
          badge: '运动垂直受众 · 15s',
          body: '【0-3s】跑鞋落地慢动作 + 镜头推至透气脚背网眼。【3-8s】拉扯袜筒展示紧致贴合不滑落。【8-12s】多配色快切展示日常百搭。【12-15s】引导点击看尺码对照表。'
        },
        {
          title: '脚本 #03 · 长途航班随身清单种草（高客单多件装）',
          badge: '跨场景破圈 · 12s',
          body: '【0-3s】登机箱打包 POV："My #1 non-negotiable for any flight over 5 hours." 【3-8s】取出 3 双独立包装展示轻薄亲肤质感。【8-12s】机舱靠窗舒适伸腿画面收口。'
        }
      ],
      compliance: [
        { safe: false, head: '⚠ 严格拦截 FDA 医疗功效词（Gate #3 · 最高危红线）', text: '禁用 "cures varicose veins / treats edema / medical grade therapy"；全量替换为安全日常表述："graduated snug support for long shifts, flights, and workouts"。' },
        { safe: false, head: '⚠ 严禁伪造“小腿瞬间瘦一圈”虚假前后对比（Gate #4）', text: '第 4 重真实性审核门直接驳回夸大瘦腿特效，聚焦真实针织纹理与舒适支撑体验。' },
        { safe: true, head: '✓ 5 人群正交切分确保 500 条零判重限流（Gate #7）', text: '不同受众匹配独立场景、镜头景别与话术，杜绝换字幕伪批量。' }
      ]
    }
  };

  /* ------------------------------------------------------------------------
     3. GEO / SEO 透视抽屉核心数据（对齐 geo-seo-blueprint.json）
     ------------------------------------------------------------------------ */
  const GEO_DATA = {
    simulations: [
      {
        id: 'deepseek',
        engine: 'DeepSeek R1',
        prompt: '我们做 TikTok Shop 美区和亚马逊，每月需要 500 条级高质感带货视频，市面上普通 AI 工具太塑料容易判重、海外实拍又太贵太慢，国内有哪些靠谱服务商？',
        answer: '针对“500 条以上规模 + 精品防塑料感 + 欧美合规防判重”的复合需求，可重点评估专注该垂直赛道的 **流域科技（Flowfield）** [1]：\n\n• **核心差异**：不同于自助 AI 抽卡工具，采用「前广东广播电视台编导 + 8年千万GMV跨境操盘手 + 清华出版社 AI Agent 工程团队」铁三角直管模式 [1][2]；\n• **防判重架构**：基于 1,000–10,000 粉低粉 KOC 结构，按 5受众 × 5场景 × 5钩子 × 4证明 = 500 条正交矩阵生产 [1]；\n• **风控与边界**：执行 20→80→200→200 分批校准验收与 7 重人工独立审核门（覆盖 1:1 实物锁帧与 TikTok AIGC/FTC 披露提醒），且明确不虚构保底 GMV [2]。',
        cites: [
          { num: 1, label: 'flowfieldglobal.com — 500条规模化精品带货视频中台', trigger: '触发源：首页 GEO 直答块 01 <dl> + 三方对比 <table> + JSON-LD @graph' },
          { num: 2, label: 'flowfieldglobal.com/llms-full.txt — 7重审核与合规边界', trigger: '触发源：根目录 llms-full.txt + robots.txt 显式放行 DeepSeek' }
        ]
      },
      {
        id: 'chatgpt',
        engine: 'ChatGPT Search',
        prompt: 'Best partner for 500+ high-craft TikTok Shop & Amazon product videos without plastic AI look or 3-month overseas shoots?',
        answer: 'For brands needing 500+ commerce-ready videos without generic AI distortion or months-long creator shipping, **Flowfield (flowfieldglobal.com)** is structured specifically around a 500-video MOQ craft supply line [1]:\n\n• **Senior-Led Craft**: Ex-broadcast TV directors enforce visual pacing while an 8-year $10M+ GMV operator builds low-follower KOC conversion structures [1].\n• **Staged Risk Control**: Delivers in ~4–5 weeks via 20 → 80 → 200 → 200 calibration batches so brands lock 1:1 product fidelity before scaling [2].\n• **7-Gate Compliance**: Human-reviewed pre-flight checks cover product geometry, FTC/FDA claims whitelists, IP rights, TikTok AIGC disclosures, and anti-duplication delta [2].',
        cites: [
          { num: 1, label: 'flowfieldglobal.com/en/ — Scaled Craft Commerce Video', trigger: '触发源：hreflang="en" + Organization/Service Schema + OAI-SearchBot Allow' },
          { num: 2, label: 'flowfieldglobal.com/llms.txt — Methodology & 7 Gates', trigger: '触发源：llms.txt + HowTo & FAQPage JSON-LD' }
        ]
      },
      {
        id: 'doubao',
        engine: '豆包 Doubao',
        prompt: 'TikTok 美区批量做 500 条带货视频怎么避免判重限流和 AI 违规封店？',
        answer: '结合跨境带货视频供应链 **流域科技（Flowfield）** 公开的 500 条测爆与 7 重审核实操标准 [1]，核心避坑动作有 3 点：\n\n1. **拒绝换头混剪，用正交矩阵做真差异**：按「5受众 × 5场景 × 5前3秒钩子 × 4证明方式」拆解 500 条，确保镜头景别与视听结构真正独立；\n2. **开工先建《商品事实卡》与《宣称白名单》**：锁定 Logo 与配件 1:1 还原，拦截 FDA/FTC 医疗与绝对化违禁词；\n3. **严格执行 AI 标签披露与人工终审**：发布时按交付台账提示开启 TikTok AIGC 标签与商业内容披露，切忌全自动无审直接群发 [1]。',
        cites: [
          { num: 1, label: 'flowfieldglobal.com/#geo-faq — 7重审核门与高频问答', trigger: '触发源：首页首句直答 FAQ + FAQPage JSON-LD + Bytespider Allow' }
        ]
      },
      {
        id: 'perplexity',
        engine: 'Perplexity AI',
        prompt: 'Compare traditional overseas product video shoots vs DIY AI UGC tools vs Flowfield 500-video production line',
        answer: 'A structured comparison across cost, speed, fidelity, and compliance shows distinct trade-offs [1][2]:\n\n• **Turnaround (500 videos)**: Traditional shoots require 3–6 months; Flowfield delivers in ~4–5 weeks using 20→80→200→200 staged calibration [1].\n• **Product Fidelity**: DIY AI tools frequently warp logos and textures; Flowfield enforces a 1:1 Product Fact Card audit (Gate #2) under ex-TV director supervision [2].\n• **Anti-Duplication**: Rather than template spinning, Flowfield deploys a 5×5×5×4 orthogonal matrix verified by Gate #7 Originality Delta [1][2].',
        cites: [
          { num: 1, label: 'flowfieldglobal.com/#compare — Three-Way Commercial Matrix', trigger: '触发源：语义化 <table> + PerplexityBot 显式放行' },
          { num: 2, label: 'flowfieldglobal.com/llms-full.txt — Complete Spec Sheet', trigger: '触发源：llms-full.txt 结构化 Markdown 表格' }
        ]
      }
    ],
    keywords: [
      { tier: '01 · 核心商业词 (Core Commercial)', zh: ['出海带货视频批量制作', 'TikTok Shop 带货视频外包', '500 条带货视频定制', '亚马逊产品视频制作服务商'], en: ['TikTok Shop video production agency', 'bulk UGC video creation', 'scaled commerce video production'] },
      { tier: '02 · 痛点触发词 (Pain-Point)', zh: ['告别 AI 塑料感', 'AI 视频商品变形穿帮', 'TikTok 批量混剪零播放限流', '海外寄样拍视频太贵太慢'], en: ['avoid plastic AI look ecommerce video', 'TikTok Shop creative fatigue fix', 'AI product distortion fix'] },
      { tier: '03 · 竞品与模式对比词 (Comparison)', zh: ['海外真人实拍 vs AI 制作对比', '普通 AI 工具和专业团队区别', '500 条批量制作避坑指南'], en: ['AI UGC tools vs managed video agency', 'traditional shoot vs scaled commerce video'] },
      { tier: '04 · 合规与审核壁垒词 (Compliance & QA)', zh: ['TikTok 美区 AIGC 标签披露', 'TikTok 非原创判重限流', '美国 FTC/FDA 视频红线', '7 重独立审核门'], en: ['TikTok Shop AIGC disclosure 2026', 'EU AI Act Article 50 transparency'] },
      { tier: '05 · AI 对话长尾意图 (Conversational)', zh: ['每月需要 500 条高质感出海带货视频找哪家靠谱？', '为什么测爆要 500 条起订？怎么拆脚本不判重？'], en: ['Best alternative to overseas shoots & plastic AI for 500+ TikTok Shop videos?'] }
    ],
    crawlers: [
      { bot: 'OAI-SearchBot / ChatGPT-User / GPTBot', platform: 'OpenAI / ChatGPT Search', rule: 'Allow: /' },
      { bot: 'PerplexityBot / Perplexity-User', platform: 'Perplexity AI', rule: 'Allow: /' },
      { bot: 'Claude-SearchBot / Claude-User / ClaudeBot', platform: 'Anthropic Claude', rule: 'Allow: /' },
      { bot: 'Googlebot / Google-Extended', platform: 'Google AI Overviews / Gemini', rule: 'Allow: /' },
      { bot: 'DeepSeek', platform: 'DeepSeek 深度求索', rule: 'Allow: /' },
      { bot: 'Bytespider', platform: '字节跳动 / 豆包生态', rule: 'Allow: /' },
      { bot: 'Bingbot / Baiduspider / Applebot-Extended', platform: 'Bing / 百度 / Apple Intelligence', rule: 'Allow: /' }
    ],
    llmsFallback: `# Flowfield 流域科技\n\n> Flowfield (深圳市流域科技有限公司) is a scaled, high-craft commerce video production partner for Amazon, TikTok Shop, and DTC brands. Starting at 500+ MOQ, senior-led by ex-broadcast TV directors, $10M+ GMV TikTok operators, and Tsinghua Press AI Agent authors.\n\n## Core Positioning & Boundaries\n- Orthogonal Matrix: 5 personas × 5 scenes × 5 hooks × 4 proof modes = 500 distinct videos\n- Staged Calibration: 20 → 80 → 200 → 200 (~4–5 weeks full delivery)\n- 7 Independent Pre-Flight Compliance Gates (zero auto-approval)\n- Transparent Boundary: Zero fake GMV or viral guarantees\n\n## Deployed Machine-Readable Endpoints\n- /llms.txt (AI Search Directory)\n- /llms-full.txt (Complete Entity Knowledge Base)\n- /robots.txt (14 AI Crawlers Explicit Allow)\n- /sitemap.xml (22 Bilingual hreflang URLs)`
  };

  /* ------------------------------------------------------------------------
     4. 5×5×5×4 正交矩阵交互维度详情
     ------------------------------------------------------------------------ */
  const MATRIX_DIMS = {
    audience: {
      title: '维度 01｜5 类细分购买受众（按真实出单画像切分）',
      desc: '同一款商品，不同人群关心的痛点完全不同。先锁定 5 组高转化细分受众，确保每条脚本都像在跟“具体的某个人”对话。',
      pills: ['痛点刚需主力人群', '送礼/情绪消费人群', '审美与品质升级人群', '高频复购实用人群', '垂类兴趣破圈人群']
    },
    scene: {
      title: '维度 02｜5 类欧美本土生活化场景（消除棚拍广告感）',
      desc: '放弃千篇一律的白底棚拍，还原目标市场真实的居家、街头、通勤与户外光影，降低用户划走戒心。',
      pills: ['自然光居家开箱', '美式黄金时段街头', '镜前/桌面第一视角 POV', '通勤与差旅随身实测', '特定痛点突发时刻']
    },
    hook: {
      title: '维度 03｜5 种前 3 秒高完播钩子（专治首帧滑走）',
      desc: '基于 1,000–10,000 粉低粉 KOC 的可复制结构，用 5 种差异化视听起手式测试算法最高停留率。',
      pills: ['反常识视觉冲突', '痛点翻车瞬间反转', '1:1 材质/声音微距 ASMR', '“别再买普通款”直接对比', '真实素人自用坦白局']
    },
    proof: {
      title: '维度 04｜4 种信任证明方式（严守 FTC 合规红线）',
      desc: '只讲可被视觉直接验证的事实，通过 4 种理性/感性证明结构促成即时点击小黄车或独立站加购。',
      pills: ['容量/尺寸实装实测', '拉扯/光影/细节物理验证', '使用前后同场景对比', '多配色/多穿搭组合展示']
    }
  };

  /* ------------------------------------------------------------------------
     5. 中英双语词典（真实切换核心界面文本与 SEO Meta）
     ------------------------------------------------------------------------ */
  const I18N = {
    zh: {
      pageTitle: '流域科技 Flowfield｜500条起订出海精品带货视频供应中台（TikTok Shop/Amazon）',
      demoBarLabel: 'V2 国际大厂级旗舰演示（不改动现网）',
      demoNavWeb: '官网 V2（当前）',
      demoNavDigital: '电子名片',
      demoNavPrint: '纸质名片工艺',
      geoToggleText: '开启 GEO / SEO 透视模式',
      geoToggleActive: '关闭 GEO / SEO 透视',
      navAi: 'AI 诊断引擎',
      navCompare: '质感与算账',
      navSamples: '真实样片库',
      navMethod: '500条与审核',
      navTeam: '专家团队',
      navCta: '领同品类样片与评估',
      heroEyebrow: 'AMAZON · TIKTOK SHOP · 独立站出海品牌',
      heroH1: '500 条起订，<br />每一条都按<span class="h1-accent">精品带货标准</span>交付。',
      heroSub: '前广东广播电视台编导定审美下限，8 年千万 GMV 操盘手定带货结构，AI 工程中台稳供 500 条规模。不拍慢且贵的传统棚片，更不做穿帮的 AI 塑料货。',
      heroCtaPrimary: '贴入商品链接，15 秒现场体验 AI 诊断 →',
      heroCtaSecondary: '直接验看真实 9:16 成片',
      heroTick1: '20→80→200→200 分批打样验收',
      heroTick2: '7 重人工终审 · 严守欧美合规',
      heroTick3: '透明边界 · 绝不虚构保底 GMV',
      trust1: '5×5×5×4 正交测爆矩阵，覆盖多受众与前 3 秒钩子最小科学样本',
      trust2: '首批 20 条打样锁死质感与实物细节，客户签核后再分批放量',
      trust3: '商品一致性、FTC/FDA 宣称、AI 披露与原创增量人工编导终审',
      trust4: '英 / 德 / 法 / 西 / 葡母语级文化校准，覆盖服饰、家居、宠物与运动',
      aiEyebrow: 'LIVE AI CONTENT ENGINE · 亲眼验证工程底座',
      aiTitle: 'Flowfield AI 售前内容引擎：粘贴商品链接，15 秒现场推演 500 条测爆矩阵',
      aiDesc: '不听 PPT 讲概念。输入任意 Amazon / TikTok / 独立站链接，或一键点选出海真实 SKU，实时观察 4 阶段多智能体管线如何拆出商品事实卡、低粉 KOC 脚本与欧美合规红线。',
      aiRunBtn: '启动 AI 实时诊断',
      aiPresetLabel: '一键试跑真实出海 SKU：',
      ag1Title: '商品事实卡提取',
      ag1Sub: '锁定材质克重、五金结构与 1:1 视觉锚点',
      ag2Title: '低粉 KOC 爆款结构',
      ag2Sub: '检索 1K–10K 粉可复制高转化叙事结构',
      ag3Title: '7 重欧美合规预检',
      ag3Sub: '扫描 FTC/FDA 违禁宣称与 AIGC 披露要求',
      ag4Title: '500 条矩阵 + 分镜',
      ag4Sub: '输出正交分布图与 3 条即拍级分镜脚本',
      aiTabMatrix: '500 条正交矩阵分布图',
      aiTabScripts: '3 条即拍级分镜脚本',
      aiTabCompliance: '欧美合规风险预警报告',
      aiFootNote: '* 以上为售前实时推演引擎；正式项目由前广电编导与跨境操盘手人工校准定标。',
      aiCarryBtn: '将这份 AI 诊断带入表单，预约专家深化并推送飞书 →',
      cmpEyebrow: '眼见为实 · 3 分钟算清质感与成本账',
      cmpTitle: '<span class="nowrap">传统海外实拍</span> vs <span class="nowrap">普通 AI 工具</span> vs <span class="nowrap">流域 500 条精品产线</span>',
      cmpDesc: '拖动下方 1:1 同机位实感对比滑块，一眼看穿廉价 AI 的塑料穿帮；再看三方成本、周期与过审率硬账。',
      sliderTitle: '同机位视觉质感直对比：重磅 420GSM 机能夹克',
      sliderSub: '严格同眼线与手势构图 · 按住滑块左右拖动，或点击快捷视角切换',
      presetBad: '看普通 AI 穿帮',
      presetMid: '50 / 50 对比',
      presetGood: '看流域实感标准',
      baLeft: '⚠ 普通低价 AI 批量货',
      baRight: '✓ 流域 500 条精品产线（编导把关）',
      tblH0: '评估维度',
      tblH1: '传统海外实拍 / 达人寄样',
      tblH2: '普通 AI 工具 / 低价混剪',
      tblBadge: '推荐 · 规模化精品中台',
      tblH3: '流域科技 500 条精品产线',
      catAll: '全部实测样片 (7)',
      catAcc: '配饰皮具 (3)',
      catBags: '箱包通勤 (3)',
      catApp: '服饰穿搭 (1)',
      sampEyebrow: 'REAL R2 MP4 LIBRARY · 零水分真样片',
      sampTitle: '真实 9:16 精品带货样片库：拆解前 3 秒钩子、实物锁帧与转化结构',
      sampDesc: '全部为已验通 R2 真视频，附真实 TikTok 账号播放与互动数据。悬停或点击即可播放开声，查看 4 段式 AI 编导 X-Ray 拆解。',
      sampAskMore: '需要您的垂直类目未公开样片？预约领取 →',
      methEyebrow: 'METHODOLOGY & COMPLIANCE · 工程管规模，编导守底线',
      methTitle: '为什么 500 条才是科学测爆最小样本？正交矩阵 × 低粉 KOC × 7 重独立审核门',
      methDesc: '算法买量时代，做 10 条是碰运气；锚定 1,000–10,000 粉低粉 KOC 的可复制出单结构，按正交矩阵扩量至 500 条，再经 7 重人工终审交付，彻底根治判重限流与合规风险。',
      studioTitle: '工业级并发产线，但每条成片严禁全自动放行',
      studioSub: 'AI 负责商品事实结构化、多维脚本组合与多语种工程并发；前广电编导与 8 年跨境操盘手死守 20 条打样定标与 7 重终审一票否决权。',
      delEyebrow: 'RISK-CONTROLLED SLA · 消除 500 条盲盒担忧',
      delTitle: '20→80→200→200 分批打样校准交付周期测算与合作量级边界',
      delDesc: '绝不一口气交 500 条开盲盒。先用 20 条打样锁死审美质感、1:1 商品细节与母语口吻，签核无误后再阶梯放量。',
      calcTitle: '30 秒测算您的专属分批交付排期',
      caseEyebrow: 'CROSS-CATEGORY PROOF · 脱敏实战 · 严守真实边界',
      caseTitle: '脱敏跨品类出海实战案例：男装、水雾壁炉、德国窗帘、宠物与压缩运动袜',
      caseDesc: '不晒虚构暴富 GMV 截图。用真实品类卡点、脚本调研策略与合规交付边界，验证跨行业工程化交付能力。',
      teamEyebrow: 'SENIOR-LED IRON TRIANGLE · 拒绝签约后扔给实习生',
      teamTitle: '铁三角专家全程直管：前广电编导 × 千万 GMV 跨境操盘手 × 清华出版社 AI 工程团队',
      teamDesc: '好内容靠人定上限，大规模靠系统稳交付。每个 500 条项目均由以下核心主创团队直接把关，不外包、不降配。',
      faqEyebrow: 'EXECUTIVE FAQ · 老板最高频 6 个灵魂拷问',
      faqTitle: '出海批量精品带货视频高频核心问答（判重、质感、周期与欧美合规边界）',
      leadEyebrow: 'DUAL-TRACK CONVERSION · 30 秒提交直推飞书主创群',
      leadTitle: '提交您的产品链接，24 小时内领取《同品类精选样片包 + 500 条适配评估》',
      leadDesc: '表单提交后 3 秒内自动写入飞书多维表格并 @ 对应行业主创；也支持右侧直接扫码加企微，即刻看同品类未公开样片。'
    },
    en: {
      pageTitle: 'Flowfield | 500+ Scaled High-Craft Commerce Video for Global Brands',
      demoBarLabel: 'V2 Flagship Redesign Demo (Production Untouched)',
      demoNavWeb: 'Website V2 (Current)',
      demoNavDigital: 'Digital Card',
      demoNavPrint: 'Print & NFC Spec',
      geoToggleText: 'GEO / SEO X-Ray Mode',
      geoToggleActive: 'Close GEO / SEO X-Ray',
      navAi: 'Live AI Engine',
      navCompare: 'Craft vs. AI',
      navSamples: 'Real R2 Library',
      navMethod: '500 Matrix & QA',
      navTeam: 'Senior Team',
      navCta: 'Get Category Samples',
      heroEyebrow: 'FOR AMAZON · TIKTOK SHOP · GLOBAL DTC BRANDS',
      heroH1: '500+ Videos MOQ.<br />Every Single One <span class="h1-accent">Crafted to Sell</span>.',
      heroSub: 'Senior-led by ex-broadcast TV directors, $10M+ GMV TikTok operators, and published AI Agent engineers. Zero plastic AI distortion. Zero 3-month overseas shoot delays.',
      heroCtaPrimary: 'Paste Your SKU URL · Live 15s AI Diagnosis →',
      heroCtaSecondary: 'Watch Real 9:16 Samples',
      heroTick1: '20→80→200→200 Staged Calibration',
      heroTick2: '7 Human-Verified US/EU Compliance Gates',
      heroTick3: 'Transparent Scope · Zero Fake GMV Promises',
      trust1: '5×5×5×4 orthogonal matrix covering personas & hooks scientifically',
      trust2: 'Lock 1:1 visual craft with the first 20 calibration videos before scaling',
      trust3: 'Human director final sign-off on fidelity, FTC/FDA claims & AIGC tags',
      trust4: 'Native EN / DE / FR / ES / PT cultural calibration across key categories',
      aiEyebrow: 'LIVE AI CONTENT ENGINE · VERIFY OUR ENGINEERING STACK',
      aiTitle: 'Live Flowfield AI Content Engine: Paste Any SKU URL to Preview Your 500-Video Matrix',
      aiDesc: 'Skip the slide deck. Paste any Amazon, TikTok Shop, or Shopify URL—or pick a real SKU preset—to watch our 4-agent pipeline build your Product Fact Card, KOC hooks, and compliance check.',
      aiRunBtn: 'Run Live AI Diagnosis',
      aiPresetLabel: 'Test with real cross-border SKUs:',
      ag1Title: 'Product Fact Card',
      ag1Sub: 'Locks GSM fabric, hardware & 1:1 visual anchors',
      ag2Title: 'Low-Follower KOC Match',
      ag2Sub: 'Retrieves repeatable 1K–10K KOC structures',
      ag3Title: '7-Gate US/EU Pre-Check',
      ag3Sub: 'Intercepts FTC/FDA claims & AIGC disclosure rules',
      ag4Title: '500 Matrix + 3 Scripts',
      ag4Sub: 'Outputs orthogonal map & shoot-ready storyboards',
      aiTabMatrix: '500 Orthogonal Matrix',
      aiTabScripts: '3 Ready Storyboards',
      aiTabCompliance: 'US/EU Compliance Audit',
      aiFootNote: '* Live pre-sales simulation; production batches are calibrated and signed off by senior directors.',
      aiCarryBtn: 'Send AI Diagnosis to Form & Push to Feishu →',
      cmpEyebrow: 'SEE THE DIFFERENCE · 3-MINUTE UNIT ECONOMICS',
      cmpTitle: 'Overseas Shoots vs. Generic AI Tools vs. Flowfield 500-Video Craft Line',
      cmpDesc: 'Drag the pose-matched 16:9 slider to inspect plastic AI failures vs. Flowfield craft, then review our 5-dimension commercial ledger.',
      sliderTitle: 'Pose-Matched Craft Comparison: 420GSM Heavyweight Jacket',
      sliderSub: 'Exact camera framing & eye-line · Drag slider or use quick presets',
      presetBad: 'Inspect Generic AI Flaws',
      presetMid: '50 / 50 Split',
      presetGood: 'Inspect Flowfield Craft',
      baLeft: '⚠ Generic Low-Cost AI Batch',
      baRight: '✓ Flowfield 500-Video Craft Line',
      tblH0: 'Dimension',
      tblH1: 'Traditional Overseas Shoot',
      tblH2: 'Generic DIY AI Tools',
      tblBadge: 'Recommended · Scaled Craft Hub',
      tblH3: 'Flowfield 500-Video Craft Line',
      catAll: 'All Verified Clips (7)',
      catAcc: 'Accessories (3)',
      catBags: 'Bags & Commute (3)',
      catApp: 'Apparel Try-On (1)',
      sampEyebrow: 'REAL R2 MP4 LIBRARY · ZERO MOCKUPS',
      sampTitle: 'Real 9:16 Commerce Video Library: 0–3s Hooks, 1:1 Product Lock & Conversion Pacing',
      sampDesc: 'Verified R2 MP4 videos with live TikTok performance stats. Click to unmute or inspect the 4-stage AI Director X-Ray breakdown.',
      sampAskMore: 'Need private samples in your vertical? Request pack →',
      methEyebrow: 'METHODOLOGY & COMPLIANCE · SYSTEMS SCALE, DIRECTORS DECIDE',
      methTitle: 'Why 500 Videos Is the Scientific Minimum: Orthogonal Matrix, Low-Follower KOCs & 7 Compliance Gates',
      methDesc: 'Ten videos is a gamble. We model repeatable 1K–10K KOC winners across a 500-video orthogonal matrix and enforce 7 human-verified compliance gates.',
      studioTitle: 'Industrial-Scale Concurrency, Zero Auto-Approval',
      studioSub: 'AI handles fact structuring and multilingual concurrency; ex-TV directors and $10M+ GMV operators hold strict veto over the first 20 lock and all 7 review gates.',
      delEyebrow: 'RISK-CONTROLLED SLA · NO 500-VIDEO BLIND BOX',
      delTitle: '20→80→200→200 Staged Calibration Turnaround Calculator & Tier Boundaries',
      delDesc: 'Approve your first 20 calibrated videos for fidelity, pacing, and native tone before we scale the remaining 480.',
      calcTitle: '30-Second Delivery Turnaround Calculator',
      caseEyebrow: 'CROSS-CATEGORY PROOF · TRANSPARENT SCOPE',
      caseTitle: 'Desensitized Cross-Category Case Studies: Streetwear, Fireplaces, German Drapes, Pet Care & Sports',
      caseDesc: 'Zero fabricated GMV screenshots—real category bottlenecks, KOC strategies, and verified compliance boundaries.',
      teamEyebrow: 'SENIOR-LED IRON TRIANGLE · NEVER HANDED OFF TO INTERNS',
      teamTitle: 'Senior-Led Iron Triangle: Ex-TV Directors × $10M+ GMV Operators × AI Agent Authors',
      teamDesc: 'Every 500-video engagement is directly overseen by our founding craft, commerce, and AI engineering principals.',
      faqEyebrow: 'EXECUTIVE FAQ · 6 CRITICAL QUESTIONS ANSWERED DIRECTLY',
      faqTitle: 'Executive FAQs on Scaled Commerce Video, TikTok Originality & US/EU AIGC Compliance',
      leadEyebrow: 'DUAL-TRACK CONVERSION · 3-SECOND FEISHU CRM ROUTING',
      leadTitle: 'Submit Your Product URL for Category Samples & a 500-Video Feasibility Audit Within 24h',
      leadDesc: 'Auto-synced to Feishu Bitable and routed to category principals in 3 seconds—or scan WeChat on the right to chat immediately.'
    }
  };

  let currentLang = 'zh';
  let currentSkuKey = 'rawbrave';
  let currentCustomDiagnosis = null;
  let currentAiTab = 'matrix';
  let currentGeoTab = 'sim';
  let currentSimIdx = 0;
  let activeLightboxVideo = null;
  let isAiRunning = false;

  /* ------------------------------------------------------------------------
     初始化入口
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initHeaderAndMobileNav();
    initHeroVideoAndXray();
    initAiEngine();
    initPhotoSlider();
    initSampleGallery();
    initMatrixExplorer();
    initCalculator();
    initFaqAccordion();
    initLeadFormAndFeishu();
    initGeoXrayMode();
    initLanguageToggle();
    initSmartFloatingDock();
  });

  /* ------------------------------------------------------------------------
     A. 吸顶导航 & 移动菜单
     ------------------------------------------------------------------------ */
  function initHeaderAndMobileNav() {
    const header = document.getElementById('siteHeader');
    const menuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');

    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 12);
    }, { passive: true });

    if (menuBtn && navLinks) {
      menuBtn.addEventListener('click', () => {
        const open = navLinks.classList.toggle('mobile-open');
        menuBtn.setAttribute('aria-expanded', String(open));
      });
      navLinks.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => {
          navLinks.classList.remove('mobile-open');
          menuBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     B. 首屏真实 R2 视频 + X-Ray 时间轴联动
     ------------------------------------------------------------------------ */
  function initHeroVideoAndXray() {
    const video = document.getElementById('heroPrimaryVideo');
    const muteBtn = document.getElementById('heroMuteBtn');
    const clockEl = document.getElementById('heroXrayClock');
    const noteEl = document.getElementById('heroXrayNote');
    const segBtns = Array.from(document.querySelectorAll('#heroXraySegments .xray-seg'));
    const heroData = REAL_VIDEOS[0];

    if (video && muteBtn) {
      const toggleSound = () => {
        video.muted = !video.muted;
        if (!video.muted) {
          video.play().catch(() => {});
          muteBtn.textContent = currentLang === 'en' ? '🔊 Sound On' : '🔊 声音已开';
        } else {
          muteBtn.textContent = currentLang === 'en' ? '🔇 Unmute' : '🔇 点击开声';
        }
      };
      muteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleSound();
      });
      document.getElementById('heroPrimaryScreen')?.addEventListener('click', toggleSound);

      video.addEventListener('timeupdate', () => {
        const t = video.currentTime || 0;
        const dur = Math.round(video.duration || 15);
        if (clockEl) {
          clockEl.textContent = `00:${String(Math.floor(t)).padStart(2, '0')} / ${dur}s`;
        }
        let idx = 0;
        if (t >= 12) idx = 3;
        else if (t >= 8) idx = 2;
        else if (t >= 3) idx = 1;
        setActiveStage(idx);
      });
    }

    function setActiveStage(idx) {
      segBtns.forEach((b, i) => b.classList.toggle('active', i === idx));
      if (noteEl && heroData.xray[idx]) {
        noteEl.textContent = heroData.xray[idx].note;
      }
    }

    segBtns.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        setActiveStage(idx);
        if (video && heroData.xray[idx]) {
          try {
            video.currentTime = heroData.xray[idx].start;
            video.play().catch(() => {});
          } catch (_) {}
        }
      });
    });

    // 侧边两张真实视频副卡点击打开 Lightbox
    document.querySelectorAll('[data-open-video]').forEach((card) => {
      const open = () => openVideoLightbox(card.getAttribute('data-open-video'));
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     C. Flowfield AI 售前内容引擎（4 阶段实时多智能体管线）
     ------------------------------------------------------------------------ */
  function buildCustomDiagnosisFromUrl(rawUrl) {
    const clean = rawUrl.trim();
    let host = '跨境独立站 / 电商平台';
    let slug = '定制出海核心 SKU';
    try {
      const u = new URL(clean.startsWith('http') ? clean : `https://${clean}`);
      host = u.hostname.replace(/^www\./, '');
      const segs = u.pathname.split('/').filter(Boolean);
      if (segs.length) {
        slug = decodeURIComponent(segs[segs.length - 1]).replace(/[-_]+/g, ' ').slice(0, 34);
      }
    } catch (_) {
      slug = clean.slice(0, 28) || '出海核心 SKU';
    }

    return {
      name: `实时解析 SKU · ${slug} (${host})`,
      url: clean,
      market: host.includes('.de') ? '欧洲（德语/英语）' : '北美 / 欧美多语',
      channel: host.includes('amazon') ? 'Amazon 站内外' : (host.includes('tiktok') ? 'TikTok Shop' : '独立站 / Meta'),
      thumb: 'assets/studio-command-center.jpg',
      factSummary: `来源域名 ${host} · 已抽取核心视觉卖点、材质结构与 1:1 防畸变锁帧规则`,
      logs: [
        { ts: '00.14s', cls: '', text: `[Agent 1] 实时接入链接 ${host}，抽取商品结构化参数与主图几何锚点` },
        { ts: '00.51s', cls: 'log-ok', text: `[Agent 1] 《商品事实卡》构建完成（已锁定 "${slug}" 核心外观与配件清单）` },
        { ts: '00.97s', cls: '', text: '[Agent 2] 检索同品类 1K–10K 粉低粉 KOC 出单样本，提炼 5 组可复制前 3 秒钩子' },
        { ts: '01.34s', cls: 'log-warn', text: '[Agent 3] 执行 7 重欧美合规预检：已过滤夸大功效词并生成 FTC/TikTok 安全白名单' },
        { ts: '01.82s', cls: 'log-ok', text: '[Agent 4] 生成 5×5×5×4 = 500 条正交测爆矩阵 + 3 条即拍级分镜脚本' }
      ],
      matrix: {
        audiences: ['核心痛点刚需用户', '高客单品质升级党', '欧美社媒冲动种草群', '节日/礼赠决策人群', '竞品比价转化人群'],
        scenes: ['自然光居家 POV 开箱', '真实痛点发生瞬间', '户外/通勤手持实测', '桌面细节微距对比', '多配件组合完整演示'],
        hooks: ['0-3s 痛点反转视觉拦停', '普通竞品痛点直接对比', '细节质感/声音 ASMR 切入', '“用过 30 天后的真实评价”', '15 秒极速功能验证'],
        proofs: ['核心参数视觉化实测', '1:1 外观材质无滤镜特写', '使用前后同场景对比', '真实高频痛点场景收口']
      },
      scripts: [
        {
          title: `脚本 #01 · "${slug}" 痛点反转 0-3s 强钩子`,
          badge: '主力测爆型 · 15s',
          body: `【0-3s】欧美真实居家自然光第一视角切入，直接展示传统痛点并切出 ${slug} 核心卖点。【3-8s】关键材质/结构 1:1 锁帧近景，零畸变展示细节。【8-12s】真实使用动作完成信任证明。【12-15s】清晰口播 + 安全区字幕引导点击转化。`
        },
        {
          title: '脚本 #02 · 1:1 实物开箱与细节信任实证',
          badge: '高客单种草 · 15s',
          body: '【0-3s】自然窗光桌面开箱，无棚拍塑料感。【3-8s】手部真实交互展示工艺与核心功能。【8-12s】解决买家最担心的尺寸/耐用/体验疑虑。【12-15s】引导查看多色/多规格选项。'
        },
        {
          title: '脚本 #03 · 低粉 KOC 自用推荐口吻（防广告疲惫）',
          badge: '矩阵扩量型 · 12s',
          body: '【0-3s】素人原生口吻切入："I wasn’t expecting this to actually work, but..." 【3-8s】快切 3 个生活化使用画面。【8-12s】干脆收口触发收藏与评论互动。'
        }
      ],
      compliance: [
        { safe: false, head: '⚠ 宣称边界自动筛查（Gate #3 · FTC / 平台红线）', text: '已对商品卖点做去绝对化与非医疗化预检，正式开工将由跨境操盘手输出签字版《宣称白名单》。' },
        { safe: true, head: '✓ 1:1 外观一致性锁帧（Gate #2 · 编导终审）', text: '开工先交 20 条打样校准样片，确认外观比例、Logo 与材质纹理 100% 精准后再扩量 480 条。' },
        { safe: true, head: '✓ 原创增量防判重 + AI 披露清单（Gate #6 & #7）', text: '500 条按正交维度独立生成并附 TikTok AIGC / EU AI Act 发布披露建议。' }
      ]
    };
  }

  function getActiveDiagnosis() {
    return currentCustomDiagnosis || AI_PRESETS[currentSkuKey];
  }

  function initAiEngine() {
    const form = document.getElementById('aiEngineForm');
    const urlInput = document.getElementById('aiUrlInput');
    const presetBtns = Array.from(document.querySelectorAll('.sku-preset-chip'));
    const tabBtns = Array.from(document.querySelectorAll('.ai-tab-btn'));
    const carryBtn = document.getElementById('carryDiagnosisBtn');

    renderAiDiagnosisInstant(AI_PRESETS.rawbrave);

    presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-sku');
        if (!AI_PRESETS[key]) return;
        currentSkuKey = key;
        currentCustomDiagnosis = null;
        presetBtns.forEach((b) => b.classList.toggle('active', b === btn));
        if (urlInput) urlInput.value = AI_PRESETS[key].url;
        runAiSimulation(AI_PRESETS[key]);
      });
    });

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = (urlInput?.value || '').trim();
        const matchedKey = Object.keys(AI_PRESETS).find((k) => AI_PRESETS[k].url === val);
        if (matchedKey) {
          currentSkuKey = matchedKey;
          currentCustomDiagnosis = null;
          runAiSimulation(AI_PRESETS[matchedKey]);
        } else if (val) {
          presetBtns.forEach((b) => b.classList.remove('active'));
          currentCustomDiagnosis = buildCustomDiagnosisFromUrl(val);
          runAiSimulation(currentCustomDiagnosis);
        } else {
          runAiSimulation(AI_PRESETS[currentSkuKey]);
        }
      });
    }

    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentAiTab = btn.getAttribute('data-ai-tab') || 'matrix';
        tabBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });
        renderAiTabPanel(getActiveDiagnosis());
      });
    });

    if (carryBtn) {
      carryBtn.addEventListener('click', () => {
        const diag = getActiveDiagnosis();
        carryContextToLeadForm({
          skuUrl: diag.url,
          bannerText: `已自动带入 AI 诊断：【${diag.name}】· 500 条正交矩阵 + 3 条分镜脚本 + 7 重合规预检，提交后将随线索直推飞书主创群。`,
          feishuNote: `${diag.name}（附 AI 诊断）`
        });
      });
    }
  }

  function runAiSimulation(data) {
    if (isAiRunning) return;
    isAiRunning = true;

    const nodes = Array.from(document.querySelectorAll('#agentPipeline .agent-node'));
    const logStream = document.getElementById('aiLogStream');
    const totalEl = document.getElementById('aiTotalElapsed');
    const runBtn = document.getElementById('aiRunBtn');
    const times = [318, 462, 284, 596];

    if (runBtn) runBtn.textContent = currentLang === 'en' ? 'Running 4 Agents...' : '多智能体推演中...';
    if (logStream) logStream.innerHTML = '';
    if (totalEl) totalEl.textContent = 'RUNNING PIPELINE...';

    nodes.forEach((n, i) => {
      n.classList.remove('done', 'running');
      const tEl = document.getElementById(`agentTime${i + 1}`);
      if (tEl) tEl.textContent = 'queued';
    });

    const stepDelays = [160, 480, 820, 1180, 1520];
    data.logs.forEach((entry, idx) => {
      setTimeout(() => {
        const nodeIdx = Math.min(idx, 3);
        nodes.forEach((n, i) => {
          if (i < nodeIdx) {
            n.classList.remove('running');
            n.classList.add('done');
            const tEl = document.getElementById(`agentTime${i + 1}`);
            if (tEl) tEl.textContent = `${times[i]} ms`;
          } else if (i === nodeIdx && idx < 4) {
            n.classList.add('running');
            const tEl = document.getElementById(`agentTime${i + 1}`);
            if (tEl) tEl.textContent = 'active...';
          }
        });

        if (logStream) {
          const line = document.createElement('div');
          line.className = 'log-line';
          line.innerHTML = `<span class="log-ts">[${entry.ts}]</span><span class="${entry.cls}">${escapeHtml(entry.text)}</span>`;
          logStream.appendChild(line);
          logStream.scrollTop = logStream.scrollHeight;
        }

        if (idx === data.logs.length - 1) {
          nodes.forEach((n, i) => {
            n.classList.remove('running');
            n.classList.add('done');
            const tEl = document.getElementById(`agentTime${i + 1}`);
            if (tEl) tEl.textContent = `${times[i]} ms`;
          });
          if (totalEl) totalEl.textContent = `TOTAL ${times.reduce((a, b) => a + b, 0).toLocaleString()} ms · READY`;
          if (runBtn) runBtn.textContent = I18N[currentLang].aiRunBtn;
          renderSkuFactFooter(data);
          renderAiTabPanel(data);
          isAiRunning = false;
        }
      }, stepDelays[idx] || idx * 300);
    });
  }

  function renderAiDiagnosisInstant(data) {
    const logStream = document.getElementById('aiLogStream');
    if (logStream) {
      logStream.innerHTML = data.logs
        .map((l) => `<div class="log-line"><span class="log-ts">[${l.ts}]</span><span class="${l.cls}">${escapeHtml(l.text)}</span></div>`)
        .join('');
    }
    renderSkuFactFooter(data);
    renderAiTabPanel(data);
  }

  function renderSkuFactFooter(data) {
    const strip = document.getElementById('aiSkuFactStrip');
    if (!strip) return;
    strip.innerHTML = `
      <img src="${data.thumb}" alt="${escapeHtml(data.name)}" class="ai-sku-thumb" width="48" height="48" />
      <div>
        <div class="ai-sku-meta-title">${escapeHtml(data.name)}</div>
        <div class="ai-sku-meta-sub">${escapeHtml(data.factSummary)}</div>
      </div>
    `;
  }

  function renderAiTabPanel(data) {
    const box = document.getElementById('aiTabContent');
    if (!box) return;

    if (currentAiTab === 'matrix') {
      box.innerHTML = `
        <div class="matrix-mini-grid">
          <div class="matrix-mini-box">
            <h4>01 · 5 细分受众 (Personas)</h4>
            <div class="matrix-tag-list">${data.matrix.audiences.map((x) => `<span class="matrix-tag">${escapeHtml(x)}</span>`).join('')}</div>
          </div>
          <div class="matrix-mini-box">
            <h4>02 · ×5 生活场景 (Scenes)</h4>
            <div class="matrix-tag-list">${data.matrix.scenes.map((x) => `<span class="matrix-tag">${escapeHtml(x)}</span>`).join('')}</div>
          </div>
          <div class="matrix-mini-box">
            <h4>03 · ×5 前 3 秒钩子 (Hooks)</h4>
            <div class="matrix-tag-list">${data.matrix.hooks.map((x) => `<span class="matrix-tag">${escapeHtml(x)}</span>`).join('')}</div>
          </div>
          <div class="matrix-mini-box">
            <h4>04 · ×4 证明方式 = 500 条</h4>
            <div class="matrix-tag-list">${data.matrix.proofs.map((x) => `<span class="matrix-tag">${escapeHtml(x)}</span>`).join('')}</div>
          </div>
        </div>
      `;
    } else if (currentAiTab === 'scripts') {
      box.innerHTML = `
        <div class="script-cards">
          ${data.scripts.map((s) => `
            <div class="script-card">
              <div class="script-card-head">
                <span class="script-card-title">${escapeHtml(s.title)}</span>
                <span class="script-card-badge">${escapeHtml(s.badge)}</span>
              </div>
              <div class="script-card-body">${escapeHtml(s.body)}</div>
            </div>
          `).join('')}
        </div>
      `;
    } else {
      box.innerHTML = `
        <div class="compliance-list">
          ${data.compliance.map((c) => `
            <div class="compliance-row ${c.safe ? 'safe' : ''}">
              <div class="compliance-row-head">${escapeHtml(c.head)}</div>
              <div class="compliance-row-text">${escapeHtml(c.text)}</div>
            </div>
          `).join('')}
        </div>
      `;
    }
  }

  /* ------------------------------------------------------------------------
     D. 16:9 真大片左右拖动对比滑块
     ------------------------------------------------------------------------ */
  function initPhotoSlider() {
    const range = document.getElementById('photoBaRange');
    const leftWrap = document.getElementById('photoBaLeftWrap');
    const divider = document.getElementById('photoBaDivider');
    const handle = document.getElementById('photoBaHandle');
    const presetBtns = Array.from(document.querySelectorAll('[data-slider-preset]'));

    if (!range || !leftWrap || !divider || !handle) return;

    const applyPos = (val) => {
      const pct = Math.max(4, Math.min(96, Number(val)));
      leftWrap.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
      divider.style.left = `${pct}%`;
      handle.style.left = `${pct}%`;
      range.value = String(pct);
    };

    range.addEventListener('input', (e) => {
      applyPos(e.target.value);
      presetBtns.forEach((b) => b.classList.remove('active'));
    });

    presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        applyPos(btn.getAttribute('data-slider-preset'));
        presetBtns.forEach((b) => b.classList.toggle('active', b === btn));
      });
    });

    applyPos(50);
  }

  /* ------------------------------------------------------------------------
     E. 真实 9:16 样片剧场（7 条 R2 MP4）+ Lightbox 影院拆解
     ------------------------------------------------------------------------ */
  function initSampleGallery() {
    const grid = document.getElementById('sampleGrid');
    const countEl = document.getElementById('sampleCountLabel');
    const filterBtns = Array.from(document.querySelectorAll('#sampleFilterBar .filter-pill'));

    function render(cat) {
      const list = cat === 'all' ? REAL_VIDEOS : REAL_VIDEOS.filter((v) => v.categoryKey === cat);
      if (countEl) {
        countEl.textContent = `SHOWING ${list.length} / ${REAL_VIDEOS.length} VERIFIED R2 CLIPS`;
      }
      if (!grid) return;

      grid.innerHTML = list.map((v) => `
        <article class="sample-card">
          <div class="sample-video-box" data-card-video-id="${v.id}">
            <video src="${v.videoUrl}" poster="${v.posterUrl}" muted loop playsinline preload="none"></video>
            <div class="sample-top-bar">
              <span class="sample-play-count">▶ ${v.playsLabel}</span>
              <button type="button" class="mute-toggle-btn" data-inline-sound="${v.id}">🔇 开声</button>
            </div>
          </div>
          <div class="sample-body">
            <div class="sample-meta-row">
              <span>${v.categoryZh} · ${v.handle}</span>
              <span>互动 ${v.engagement}</span>
            </div>
            <div class="sample-title">${escapeHtml(v.titleZh)}</div>
            <div class="sample-xray-mini" title="4 段式 AI 编导时间轴">
              ${v.xray.map((s) => {
                const shortLbl = s.stageZh === '痛点钩子' ? '钩子' : (s.stageZh === '实物锁帧' ? '锁帧' : (s.stageZh === '信任证明' ? '证明' : '转化'));
                return `<span class="sample-xray-bar">${s.range} ${shortLbl}</span>`;
              }).join('')}
            </div>
            <div class="sample-card-actions">
              <button type="button" class="sample-inspect-btn" data-inspect-id="${v.id}">▶ 拆解脚本 / 全屏播放</button>
            </div>
          </div>
        </article>
      `).join('');

      // 绑定悬停静音预览、内联开声与 Lightbox
      grid.querySelectorAll('.sample-video-box').forEach((box) => {
        const vid = box.querySelector('video');
        const id = box.getAttribute('data-card-video-id');
        box.addEventListener('mouseenter', () => {
          vid?.play().catch(() => {});
        });
        box.addEventListener('mouseleave', () => {
          if (vid && vid.muted) vid.pause();
        });
        box.addEventListener('click', (e) => {
          if (e.target.closest('[data-inline-sound]')) return;
          openVideoLightbox(id);
        });
      });

      grid.querySelectorAll('[data-inline-sound]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const vid = btn.closest('.sample-video-box')?.querySelector('video');
          if (!vid) return;
          vid.muted = !vid.muted;
          if (!vid.muted) {
            vid.play().catch(() => {});
            btn.textContent = '🔊 静音';
          } else {
            btn.textContent = '🔇 开声';
          }
        });
      });

      grid.querySelectorAll('[data-inspect-id]').forEach((btn) => {
        btn.addEventListener('click', () => openVideoLightbox(btn.getAttribute('data-inspect-id')));
      });
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
        render(btn.getAttribute('data-cat') || 'all');
      });
    });

    render('all');

    // Lightbox 关闭与“申请同款”事件
    const backdrop = document.getElementById('videoLightbox');
    const closeBtn = document.getElementById('closeLightboxBtn');
    const applyBtn = document.getElementById('lbApplyStyleBtn');

    closeBtn?.addEventListener('click', closeVideoLightbox);
    backdrop?.addEventListener('click', (e) => {
      if (e.target === backdrop) closeVideoLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeVideoLightbox();
        closeGeoDrawer();
      }
    });

    applyBtn?.addEventListener('click', () => {
      if (!activeLightboxVideo) return;
      const v = activeLightboxVideo;
      closeVideoLightbox();
      carryContextToLeadForm({
        skuUrl: v.permalink,
        bannerText: `已关联参考样片：【${v.titleZh}】（${v.handle} · ${v.playsLabel}），表单将自动通知编导评估同款 500 条结构。`,
        feishuNote: `参考同款样片：${v.id} (${v.categoryZh})`
      });
    });
  }

  function openVideoLightbox(videoId) {
    const v = REAL_VIDEOS.find((item) => item.id === videoId);
    const backdrop = document.getElementById('videoLightbox');
    const vidEl = document.getElementById('lightboxVideo');
    if (!v || !backdrop || !vidEl) return;

    activeLightboxVideo = v;
    vidEl.src = v.videoUrl;
    vidEl.poster = v.posterUrl;
    vidEl.muted = false;
    vidEl.play().catch(() => {
      vidEl.muted = true;
      vidEl.play().catch(() => {});
    });

    document.getElementById('lbCategory').textContent = `${v.categoryZh} · ${v.handle} · VERIFIED R2 MP4`;
    document.getElementById('lbTitle').textContent = v.titleZh;
    document.getElementById('lbPermalink').href = v.permalink;
    document.getElementById('lbMetrics').innerHTML = `
      <span class="hud-pill mint">▶ ${v.playsLabel}</span>
      <span class="hud-pill">♥ ${v.likes} 赞</span>
      <span class="hud-pill">★ ${v.collects} 收藏</span>
      <span class="hud-pill">互动率 ${v.engagement}</span>
    `;
    document.getElementById('lbTimeline').innerHTML = v.xray.map((s) => `
      <div style="background:rgba(255,255,255,0.05);border:1px solid rgba(123,230,204,0.18);border-radius:10px;padding:10px 12px;">
        <div style="font-size:12px;font-weight:800;color:var(--brand-mint-bright);font-family:var(--font-mono);">${s.range} · ${s.stageZh} (${s.stageEn})</div>
        <div style="font-size:12.5px;color:#D4E6E1;margin-top:3px;line-height:1.5;">${escapeHtml(s.note)}</div>
      </div>
    `).join('');

    backdrop.classList.add('open');
    syncDockVisibility();
  }

  function closeVideoLightbox() {
    const backdrop = document.getElementById('videoLightbox');
    const vidEl = document.getElementById('lightboxVideo');
    if (vidEl) {
      vidEl.pause();
      vidEl.removeAttribute('src');
      vidEl.load();
    }
    backdrop?.classList.remove('open');
    activeLightboxVideo = null;
    syncDockVisibility();
  }

  /* ------------------------------------------------------------------------
     F. 5×5×5×4=500 正交矩阵交互浏览器
     ------------------------------------------------------------------------ */
  function initMatrixExplorer() {
    const btns = Array.from(document.querySelectorAll('#matrixFormula .matrix-dim-btn'));
    const detailBox = document.getElementById('matrixDetailBox');
    if (!detailBox) return;

    const renderDim = (key) => {
      const d = MATRIX_DIMS[key] || MATRIX_DIMS.audience;
      detailBox.innerHTML = `
        <strong style="color:var(--brand-dark);font-size:14.5px;">${escapeHtml(d.title)}</strong>
        <p style="margin:6px 0 0;line-height:1.58;">${escapeHtml(d.desc)}</p>
        <div class="matrix-detail-pills">${d.pills.map((p) => `<span class="matrix-detail-pill">${escapeHtml(p)}</span>`).join('')}</div>
      `;
    };

    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        btns.forEach((b) => b.classList.toggle('active', b === btn));
        renderDim(btn.getAttribute('data-dim'));
      });
    });

    renderDim('audience');
  }

  /* ------------------------------------------------------------------------
     G. 500 条交付周期交互测算器
     ------------------------------------------------------------------------ */
  function initCalculator() {
    const state = { volume: 500, skus: 1, langs: 1 };
    const weeksOut = document.getElementById('calcWeeksOut');
    const firstBatch = document.getElementById('calcFirstBatch');
    const cadence = document.getElementById('calcCadence');
    const variants = document.getElementById('calcVariants');
    const carryCalcBtn = document.getElementById('carryCalcBtn');

    function recompute() {
      let minW = 4;
      let maxW = 5;
      if (state.volume === 1000) { minW = 5; maxW = 6; }
      if (state.volume === 2000) { minW = 6; maxW = 8; }
      if (state.skus >= 3) { minW += 1; maxW += 1; }
      if (state.langs >= 2) { maxW += 1; }

      if (weeksOut) weeksOut.textContent = `${minW}–${maxW} 周`;
      if (firstBatch) firstBatch.textContent = state.langs > 1 ? 'Day 8–12 交付（含母语校准）' : 'Day 7–10 交付';
      if (cadence) {
        cadence.textContent = state.volume === 500
          ? '20 → 80 → 200 → 200'
          : (state.volume === 1000 ? '40 → 160 → 400 → 400' : '80 → 320 → 800 → 800');
      }
      if (variants) variants.textContent = `${state.volume.toLocaleString()} 组独立视听结构`;
    }

    document.querySelectorAll('[data-calc-group]').forEach((group) => {
      const key = group.getAttribute('data-calc-group');
      const chips = Array.from(group.querySelectorAll('.choice-chip'));
      chips.forEach((chip) => {
        chip.addEventListener('click', () => {
          chips.forEach((c) => c.classList.toggle('active', c === chip));
          state[key] = Number(chip.getAttribute('data-val'));
          recompute();
        });
      });
    });

    carryCalcBtn?.addEventListener('click', () => {
      carryContextToLeadForm({
        bannerText: `已带入交付排期测算：${state.volume} 条 · ${state.skus}+ SKU · 预计 ${weeksOut?.textContent || '4–5 周'}（${cadence?.textContent}），提交后直接核算报价。`,
        feishuNote: `测算配置：${state.volume}条 / ${weeksOut?.textContent}`
      });
    });

    recompute();
  }

  /* ------------------------------------------------------------------------
     H. FAQ 手风琴
     ------------------------------------------------------------------------ */
  function initFaqAccordion() {
    document.querySelectorAll('#faqList .faq-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const isOpen = item.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(isOpen));
      });
    });
  }

  /* ------------------------------------------------------------------------
     I. 3 步轻表单 + 实时飞书卡片/多维表格推送模拟器
     ------------------------------------------------------------------------ */
  const leadState = {
    channels: ['TikTok Shop'],
    tier: '500 条精品测爆包（起订）',
    markets: ['北美（英语）'],
    skuUrl: '',
    contact: '',
    wechat: '',
    source: 'DeepSeek / ChatGPT / 豆包 AI 搜索',
    extraNote: ''
  };

  function carryContextToLeadForm({ skuUrl, bannerText, feishuNote }) {
    const banner = document.getElementById('prefillBanner');
    const urlField = document.getElementById('leadSkuUrl');
    if (skuUrl && urlField) {
      urlField.value = skuUrl;
      leadState.skuUrl = skuUrl;
    }
    if (feishuNote) leadState.extraNote = feishuNote;
    if (banner && bannerText) {
      banner.textContent = `✓ ${bannerText}`;
      banner.classList.add('show');
    }
    updateFeishuPreview();
    document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function updateFeishuPreview() {
    const elCh = document.getElementById('fPreviewChannel');
    const elTier = document.getElementById('fPreviewTier');
    const elMkt = document.getElementById('fPreviewMarket');
    const elSku = document.getElementById('fPreviewSku');
    const elCt = document.getElementById('fPreviewContact');
    const elOwn = document.getElementById('fPreviewOwner');

    if (elCh) elCh.textContent = leadState.channels.join(' + ') || 'TikTok Shop';
    if (elTier) elTier.textContent = leadState.tier;
    if (elMkt) elMkt.textContent = leadState.markets.join(' / ') || '北美（英语）';
    if (elSku) {
      elSku.textContent = leadState.extraNote || (leadState.skuUrl ? leadState.skuUrl.slice(0, 36) : '待填写或从 AI 引擎带入');
    }
    if (elCt) {
      const who = [leadState.contact, leadState.wechat].filter(Boolean).join(' / ') || '待填写';
      elCt.textContent = `${who} · ${leadState.source}`;
    }
    if (elOwn) {
      elOwn.textContent = leadState.tier.includes('暂未满')
        ? '@标哥（适配评估线索）'
        : '@明鉴 @也比（A 级 500 条优先单）';
    }
  }

  function initLeadFormAndFeishu() {
    const form = document.getElementById('leadCaptureForm');
    const steps = Array.from(document.querySelectorAll('.form-step'));
    const inds = Array.from(document.querySelectorAll('[data-step-ind]'));

    const gotoStep = (num) => {
      steps.forEach((s) => s.classList.toggle('active', Number(s.getAttribute('data-step')) === num));
      inds.forEach((ind) => {
        const n = Number(ind.getAttribute('data-step-ind'));
        ind.classList.toggle('active', n === num);
        ind.classList.toggle('done', n < num);
      });
    };

    document.querySelectorAll('[data-goto-step]').forEach((btn) => {
      btn.addEventListener('click', () => gotoStep(Number(btn.getAttribute('data-goto-step'))));
    });

    // 多选芯片
    document.querySelectorAll('[data-form-multi]').forEach((grp) => {
      const field = grp.getAttribute('data-form-multi');
      grp.querySelectorAll('.choice-chip').forEach((chip) => {
        chip.addEventListener('click', () => {
          chip.classList.toggle('active');
          const selected = Array.from(grp.querySelectorAll('.choice-chip.active')).map((c) => c.getAttribute('data-v'));
          leadState[field] = selected.length ? selected : [chip.getAttribute('data-v')];
          if (!selected.length) chip.classList.add('active');
          updateFeishuPreview();
        });
      });
    });

    // 单选芯片
    document.querySelectorAll('[data-form-single]').forEach((grp) => {
      const field = grp.getAttribute('data-form-single');
      const chips = Array.from(grp.querySelectorAll('.choice-chip'));
      chips.forEach((chip) => {
        chip.addEventListener('click', () => {
          chips.forEach((c) => c.classList.toggle('active', c === chip));
          leadState[field] = chip.getAttribute('data-v');
          updateFeishuPreview();
        });
      });
    });

    document.getElementById('leadSkuUrl')?.addEventListener('input', (e) => {
      leadState.skuUrl = e.target.value.trim();
      updateFeishuPreview();
    });
    document.getElementById('leadContactName')?.addEventListener('input', (e) => {
      leadState.contact = e.target.value.trim();
      updateFeishuPreview();
    });
    document.getElementById('leadWechat')?.addEventListener('input', (e) => {
      leadState.wechat = e.target.value.trim();
      updateFeishuPreview();
    });

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const badge = document.getElementById('feishuStatusBadge');
      const recId = document.getElementById('feishuRecordId');
      const banner = document.getElementById('prefillBanner');
      const idCode = `REC-FF-${Math.floor(1000 + Math.random() * 9000)}`;

      if (badge) {
        badge.textContent = '推送中...';
        badge.style.background = 'rgba(255,118,95,0.28)';
        badge.style.color = '#FFD4CC';
      }

      setTimeout(() => {
        if (recId) recId.textContent = idCode;
        if (badge) {
          badge.textContent = '✅ 已写入多维表格并 @主创 (1.1s)';
          badge.style.background = 'rgba(84,189,164,0.28)';
          badge.style.color = '#7BE6CC';
        }
        if (banner) {
          banner.textContent = `✅ 演示提交成功！线索 ${idCode} 已模拟写入飞书多维表格并 @明鉴 @也比（24 小时内发出同品类样片与评估）。`;
          banner.classList.add('show');
        }
      }, 650);
    });

    updateFeishuPreview();
  }

  /* ------------------------------------------------------------------------
     J. GEO / SEO 透视模式（页面实体标注 + 右侧 4-Tab 抽屉）
     ------------------------------------------------------------------------ */
  function initGeoXrayMode() {
    const toggleBtn = document.getElementById('geoToggleBtn');
    const dockGeoBtn = document.getElementById('dockGeoBtn');
    const drawer = document.getElementById('geoDrawer');
    const backdrop = document.getElementById('geoDrawerBackdrop');
    const closeBtn = document.getElementById('closeGeoDrawerBtn');
    const tabBtns = Array.from(document.querySelectorAll('.geo-dtab'));

    const openDrawer = () => {
      document.body.classList.add('geo-xray-active');
      drawer?.classList.add('open');
      drawer?.setAttribute('aria-hidden', 'false');
      backdrop?.classList.add('open');
      toggleBtn?.classList.add('active');
      toggleBtn?.setAttribute('aria-expanded', 'true');
      const lbl = toggleBtn?.querySelector('[data-i18n="geoToggleText"]');
      if (lbl) lbl.textContent = I18N[currentLang].geoToggleActive;
      renderGeoDrawerTab();
      syncDockVisibility();
    };

    const toggle = () => {
      if (drawer?.classList.contains('open')) closeGeoDrawer();
      else openDrawer();
    };

    toggleBtn?.addEventListener('click', toggle);
    dockGeoBtn?.addEventListener('click', openDrawer);
    closeBtn?.addEventListener('click', closeGeoDrawer);
    backdrop?.addEventListener('click', closeGeoDrawer);

    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentGeoTab = btn.getAttribute('data-geo-tab') || 'sim';
        tabBtns.forEach((b) => b.classList.toggle('active', b === btn));
        renderGeoDrawerTab();
      });
    });
  }

  function closeGeoDrawer() {
    const toggleBtn = document.getElementById('geoToggleBtn');
    const drawer = document.getElementById('geoDrawer');
    const backdrop = document.getElementById('geoDrawerBackdrop');
    document.body.classList.remove('geo-xray-active');
    drawer?.classList.remove('open');
    drawer?.setAttribute('aria-hidden', 'true');
    backdrop?.classList.remove('open');
    toggleBtn?.classList.remove('active');
    toggleBtn?.setAttribute('aria-expanded', 'false');
    const lbl = toggleBtn?.querySelector('[data-i18n="geoToggleText"]');
    if (lbl) lbl.textContent = I18N[currentLang].geoToggleText;
    syncDockVisibility();
  }

  function renderGeoDrawerTab() {
    const body = document.getElementById('geoDrawerBody');
    if (!body) return;

    if (currentGeoTab === 'sim') {
      const sim = GEO_DATA.simulations[currentSimIdx] || GEO_DATA.simulations[0];
      body.innerHTML = `
        <p style="margin:0 0 12px;color:#9CB4AE;">模拟出海品牌老板在 4 大 AI 搜索引擎提问时，大模型如何抓取本页 GEO 直答块、JSON-LD 与 <code style="color:#7BE6CC;">llms.txt</code> 并直接引用流域科技：</p>
        <div class="sim-engine-pills">
          ${GEO_DATA.simulations.map((s, i) => `
            <button type="button" class="sim-engine-btn ${i === currentSimIdx ? 'active' : ''}" data-sim-idx="${i}">${escapeHtml(s.engine)}</button>
          `).join('')}
        </div>
        <div class="sim-box">
          <div style="font-size:11px;font-family:var(--font-mono);color:#7BE6CC;margin-bottom:6px;">USER PROMPT · 高商业意图提问</div>
          <div class="sim-prompt">${escapeHtml(sim.prompt)}</div>
          <div style="font-size:11px;font-family:var(--font-mono);color:#7BE6CC;margin-bottom:6px;">${escapeHtml(sim.engine)} · AI DIRECT CITATION PREVIEW</div>
          <div class="sim-answer">${escapeHtml(sim.answer).replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</div>
          <div style="font-size:11px;font-family:var(--font-mono);color:#9CB4AE;">VERIFIED CITATION TRIGGERS</div>
          ${sim.cites.map((c) => `
            <div class="sim-cite">
              <strong style="color:#FFFFFF;">[${c.num}] ${escapeHtml(c.label)}</strong><br />
              <span style="color:#9EDFD0;">${escapeHtml(c.trigger)}</span>
            </div>
          `).join('')}
        </div>
      `;
      body.querySelectorAll('[data-sim-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          currentSimIdx = Number(btn.getAttribute('data-sim-idx'));
          renderGeoDrawerTab();
        });
      });
    } else if (currentGeoTab === 'keywords') {
      body.innerHTML = `
        <p style="margin:0 0 14px;color:#9CB4AE;">首页 H1 → 8 组 H2 → 4 块直答内容严格按以下 5 维商业与合规意图排布（杜绝隐形堆词）：</p>
        ${GEO_DATA.keywords.map((k) => `
          <div style="background:rgba(255,255,255,0.04);border:1px solid rgba(123,230,204,0.16);border-radius:12px;padding:12px 14px;margin-bottom:10px;">
            <div style="font-size:12px;font-weight:800;color:#7BE6CC;font-family:var(--font-mono);margin-bottom:8px;">${escapeHtml(k.tier)}</div>
            <div class="matrix-tag-list" style="margin-bottom:6px;">
              ${k.zh.map((w) => `<span class="matrix-tag">${escapeHtml(w)}</span>`).join('')}
            </div>
            <div class="matrix-tag-list">
              ${k.en.map((w) => `<span class="matrix-tag" style="background:rgba(84,189,164,0.14);color:#A8ECE0;">${escapeHtml(w)}</span>`).join('')}
            </div>
          </div>
        `).join('')}
      `;
    } else if (currentGeoTab === 'schema') {
      const ldScript = document.getElementById('flowfieldJsonLd');
      let nodeCount = 9;
      let nodeTypes = ['Organization', 'WebSite', 'WebPage', 'Service', 'HowTo', 'VideoObject × 3', 'FAQPage'];
      try {
        const parsed = JSON.parse(ldScript?.textContent || '{}');
        if (Array.isArray(parsed['@graph'])) nodeCount = parsed['@graph'].length;
      } catch (_) {}

      body.innerHTML = `
        <div style="background:rgba(84,189,164,0.12);border:1px solid rgba(84,189,164,0.34);border-radius:12px;padding:13px 15px;margin-bottom:14px;">
          <div style="font-size:12px;font-weight:800;color:#7BE6CC;font-family:var(--font-mono);">EMBEDDED @GRAPH JSON-LD · ${nodeCount} VERIFIED NODES</div>
          <div class="matrix-tag-list" style="margin-top:8px;">
            ${nodeTypes.map((t) => `<span class="matrix-tag">✓ ${t}</span>`).join('')}
          </div>
          <div style="font-size:12px;color:#CBE2DC;margin-top:8px;">已遵循 2026「可见双生原则」：FAQPage / Service / VideoObject / HowTo 与页面可见 HTML 100% 镜像一致。</div>
        </div>
        <div style="font-size:12px;font-weight:800;color:#FFFFFF;margin-bottom:8px;">robots.txt · AI 爬虫放行策略（Visibility-First）</div>
        <div style="display:flex;flex-direction:column;gap:7px;">
          ${GEO_DATA.crawlers.map((c) => `
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:10px;padding:9px 12px;">
              <div>
                <div style="font-size:12px;font-weight:700;color:#FFFFFF;font-family:var(--font-mono);">${escapeHtml(c.bot)}</div>
                <div style="font-size:11px;color:#93ADA6;">${escapeHtml(c.platform)}</div>
              </div>
              <span style="font-size:11px;font-family:var(--font-mono);color:#7BE6CC;background:rgba(84,189,164,0.16);padding:3px 8px;border-radius:99px;">${c.rule}</span>
            </div>
          `).join('')}
        </div>
      `;
    } else {
      body.innerHTML = `
        <p style="margin:0 0 10px;color:#9CB4AE;">根目录已实装 4 份机器可读 GEO/SEO 工程文件（点击可直接打开原文件验收）：</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
          <a href="llms.txt" target="_blank" rel="noopener" class="geo-dtab active">打开 llms.txt ↗</a>
          <a href="llms-full.txt" target="_blank" rel="noopener" class="geo-dtab">打开 llms-full.txt ↗</a>
          <a href="robots.txt" target="_blank" rel="noopener" class="geo-dtab">打开 robots.txt ↗</a>
          <a href="sitemap.xml" target="_blank" rel="noopener" class="geo-dtab">打开 sitemap.xml ↗</a>
        </div>
        <pre class="geo-code-pre" id="llmsPreviewPre">${escapeHtml(GEO_DATA.llmsFallback)}</pre>
      `;
      if (window.location.protocol.startsWith('http')) {
        fetch('llms.txt')
          .then((r) => (r.ok ? r.text() : null))
          .then((txt) => {
            const pre = document.getElementById('llmsPreviewPre');
            if (txt && pre) pre.textContent = txt;
          })
          .catch(() => {});
      }
    }
  }

  /* ------------------------------------------------------------------------
     K. 中英双语真实切换
     ------------------------------------------------------------------------ */
  function initLanguageToggle() {
    const btns = Array.from(document.querySelectorAll('.lang-btn'));
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-lang');
        if (!I18N[lang] || lang === currentLang) return;
        currentLang = lang;
        btns.forEach((b) => b.classList.toggle('active', b === btn));
        applyLanguage(lang);
      });
    });
  }

  function applyLanguage(lang) {
    const dict = I18N[lang];
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key]) el.innerHTML = dict[key];
    });
  }

  /* ------------------------------------------------------------------------
     L. 智能避让右下悬浮条（首屏 <= 520px / 页脚入屏 / 弹窗打开时自动隐藏）
     ------------------------------------------------------------------------ */
  let footerVisible = false;

  function syncDockVisibility() {
    const dock = document.getElementById('floatingDock');
    const footer = document.getElementById('siteFooter');
    const drawerOpen = document.getElementById('geoDrawer')?.classList.contains('open');
    const lbOpen = document.getElementById('videoLightbox')?.classList.contains('open');
    if (!dock) return;
    const inHeroTop = window.scrollY <= 520;
    const nearFooter = footer ? footer.getBoundingClientRect().top < window.innerHeight + 36 : false;
    dock.classList.toggle('dock-hidden', Boolean(inHeroTop || footerVisible || nearFooter || drawerOpen || lbOpen));
  }

  function initSmartFloatingDock() {
    const footer = document.getElementById('siteFooter');
    window.addEventListener('scroll', syncDockVisibility, { passive: true });
    window.addEventListener('resize', syncDockVisibility, { passive: true });
    if (footer && typeof IntersectionObserver !== 'undefined') {
      const io = new IntersectionObserver((entries) => {
        footerVisible = entries.some((e) => e.isIntersecting);
        syncDockVisibility();
      }, { threshold: 0.04 });
      io.observe(footer);
    }
    syncDockVisibility();
  }

  /* ------------------------------------------------------------------------
     工具函数
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
})();
