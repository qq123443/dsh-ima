/* 自动生成，请勿直接编辑。源码：build/client.src.js */
/* 重新构建：node build/build.mjs */
/* 预览引擎已拆到 lib/viewer.js，由宿主半的 /api/local-ima/viewer.js 提供，首次预览时才加载。 */
window.__ModuleLoader__.load({
  id: '@local/dsh-ima',
  factory: (require) => {
    var module = { exports: {} }
    var exports = module.exports

    var DSH_ICONS = { ICON_SYMBOLS: ICON_SYMBOLS, iconSvg: iconSvg, hasIcon: hasIcon }

    /**
     * DSH 内置图标（提取自 DSH 客户端，保持与宿主视觉一致）
     *
     * 来源：dsh-web-frontend bundle 的 ICON_SYMBOLS（内联 SVG，viewBox 0 0 17 17）
     * 特性：stroke="currentColor"，自动跟随 DSH 主题色；regular 线宽 1 / medium 1.5
     *
     * ⚠️ DSH 没有把图标库作为独立包导出，插件无法 require，只能内联。
     *    升级 DSH 后如果宿主图标变了，重跑 test/extract-icons.js 再跑
     *    test/gen-icons.js 即可同步。
     */
    
    var ICON_SYMBOLS = {
      // 知识库/文件夹（与 ima 文件列表一致的实心文件夹）
      "folder-open": { size: 16, tpl: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke-width=\"${e}\"><path d=\"M2.55912 7.93683C2.67584 7.49906 3.0723 7.19446 3.52536 7.19446H13.6491C14.3061 7.19446 14.7846 7.81725 14.6153 8.45209L13.4411 12.856C13.3244 13.2938 12.9279 13.5984 12.4748 13.5984H2.35113C1.69411 13.5984 1.21562 12.9756 1.38489 12.3407L2.55912 7.93683Z\" fill=\"currentColor\" opacity=\"0.16\"></path><path d=\"M13.6491 6.69446C14.6346 6.69453 15.3522 7.62895 15.0983 8.58118L13.9245 12.9845C13.7494 13.6412 13.1539 14.0988 12.4743 14.0988H2.35126C1.36574 14.0988 0.648153 13.1643 0.902044 12.212L2.07587 7.80774C2.25102 7.15128 2.84567 6.69455 3.52509 6.69446H13.6491ZM3.52509 7.69446C3.29865 7.69455 3.10004 7.84674 3.04169 8.06555L1.86786 12.4698C1.78345 12.7872 2.02285 13.0988 2.35126 13.0988H12.4743C12.7007 13.0988 12.8992 12.9463 12.9577 12.7277L14.1325 8.32336C14.2171 8.00598 13.9776 7.69453 13.6491 7.69446H3.52509Z\" fill=\"currentColor\"></path><path d=\"M4.7666 1.90137C5.13227 1.90144 5.48571 2.03525 5.75977 2.27734L7.27246 3.61328C7.36379 3.69382 7.48174 3.73828 7.60352 3.73828H12.3994C13.2276 3.73841 13.8993 4.41005 13.8994 5.23828V6.7168C13.8183 6.70327 13.735 6.69436 13.6494 6.69434H12.8994V5.23828C12.8993 4.96233 12.6754 4.73841 12.3994 4.73828H7.60352C7.23781 4.73828 6.88446 4.60438 6.61035 4.3623L5.09766 3.02637C5.00636 2.94576 4.88838 2.90144 4.7666 2.90137H2.0498C1.77366 2.90137 1.5498 3.12523 1.5498 3.40137V9.78223L0.902344 12.2119C0.648452 13.1642 1.36604 14.0986 2.35156 14.0986H2.0498C1.2214 14.0986 0.549838 13.427 0.549805 12.5986V3.40137C0.549805 2.57294 1.22138 1.90137 2.0498 1.90137H4.7666Z\" fill=\"currentColor\"></path></svg>" },
      // 文件夹（线性）
      "folder-open-outline": { size: 16, tpl: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke-width=\"${e}\"><path d=\"M12.3994 13.5986H2.04956C1.49728 13.5986 1.04956 13.1509 1.04956 12.5986V3.40137C1.04956 2.84908 1.49728 2.40137 2.04956 2.40137H4.76632C5.01016 2.40137 5.24561 2.49046 5.42836 2.6519L6.94088 3.98799C7.12364 4.14943 7.35908 4.23852 7.60293 4.23852H12.3994C12.9517 4.23852 13.3994 4.68624 13.3994 5.23852V7.16991\" stroke=\"currentColor\"></path><path d=\"M2.55911 7.93683C2.67584 7.49906 3.07229 7.19446 3.52536 7.19446H13.6491C14.3061 7.19446 14.7846 7.81725 14.6153 8.45209L13.4411 12.856C13.3244 13.2938 12.9279 13.5984 12.4748 13.5984H2.35113C1.69411 13.5984 1.21562 12.9756 1.38489 12.3407L2.55911 7.93683Z\" stroke=\"currentColor\"></path></svg>" },
      // 折叠的文件夹/关闭态
      "folder-close": { size: 16, tpl: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke-width=\"${e}\"><path d=\"M1.50439 3.11059C1.50439 2.55831 1.95211 2.1106 2.50439 2.1106H5.43389C5.67773 2.1106 5.91318 2.19969 6.09593 2.36113L7.71649 3.79265C7.89924 3.95409 8.1347 4.04319 8.3785 4.04319H13.4958C14.0481 4.04319 14.4958 4.4909 14.4958 5.04319V12.8894C14.4958 13.4417 14.0481 13.8894 13.4958 13.8894H2.50439C1.95211 13.8894 1.50439 13.4417 1.50439 12.8894V4.04319V3.11059Z\" stroke=\"currentColor\"></path><path d=\"M3.63501 7.66614H12.3647\" stroke=\"currentColor\"></path></svg>" },
      // 搜索
      "search-outline": { size: 16, tpl: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke-width=\"${e}\"><path d=\"M6.58727 11.8586C9.55061 11.8586 11.9529 9.45637 11.9529 6.49304C11.9529 3.5297 9.55061 1.12744 6.58727 1.12744C3.62394 1.12744 1.22168 3.5297 1.22168 6.49304C1.22168 9.45637 3.62394 11.8586 6.58727 11.8586Z\" stroke=\"currentColor\"></path><path d=\"M10.2991 10.3933L14.7783 14.8725\" stroke=\"currentColor\"></path></svg>" },
      // 刷新
      "refresh-outline": { size: 16, tpl: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke-width=\"${e}\"><path d=\"M14.5001 8C14.5 9.28552 14.1188 10.5422 13.4045 11.611C12.6903 12.6799 11.6752 13.5129 10.4875 14.0049C9.29982 14.4968 7.99295 14.6255 6.73212 14.3747C5.4713 14.124 4.31314 13.505 3.4041 12.596C2.49514 11.687 1.87614 10.5288 1.62537 9.26798C1.37459 8.00716 1.50331 6.70028 1.99525 5.51261C2.48719 4.32494 3.32025 3.30981 4.3891 2.59557C5.45795 1.88134 6.71458 1.50008 8.0001 1.5C9.9001 1.5 11.7001 2.3 13.0001 3.6L14.5001 5.1\" stroke=\"currentColor\"></path><path d=\"M14.4999 1.5V5.1H10.8999\" stroke=\"currentColor\"></path></svg>" },
      // 新建/上传
      "plus-outline": { size: 16, tpl: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke-width=\"${e}\"><path d=\"M8 2V14\" stroke=\"currentColor\"></path><path d=\"M2 8H14\" stroke=\"currentColor\"></path></svg>" },
      // 复制
      "copy-outline": { size: 16, tpl: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke-width=\"${e}\"><rect x=\"1.52075\" y=\"4.07373\" width=\"10.3932\" height=\"10.3932\" rx=\"2\" stroke=\"currentColor\"></rect><path d=\"M11.9792 1.53296C13.36 1.53296 14.4792 2.65225 14.4792 4.03296V9.42847C14.4792 10.3756 13.9521 11.1987 13.1755 11.6228V10.3298C13.3652 10.0787 13.4792 9.7674 13.4792 9.42847V4.03296C13.4792 3.20453 12.8077 2.53296 11.9792 2.53296H6.58374C6.27966 2.53301 5.99684 2.6235 5.7605 2.77905H4.42358C4.85652 2.03463 5.66056 1.53304 6.58374 1.53296H11.9792Z\" fill=\"currentColor\"></path></svg>" },
      // 打开原文/链接
      "link-outline": { size: 16, tpl: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke-width=\"${e}\"><path d=\"M6.59961 9.40051C6.82779 9.6334 7.10015 9.81842 7.40074 9.94472C7.70132 10.071 8.02409 10.1361 8.35013 10.1361C8.67618 10.1361 8.99894 10.071 9.29953 9.94472C9.60011 9.81842 9.87247 9.6334 10.1007 9.40051L12.9015 6.59967C13.3658 6.13541 13.6266 5.50572 13.6266 4.84915C13.6266 4.19258 13.3658 3.56289 12.9015 3.09863C12.4372 2.63436 11.8075 2.37354 11.151 2.37354C10.4944 2.37354 9.86472 2.63436 9.40045 3.09863L9.05034 3.44873\" stroke=\"currentColor\"></path><path d=\"M9.40051 6.59959C9.17233 6.3667 8.89997 6.18169 8.59939 6.05538C8.2988 5.92907 7.97603 5.86401 7.64999 5.86401C7.32395 5.86401 7.00118 5.92907 6.70059 6.05538C6.40001 6.18169 6.12765 6.3667 5.89946 6.59959L3.09863 9.40043C2.63436 9.8647 2.37354 10.4944 2.37354 11.151C2.37354 11.8075 2.63436 12.4372 3.09863 12.9015C3.56289 13.3657 4.19258 13.6266 4.84915 13.6266C5.50572 13.6266 6.13541 13.3657 6.59967 12.9015L6.94978 12.5514\" stroke=\"currentColor\"></path></svg>" },
      // 引用到对话
      "share-outline": { size: 16, tpl: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke-width=\"${e}\"><path d=\"M14.1256 7.58723C14.3483 7.81942 14.3482 8.18589 14.1254 8.41799L8.6646 14.1077C8.53985 14.2377 8.32031 14.1494 8.32031 13.9692L8.32035 10.2039C8.32035 10.1943 8.31534 10.1864 8.30592 10.1849C8.08306 10.148 5.30067 9.7729 1.50993 13.2904C1.49711 13.3023 1.47561 13.2943 1.4757 13.2768C1.49273 9.87168 3.42001 5.07166 8.29999 5.05835C8.31103 5.05832 8.32035 5.04937 8.32035 5.03832L8.32031 2.03109C8.32031 1.85088 8.53993 1.76259 8.66466 1.89266L14.1256 7.58723Z\" stroke=\"currentColor\"></path></svg>" },
      // 下载原文件
      "download-outline": { size: 16, tpl: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke-width=\"${e}\"><path d=\"M8 1.95317V10.0469\" stroke=\"currentColor\"></path><path d=\"M4.25 6.29688L8 10.0469L11.75 6.29688\" stroke=\"currentColor\"></path><path d=\"M1.5 10.0469V13.158C1.5 13.3937 1.60536 13.6198 1.79289 13.7865C1.98043 13.9532 2.23478 14.0469 2.5 14.0469H13.5C13.7652 14.0469 14.0196 13.9532 14.2071 13.7865C14.3946 13.6198 14.5 13.3937 14.5 13.158V10.0469\" stroke=\"currentColor\"></path></svg>" },
      // 折叠/展开（下）
      "chevron-down-outline": { size: 14, tpl: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke-width=\"${e}\"><path d=\"M4 6L7.29289 9.29289C7.68342 9.68342 8.31658 9.68342 8.70711 9.29289L12 6\" stroke=\"currentColor\"></path></svg>" },
      // 折叠/展开（右）
      "chevron-right-outline": { size: 14, tpl: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke-width=\"${e}\"><path d=\"M6 12L9.29289 8.70711C9.68342 8.31658 9.68342 7.68342 9.29289 7.29289L6 4\" stroke=\"currentColor\"></path></svg>" },
      // 返回
      "chevron-left-outline": { size: 14, tpl: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke-width=\"${e}\"><path d=\"M10 4L6.70711 7.29289C6.31658 7.68342 6.31658 8.31658 6.70711 8.70711L10 12\" stroke=\"currentColor\"></path></svg>" },
      // 关闭
      "close-outline": { size: 16, tpl: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke-width=\"${e}\"><path d=\"M2.5 2.5L13.5 13.5\" stroke=\"currentColor\"></path><path d=\"M13.5 2.5L2.5 13.5\" stroke=\"currentColor\"></path></svg>" },
      // 完成/已选
      "check-outline": { size: 16, tpl: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke-width=\"${e}\"><path d=\"M2.25 8.5L5.49732 11.7473C5.90519 12.1552 6.57263 12.1344 6.95426 11.7018L13.75 4\" stroke=\"currentColor\"></path></svg>" },
      // 验证通过
      "check-circle-outline": { size: 16, tpl: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke-width=\"${e}\"><path d=\"M12.5303 6.53027L8.80273 10.2578C8.54967 10.5109 8.31796 10.7439 8.10645 10.9141C7.88375 11.0932 7.616 11.2602 7.27344 11.3145C7.09229 11.3431 6.90771 11.3431 6.72656 11.3145C6.384 11.2602 6.11625 11.0932 5.89355 10.9141C5.68204 10.7439 5.45033 10.5109 5.19727 10.2578L3.46973 8.53027L4.53027 7.46973L6.25781 9.19727C6.53457 9.47402 6.70036 9.63859 6.83398 9.74609C6.95637 9.84453 6.98241 9.83644 6.96094 9.83301C6.98679 9.83709 7.01321 9.83709 7.03906 9.83301C7.01759 9.83644 7.04363 9.84453 7.16602 9.74609C7.29964 9.63859 7.46543 9.47402 7.74219 9.19727L11.4697 5.46973L12.5303 6.53027Z\" fill=\"currentColor\"></path><path d=\"M14.5996 8C14.5996 4.35492 11.6451 1.40039 8 1.40039C4.35492 1.40039 1.40039 4.35492 1.40039 8C1.40039 11.6451 4.35492 14.5996 8 14.5996C11.6451 14.5996 14.5996 11.6451 14.5996 8ZM15.9004 8C15.9004 12.363 12.363 15.9004 8 15.9004C3.63695 15.9004 0.0996094 12.363 0.0996094 8C0.0996094 3.63695 3.63695 0.0996094 8 0.0996094C12.363 0.0996094 15.9004 3.63695 15.9004 8Z\" fill=\"currentColor\"></path></svg>" },
      // 警告
      "warning-outline": { size: 16, tpl: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke-width=\"${e}\"><path d=\"M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5Z\" stroke=\"currentColor\"></path><path d=\"M8 4.29199V9.79199\" stroke=\"currentColor\"></path><path d=\"M8 10.708V11.708\" stroke=\"currentColor\"></path></svg>" },
      // 风险提示
      "warning-triangle-outline": { size: 16, tpl: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"${e}\"><path d=\"M6.87 2.6a1.33 1.33 0 0 1 2.26 0l5.34 9.33A1.33 1.33 0 0 1 13.33 14H2.67a1.33 1.33 0 0 1-1.14-2.07Z\" stroke=\"currentColor\"></path><path d=\"M8 6v3m0 2.33h.01\" stroke=\"currentColor\"></path></svg>" },
      // 说明
      "info-outline": { size: 14, tpl: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 14 14\" fill=\"none\" stroke-width=\"${e}\"><path d=\"M12.5757 7.00012C12.5757 3.92085 10.0794 1.42463 7.00012 1.42456C3.9208 1.42456 1.42456 3.9208 1.42456 7.00012C1.42463 10.0794 3.92085 12.5757 7.00012 12.5757C10.0793 12.5756 12.5756 10.0793 12.5757 7.00012ZM13.8002 7.00012C13.8001 10.7559 10.7559 13.8001 7.00012 13.8002C3.2443 13.8002 0.199291 10.7559 0.199219 7.00012C0.199219 3.24426 3.24426 0.199219 7.00012 0.199219C10.7559 0.199291 13.8002 3.2443 13.8002 7.00012Z\" fill=\"currentColor\"></path><path d=\"M7.6127 3.18921V4.55986H6.38735V3.18921H7.6127Z\" fill=\"currentColor\"></path><path d=\"M7.6127 5.68921V10.8109H6.38735V5.68921H7.6127Z\" fill=\"currentColor\"></path></svg>" },
      // 最近验证时间
      "clock-outline": { size: 16, tpl: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke-width=\"${e}\"><path d=\"M8 14C11.3137 14 14 11.3137 14 8C14 4.68629 11.3137 2 8 2C4.68629 2 2 4.68629 2 8C2 11.3137 4.68629 14 8 14Z\" stroke=\"currentColor\"></path><path d=\"M8 4.31V8.46L11 10.08\" stroke=\"currentColor\"></path></svg>" },
      // 文档类（PDF / Word / PPT / 文本）
      "deliver-doc": { size: 16, tpl: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke-width=\"${e}\"><path d=\"M6.15479 4.91687H9.84543\" stroke=\"currentColor\"></path><path d=\"M11.8798 9.55347V2.71525C11.8798 2.37416 11.564 2.09766 11.1744 2.09766H4.82577C4.43618 2.09766 4.12036 2.37416 4.12036 2.71525V9.55347\" stroke=\"currentColor\"></path><path d=\"M2.28735 13.8022V8.84792C2.28735 8.77514 2.36262 8.72673 2.42884 8.75693L13.2936 13.7112C13.3914 13.7558 13.3596 13.9022 13.2521 13.9022H2.38735C2.33213 13.9022 2.28735 13.8575 2.28735 13.8022Z\" stroke=\"currentColor\"></path><path d=\"M7.46929 10.979L13.5783 8.7416C13.6435 8.7177 13.7126 8.76601 13.7126 8.83551L13.7125 13.8022C13.7125 13.8574 13.6678 13.9022 13.6125 13.9022H7.99999\" stroke=\"currentColor\"></path><path d=\"M6.15479 7.2395H9.05644\" stroke=\"currentColor\"></path></svg>" },
      // Excel / 表格（完成态归档，视觉上像表格）
      "archive-check-outline": { size: 16, tpl: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"${e}\"><rect x=\"1.9\" y=\"2.1\" width=\"12.2\" height=\"3.4\" rx=\"1.1\"></rect><path d=\"M2.95 5.7v4.8a2.9 2.9 0 0 0 2.9 2.9h4.3a2.9 2.9 0 0 0 2.9-2.9V5.7\"></path><path d=\"m6 9.35 1.4 1.4 2.6-2.6\"></path></svg>" },
      // 压缩包/其它归档
      "archive-outline": { size: 20, tpl: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke-width=\"${e}\"><path d=\"M13.5 2.5H2.5C1.94772 2.5 1.5 2.94772 1.5 3.5V4.5C1.5 5.05228 1.94772 5.5 2.5 5.5H13.5C14.0523 5.5 14.5 5.05228 14.5 4.5V3.5C14.5 2.94772 14.0523 2.5 13.5 2.5Z\" stroke=\"currentColor\"></path><path d=\"M2.5 5.5V13.5C2.5 13.7652 2.60536 14.0196 2.79289 14.2071C2.98043 14.3946 3.23478 14.5 3.5 14.5H12.5C12.7652 14.5 13.0196 14.3946 13.2071 14.2071C13.3946 14.0196 13.5 13.7652 13.5 13.5V5.5\" stroke=\"currentColor\"></path><path d=\"M6.5 9.5H9.5\" stroke=\"currentColor\"></path></svg>" },
      // Markdown 笔记
      "list-pen-outline": { size: 16, tpl: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke-width=\"${e}\"><path d=\"M4.9375 5.90295H11.0625\" stroke=\"currentColor\"></path><path d=\"M4.9375 9.02991H8.27841\" stroke=\"currentColor\"></path><path d=\"M12.5 1.32617C13.3039 1.32617 14 1.95171 14 2.77637V7.61328L13 8.68164V2.77637C13 2.55186 12.8007 2.32617 12.5 2.32617H3.5C3.1993 2.32617 3 2.55186 3 2.77637V13.2246C3.00044 13.4489 3.19963 13.6738 3.5 13.6738H8.32812L7.39258 14.6738H3.5C2.69637 14.6738 2.00042 14.0489 2 13.2246V2.77637C2 1.95171 2.69613 1.32617 3.5 1.32617H12.5Z\" fill=\"currentColor\"></path><path d=\"M8.97212 14.3693C9.17511 14.5723 9.37811 14.7753 9.5811 14.9783C9.67012 14.8953 9.75914 14.8123 9.84815 14.7293C11.4505 13.2352 13.0528 11.7411 14.6551 10.247C14.7441 10.164 14.8331 10.081 14.9221 9.99803C14.5989 9.6748 14.2756 9.35157 13.9524 9.02834C13.8694 9.11736 13.7864 9.20637 13.7034 9.29539C12.2093 10.8977 10.7152 12.5 9.22113 14.1023C9.13813 14.1913 9.05513 14.2803 8.97212 14.3693Z\" fill=\"currentColor\"></path><path d=\"M11.6323 13.7841C11.6323 14.0395 11.6323 14.295 11.6323 14.5504C11.6812 14.5523 11.7301 14.5543 11.779 14.5562C12.659 14.5913 13.539 14.6263 14.419 14.6614C14.4679 14.6633 14.5168 14.6653 14.5657 14.6672C14.5657 14.3339 14.5657 14.0006 14.5657 13.6672C14.5168 13.6692 14.4679 13.6711 14.419 13.6731C13.539 13.7081 12.659 13.7432 11.779 13.7783C11.7301 13.7802 11.6812 13.7821 11.6323 13.7841Z\" fill=\"currentColor\"></path></svg>" },
      // ima 笔记
      "skill-outline": { size: 16, tpl: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 17 17\" fill=\"none\" stroke-width=\"${e}\"><path d=\"M4.57788 5.77124H10.7029\" stroke=\"currentColor\"></path><path d=\"M4.57788 8.89819H7.91879\" stroke=\"currentColor\"></path><path d=\"M12.1404 1.19446C12.9442 1.19446 13.6404 1.81999 13.6404 2.64465V8.89856H12.6404V2.64465C12.6404 2.42015 12.4411 2.19446 12.1404 2.19446H3.14038C2.83968 2.19446 2.64038 2.42015 2.64038 2.64465V13.0929C2.64082 13.3172 2.84001 13.5421 3.14038 13.5421H8.88159V14.5421H3.14038C2.33675 14.5421 1.6408 13.9172 1.64038 13.0929V2.64465C1.64038 1.81999 2.33651 1.19446 3.14038 1.19446H12.1404Z\" fill=\"currentColor\"></path><path d=\"M12.0051 15.1056C12.0051 13.6395 10.8166 12.451 9.35059 12.451C10.8166 12.451 12.0051 11.2626 12.0051 9.79651C12.0051 11.2626 13.1936 12.451 14.6597 12.451C13.1936 12.451 12.0051 13.6395 12.0051 15.1056Z\" stroke=\"currentColor\"></path></svg>" },
      // 图片
      "browse-outline": { size: 16, tpl: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke-width=\"${e}\"><path d=\"M4.9375 5.90295H11.0625\" stroke=\"currentColor\"></path><path d=\"M4.9375 9.02991H8.27841\" stroke=\"currentColor\"></path><path d=\"M12.5 1.32617C13.3039 1.32617 14 1.95171 14 2.77637V13.2246C13.9996 14.0489 13.3036 14.6738 12.5 14.6738H3.5C2.69637 14.6738 2.00042 14.0489 2 13.2246V2.77637C2 1.95171 2.69613 1.32617 3.5 1.32617H12.5ZM3.5 2.32617C3.1993 2.32617 3 2.55186 3 2.77637V13.2246C3.00044 13.4489 3.19963 13.6738 3.5 13.6738H12.5C12.8004 13.6738 12.9996 13.4489 13 13.2246V2.77637C13 2.55186 12.8007 2.32617 12.5 2.32617H3.5Z\" fill=\"currentColor\"></path></svg>" },
      // 网页/微信文章
      "globe-outline": { size: 14, tpl: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke-width=\"${e}\"><path d=\"M7.99986 14.0887C11.3626 14.0887 14.0886 11.3627 14.0886 7.99998C14.0886 4.63727 11.3626 1.91125 7.99986 1.91125C4.63715 1.91125 1.91113 4.63727 1.91113 7.99998C1.91113 11.3627 4.63715 14.0887 7.99986 14.0887Z\" stroke=\"currentColor\"></path><path d=\"M2.34619 8H13.6538\" stroke=\"currentColor\" stroke-linecap=\"square\"></path><path d=\"M7.99976 14.0889C9.23509 14.0889 10.1743 11.3629 10.1743 8.00006C10.1743 4.63739 9.23509 1.91138 7.99976 1.91138\" stroke=\"currentColor\"></path><path d=\"M7.99973 14.0889C6.76445 14.0889 5.8252 11.3629 5.8252 8.00006C5.8252 4.63739 6.76445 1.91138 7.99973 1.91138\" stroke=\"currentColor\"></path></svg>" },
      // 数据/表格/知识库
      "database-outline": { size: 16, tpl: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke-width=\"${e}\"><path d=\"M13.1967 5.1869C13.7232 4.77378 14.0003 4.30517 14.0001 3.82819C14.0003 3.3512 13.7232 2.88259 13.1967 2.46947C12.6702 2.05635 11.9128 1.71328 11.0006 1.47475C10.0885 1.23621 9.05371 1.11062 8.00039 1.1106C6.94707 1.11057 5.9123 1.23612 5.00009 1.47461C4.08742 1.71301 3.32948 2.05604 2.80249 2.46919C2.2755 2.88235 1.99805 3.35106 1.99805 3.82819C1.99805 4.30531 2.2755 4.77402 2.80249 5.18718C3.32948 5.60033 4.08742 5.94336 5.00009 6.18176C5.9123 6.42025 6.94707 6.5458 8.00039 6.54578C9.05371 6.54575 10.0885 6.42016 11.0006 6.18163C11.9128 5.94309 12.6702 5.60002 13.1967 5.1869Z\" stroke=\"currentColor\"></path><path d=\"M2 3.80371V11.7848\" stroke=\"currentColor\"></path><path d=\"M14 3.80371V11.7848\" stroke=\"currentColor\"></path><path d=\"M2 7.81396C2 8.60524 2.63214 9.36411 3.75736 9.92363C4.88258 10.4832 6.4087 10.7975 8 10.7975C9.5913 10.7975 11.1174 10.4832 12.2426 9.92363C13.3679 9.36411 14 8.60524 14 7.81396\" stroke=\"currentColor\"></path><path d=\"M2 11.7847C2 12.6081 2.63214 13.3977 3.75736 13.98C4.88258 14.5622 6.4087 14.8893 8 14.8893C9.5913 14.8893 11.1174 14.5622 12.2426 13.98C13.3679 13.3977 14 12.6081 14 11.7847\" stroke=\"currentColor\"></path></svg>" },
      // 音视频
      "play-outline": { size: 16, tpl: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke-width=\"${e}\"><path d=\"M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5Z\" stroke=\"currentColor\"></path><path d=\"M10.3329 7.91346C10.3996 7.95195 10.3996 8.04818 10.3329 8.08667L6.78304 10.1362C6.71638 10.1747 6.63304 10.1266 6.63304 10.0496L6.63304 5.95055C6.63304 5.87357 6.71638 5.82546 6.78304 5.86395L10.3329 7.91346Z\" stroke=\"currentColor\"></path></svg>" },
      // XMind 思维导图
      "branch-outline": { size: 16, tpl: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke-width=\"${e}\"><path d=\"M1.01503 8.0001L5.6964 8.0001C6.41913 8.0001 6.78049 8.0001 7.12115 7.91951C7.4232 7.84804 7.71233 7.73014 7.97821 7.57C8.27809 7.38939 8.5364 7.13669 9.05303 6.63129L11.3281 4.40564\" stroke=\"currentColor\"></path><path d=\"M1.01221 7.9999L5.6964 7.9999C6.41913 7.9999 6.78049 7.9999 7.12115 8.08049C7.4232 8.15196 7.71233 8.26986 7.97821 8.43C8.27809 8.61061 8.5364 8.86331 9.05303 9.36871L11.3281 11.5944\" stroke=\"currentColor\"></path><circle cx=\"12.4502\" cy=\"3.3079\" r=\"1.56962\" stroke=\"currentColor\"></circle><circle cx=\"12.4502\" cy=\"12.6921\" r=\"1.56962\" stroke=\"currentColor\"></circle></svg>" },
      // 会话记录
      "new-chat-outline": { size: 16, tpl: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke-width=\"${e}\"><path d=\"M2.37091 11.2501C1.58745 9.89288 1.32067 8.29835 1.61969 6.76006C1.91872 5.22177 2.76342 3.8433 3.99826 2.87846C5.2331 1.91362 6.77494 1.42737 8.33988 1.50925C9.90482 1.59113 11.3875 2.23562 12.5149 3.32406C13.6425 4.41269 14.3387 5.87206 14.4754 7.4334C14.612 8.99474 14.18 10.5529 13.2587 11.8209C12.3375 13.0888 10.9891 13.9813 9.46194 14.3337C8.18691 14.628 6.85895 14.5294 5.64989 14.0605C5.1712 13.8748 4.76962 13.4932 4.26534 13.3967C3.67413 13.2835 2.95257 13.5598 2.03794 14.3337\" stroke=\"currentColor\"></path><path d=\"M8 5V11\" stroke=\"currentColor\"></path><path d=\"M5 8H11\" stroke=\"currentColor\"></path></svg>" },
      // 代码/HTML
      "code-outline": { size: 16, tpl: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke-width=\"${e}\"><path d=\"M6.27612 1.5L4.52612 14.5\" stroke=\"currentColor\"></path><path d=\"M11.4739 1.5L9.72388 14.5\" stroke=\"currentColor\"></path><path d=\"M2.39868 5.5H14.0681\" stroke=\"currentColor\"></path><path d=\"M1.93188 10.5H13.6013\" stroke=\"currentColor\"></path></svg>" },
      // 纯文本
      "flat-list-outline": { size: 16, tpl: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"${e}\"><path d=\"M6 3.5h7.5M6 8h7.5M6 12.5h7.5\"></path><path d=\"M2.6 3.5h.01M2.6 8h.01M2.6 12.5h.01\"></path></svg>" },
      // 账号
      "user-outline": { size: 16, tpl: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke-width=\"${e}\"><path d=\"M8 8.25C9.51878 8.25 10.75 7.01878 10.75 5.5C10.75 3.98122 9.51878 2.75 8 2.75C6.48122 2.75 5.25 3.98122 5.25 5.5C5.25 7.01878 6.48122 8.25 8 8.25Z\" stroke=\"currentColor\"></path><path d=\"M2.5 14.5C2.5 11.5 5.25 10.25 8 10.25C10.75 10.25 13.5 11.5 13.5 14.5\" stroke=\"currentColor\"></path></svg>" },
      // 加载中
      "loading-outline": { size: 16, tpl: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke-width=\"${e}\"><path d=\"M12.596 12.596C11.687 13.5049 10.5288 14.1239 9.26798 14.3747C8.00716 14.6255 6.70028 14.4968 5.51261 14.0048C4.32494 13.5129 3.30981 12.6798 2.59557 11.611C1.88134 10.5421 1.50008 9.2855 1.5 7.99998C1.50008 6.71446 1.88134 5.45783 2.59557 4.38898C3.30981 3.32013 4.32494 2.48707 5.51261 1.99513C6.70028 1.50319 8.00716 1.37447 9.26798 1.62524C10.5288 1.87602 11.687 2.49502 12.596 3.40398\" stroke=\"currentColor\"></path></svg>" },
      // 编辑
      "edit-outline": { size: 16, tpl: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke-width=\"${e}\"><path d=\"M8.85596 2.69971H4.19971C3.37141 2.69971 2.69992 3.37146 2.69971 4.19971V11.8003C2.69992 12.6285 3.37141 13.3003 4.19971 13.3003H11.8003C12.6283 13.2999 13.3001 12.6283 13.3003 11.8003V7.89893H14.3003V11.8003C14.3001 13.1806 13.1806 14.2999 11.8003 14.3003H4.19971C2.81913 14.3003 1.69992 13.1808 1.69971 11.8003V4.19971C1.69992 2.81918 2.81913 1.69971 4.19971 1.69971H8.85596V2.69971Z\" fill=\"currentColor\"></path><path d=\"M7.7849 8.23878L13.888 2.13574\" stroke=\"currentColor\"></path></svg>" },
      // 提交
      "send-outline": { size: 14, tpl: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke-width=\"${e}\"><path d=\"M6.97211 1.94476C7.55785 1.35914 8.50767 1.35919 9.09343 1.94476L13.921 6.77228L13.2138 7.47939L8.38632 2.65187C8.19108 2.45682 7.87443 2.45677 7.67922 2.65187L2.74397 7.58711L2.03687 6.88L6.97211 1.94476Z\" fill=\"currentColor\"></path><path d=\"M7.97571 14.5732L8.02421 2.34139\" stroke=\"currentColor\"></path></svg>" },
      // 授权
      "shield-outline": { size: 16, tpl: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke-width=\"${e}\"><path d=\"M6.80132 2.14853C7.70663 1.80917 8.70422 1.80919 9.60952 2.14859L14.1296 3.84317V7.11961C14.1296 11.6089 10.7615 13.5975 8.20543 14.5779C5.64931 13.5975 2.28052 11.6089 2.28052 7.11961V3.84317L6.80132 2.14853Z\" stroke=\"currentColor\" stroke-linejoin=\"round\"></path></svg>" },
      // 设置
      "settings-outline": { size: 16, tpl: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke-width=\"${e}\"><path d=\"M8 9.75012C8.9665 9.75012 9.75 8.96662 9.75 8.00012C9.75 7.03362 8.9665 6.25012 8 6.25012C7.0335 6.25012 6.25 7.03362 6.25 8.00012C6.25 8.96662 7.0335 9.75012 8 9.75012Z\" stroke=\"currentColor\"></path><path d=\"M13.0107 7.79377C12.9505 7.89401 12.9205 7.94413 12.9205 7.99951C12.9205 8.0549 12.9505 8.10502 13.0106 8.20528L13.9849 9.83006C14.045 9.93029 14.0751 9.9804 14.0751 10.0358C14.0751 10.0911 14.045 10.1413 13.9849 10.2415L13.0037 11.8777C12.9468 11.9726 12.9184 12.0201 12.8725 12.0461C12.8267 12.072 12.7713 12.072 12.6607 12.072H10.6704C10.5598 12.072 10.5045 12.072 10.4586 12.098C10.4128 12.1239 10.3843 12.1714 10.3274 12.2662L9.33825 13.9142C9.28133 14.009 9.25287 14.0564 9.20703 14.0823C9.16118 14.1083 9.10588 14.1083 8.99529 14.1083H7.00486C6.89426 14.1083 6.83896 14.1083 6.79312 14.0823C6.74727 14.0564 6.71881 14.009 6.6619 13.9142L5.67273 12.2662C5.61581 12.1714 5.58735 12.1239 5.54151 12.098C5.49566 12.072 5.44036 12.072 5.32977 12.072H3.33945C3.2288 12.072 3.17347 12.072 3.12761 12.0461C3.08176 12.0201 3.0533 11.9726 2.9964 11.8777L2.0152 10.2415C1.9551 10.1413 1.92505 10.0911 1.92505 10.0358C1.92505 9.9804 1.9551 9.93029 2.0152 9.83006L2.98951 8.20528C3.04963 8.10502 3.07969 8.0549 3.07969 7.99951C3.07968 7.94413 3.04961 7.89401 2.98946 7.79377L2.01529 6.17011C1.95514 6.06987 1.92507 6.01975 1.92507 5.96437C1.92506 5.90899 1.95512 5.85886 2.01524 5.7586L2.9964 4.1224C3.0533 4.0275 3.08176 3.98005 3.12761 3.95408C3.17347 3.92811 3.2288 3.92811 3.33945 3.92811H5.32977C5.44036 3.92811 5.49566 3.92811 5.54151 3.90216C5.58735 3.87621 5.61581 3.82879 5.67273 3.73397L6.6619 2.08599C6.71881 1.99116 6.74727 1.94375 6.79312 1.9178C6.83896 1.89185 6.89426 1.89185 7.00486 1.89185H8.99529C9.10588 1.89185 9.16118 1.89185 9.20703 1.9178C9.25287 1.94375 9.28133 1.99116 9.33825 2.08599L10.3274 3.73397C10.3843 3.82879 10.4128 3.87621 10.4586 3.90216C10.5045 3.92811 10.5598 3.92811 10.6704 3.92811H12.6607C12.7713 3.92811 12.8267 3.92811 12.8725 3.95408C12.9184 3.98005 12.9468 4.0275 13.0037 4.1224L13.9849 5.7586C14.045 5.85886 14.0751 5.90899 14.0751 5.96437C14.0751 6.01975 14.045 6.06987 13.9849 6.17011L13.0107 7.79377Z\" stroke=\"currentColor\" stroke-miterlimit=\"10\"></path></svg>" },
      // 解绑/删除
      "trash-outline": { size: 16, tpl: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke-width=\"${e}\"><path d=\"M1.28149 3.88831H14.7187\" stroke=\"currentColor\"></path><path d=\"M5.41602 3.88833V2.47962C5.41602 2.29282 5.52492 2.11366 5.71876 1.98157C5.9126 1.84948 6.17551 1.77527 6.44964 1.77527H9.55053C9.82466 1.77527 10.0876 1.84948 10.2814 1.98157C10.4753 2.11366 10.5842 2.29282 10.5842 2.47962V3.88833\" stroke=\"currentColor\"></path><path d=\"M2.57349 3.88831L3.19366 13.2943C3.21937 13.5502 3.33952 13.7872 3.53065 13.9593C3.72178 14.1313 3.97016 14.2259 4.22729 14.2246H11.7728C12.0299 14.2259 12.2783 14.1313 12.4694 13.9593C12.6605 13.7872 12.7807 13.5502 12.8064 13.2943L13.4266 3.88831\" stroke=\"currentColor\"></path><path d=\"M6.44946 6.98926V11.1238\" stroke=\"currentColor\"></path><path d=\"M9.55054 6.98926V11.1238\" stroke=\"currentColor\"></path></svg>" },
      // 附件（已改用加号，保留备用）
      "paperclip-outline": { size: 16, tpl: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke-width=\"${e}\"><path d=\"M12.75 4.5V9.5C12.75 10.7598 12.2496 11.968 11.3588 12.8588C10.468 13.7496 9.25978 14.25 8 14.25C6.74022 14.25 5.53204 13.7496 4.64124 12.8588C3.75045 11.968 3.25 10.7598 3.25 9.5V5C3.25 4.13805 3.59241 3.3114 4.2019 2.7019C4.8114 2.09241 5.63805 1.75 6.5 1.75C7.36195 1.75 8.1886 2.09241 8.7981 2.7019C9.40759 3.3114 9.75 4.13805 9.75 5V9.5C9.75 9.96413 9.56563 10.4092 9.23744 10.7374C8.90925 11.0656 8.46413 11.25 8 11.25C7.53587 11.25 7.09075 11.0656 6.76256 10.7374C6.43437 10.4092 6.25 9.96413 6.25 9.5V5.5\" stroke=\"currentColor\"></path></svg>" },
    }
    
    /** 生成一个图标：返回 { size, html }，html 里已填好线宽 */
    function iconSvg(name, opts) {
      var v = ICON_SYMBOLS[name]
      if (!v) return null
      var o = opts || {}
      var stroke = o.stroke == null ? 1 : o.stroke
      return { size: o.size || v.size, html: v.tpl.replace(/\$\{e\}/g, stroke) }
    }
    
    function hasIcon(name) { return Object.prototype.hasOwnProperty.call(ICON_SYMBOLS, name) }
    
    
    
    


    /**
     * 插件主逻辑（被 build.mjs 嵌进 DSH 的闭包工厂里）
     *
     * 可用变量：
     *   require            DSH 模块加载器
     *   __VIEWER_CSS__     预览引擎的样式（构建时注入的 JSON 字符串）
     *   window.__DSH_IMA_VIEWER__  预览引擎（由 /api/local-ima/viewer.js 按需加载后才存在）
     *
     * ⚠️ sidebar.panellist 注册的组件只能是「图标」：
     *    侧边栏自己渲染 <button aria-label={label}><span class=glyph>{组件}</span><span class=title>{label}</span></button>
     *    组件里再写文字会重复出现。
     */
    
    var react = require('react')
    var React = react
    var h = react.createElement
    
    var PANEL_ID = 'local-ima'
    var API = '/api/local-ima'
    
    // ── 样式 ─────────────────────────────────────────────────
    // 色彩全部走 DSH 真实存在的主题变量（已从 app.asar 的 CSS 里逐一核对，
    // 共 98 个 --dsw-* 变量）。原先写的一批 --dsw-alias-brand-primary /
    // status-danger / bg-secondary 在 DSH 里根本不存在，等于全靠 fallback 硬编码，
    // 深色主题下就露馅。
    var CSS = [
      // ── 设计令牌：一屏内统一的圆角/间距/字号/缓动 ──
      ':root,.dsh-ima-root{--ima-r-xs:4px;--ima-r-sm:6px;--ima-r-md:8px;--ima-r-lg:12px;--ima-sp-1:4px;--ima-sp-2:8px;--ima-sp-3:12px;--ima-sp-4:16px;--ima-ease-out:cubic-bezier(.2,0,0,1);--ima-ease-in-out:cubic-bezier(.4,0,.2,1);--ima-dur-fast:120ms;--ima-dur-base:180ms;--ima-dur-slow:240ms}',
      '.dsh-ima-root{display:flex;flex-direction:column;height:100%;font-size:var(--dsw-font-xs-13,13px);line-height:1.65;color:var(--dsw-alias-label-primary,#1a1a1a);background:var(--dsw-alias-bg-layer-1,#fff);font-family:var(--dsw-font-family,inherit)}',
      '.dsh-ima-head{display:flex;align-items:center;gap:8px;padding:12px 16px;border-bottom:1px solid var(--dsw-alias-border-l1,rgba(0,0,0,.08));flex-shrink:0}',
      '.dsh-ima-title{font-size:15px;font-weight:600}',
      '.dsh-ima-spacer{flex:1;min-width:0}',
      '.dsh-ima-badge{font-size:.88em;color:var(--dsw-alias-label-secondary,#666)}',
      '.dsh-ima-stamp{font-size:.85em;color:var(--dsw-alias-label-tertiary,#999);white-space:nowrap;font-variant-numeric:tabular-nums}',
    
      // 按钮：主按钮用 DSH 真正的品牌色变量
      '.dsh-ima-btn{display:inline-flex;align-items:center;gap:5px;font-size:.92em;padding:5px 11px;border-radius:var(--ima-r-sm);border:1px solid var(--dsw-alias-border-l2,rgba(0,0,0,.12));background:transparent;color:var(--dsw-alias-label-primary,#1a1a1a);cursor:pointer;font-family:inherit;line-height:1.45;white-space:nowrap;text-decoration:none}',
      '.dsh-ima-btn:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.05))}',
      '.dsh-ima-btn-p{background:var(--dsw-alias-button-primary-fill,#3b6cf6);border-color:transparent;color:var(--dsw-alias-label-primary-foreground,#fff);box-shadow:var(--dsw-elevation-soft,none)}',
      '.dsh-ima-btn-p:hover{background:var(--dsw-alias-button-primary-hover,#3560dd);border-color:transparent;color:var(--dsw-alias-label-primary-foreground,#fff)}',
      '.dsh-ima-btn-d{color:var(--dsw-alias-label-error,#d93838)}',
      '.dsh-ima-btn-d:hover{background:var(--dsw-alias-interactive-bg-hover-danger,rgba(217,56,56,.08));color:var(--dsw-alias-label-error,#d93838)}',
      '.dsh-ima-btn:disabled{opacity:.45;cursor:default;filter:none}',
      '.dsh-ima-ibtn{display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;padding:0;border:none;border-radius:var(--ima-r-sm);background:transparent;color:var(--dsw-alias-label-secondary,#666);cursor:pointer;flex-shrink:0}',
      '.dsh-ima-ibtn:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.06))}',
      '.dsh-ima-ibtn:disabled{opacity:.45;cursor:default}',
    
      '.dsh-ima-body{flex:1;display:flex;min-height:0}',
      '.dsh-ima-kbs{width:230px;border-right:1px solid var(--dsw-alias-border-l1,rgba(0,0,0,.08));overflow:auto;padding:10px;flex-shrink:0}',
      '.dsh-ima-kb{display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:var(--ima-r-sm);cursor:pointer;margin-bottom:2px}',
      '.dsh-ima-kb:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.05))}',
      '.dsh-ima-kb-on{background:var(--dsw-alias-interactive-bg-active,rgba(0,0,0,.08))}',
      '.dsh-ima-kb-name{flex:1;font-size:1em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '.dsh-ima-tag{font-size:.8em;padding:2px 6px;border-radius:var(--ima-r-xs);flex-shrink:0}',
      '.dsh-ima-main{flex:1;overflow:auto;padding:14px 18px;min-width:0;display:flex;flex-direction:column}',
      '.dsh-ima-center{flex:1;display:flex;align-items:center;justify-content:center;padding:24px;overflow:auto}',
      '.dsh-ima-dlg{width:460px;max-width:100%;box-sizing:border-box;background:var(--dsw-alias-bg-layer-2,#fff);border:1px solid var(--dsw-alias-border-l2,rgba(0,0,0,.1));border-radius:var(--dsw-radius-lg,12px);padding:24px;box-shadow:var(--dsw-elevation-prominent,0 8px 32px rgba(0,0,0,.10));font-size:var(--dsw-font-xs-13,13px)}',
      '.dsh-ima-crumb{font-size:1em;color:var(--dsw-alias-label-secondary,#666);margin-bottom:12px;display:flex;align-items:center;gap:8px;min-width:0;flex-shrink:0}',
      '.dsh-ima-crumb a{color:inherit;cursor:pointer;text-decoration:none;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '.dsh-ima-crumb a:hover{text-decoration:underline}',
      '.dsh-ima-item{display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:var(--ima-r-sm);cursor:pointer;flex-shrink:0}',
      '.dsh-ima-kbsec{margin-bottom:4px}',
      '.dsh-ima-kbsec-h{display:flex;align-items:center;gap:5px;padding:6px 6px 4px;font-size:.92em;color:var(--dsw-alias-label-secondary,#666);cursor:pointer;user-select:none;border-radius:var(--ima-r-sm)}',
      '.dsh-ima-kbsec-h:hover{color:var(--dsw-alias-label-primary,#1a1a1a)}',
      '.dsh-ima-kbsec-t{font-weight:500}',
      '.dsh-ima-chev{display:inline-flex;color:var(--dsw-alias-label-tertiary,#999);transition:transform var(--ima-dur-fast) var(--ima-ease-out)}',
      '.dsh-ima-chev-off{transform:rotate(-90deg)}',
      '.dsh-ima-kbsec-add{width:22px;height:22px;padding:0;border:none;background:transparent;color:var(--dsw-alias-label-tertiary,#999);font-size:1.15em;line-height:1;border-radius:var(--ima-r-xs);cursor:pointer;font-family:inherit}',
      '.dsh-ima-kbsec-add:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.06));color:var(--dsw-alias-label-primary,#1a1a1a)}',
      '.dsh-ima-item:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.05))}',
      '.dsh-ima-item-t{flex:1;font-size:1em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}',
      '.dsh-ima-item-y{font-size:.85em;color:var(--dsw-alias-label-tertiary,#999);flex-shrink:0}',
      // 行内操作：图标+文字，常驻显示
      '.dsh-ima-act{display:flex;gap:6px;flex-shrink:0;margin-left:6px;opacity:.55;transition:opacity var(--ima-dur-fast) var(--ima-ease-out)}',
      '.dsh-ima-item:hover .dsh-ima-act,.dsh-ima-item:focus-within .dsh-ima-act{opacity:1}',
      '.dsh-ima-actbtn{display:inline-flex;align-items:center;gap:5px;font-size:.86em;padding:4px 10px;border-radius:var(--ima-r-sm);border:1px solid var(--dsw-alias-border-l2,rgba(0,0,0,.14));background:transparent;color:var(--dsw-alias-label-secondary,#666);cursor:pointer;font-family:inherit;line-height:1.45;white-space:nowrap}',
      '.dsh-ima-actbtn:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.05));color:var(--dsw-alias-label-primary,#1a1a1a)}',
      '.dsh-ima-actbtn-p{color:var(--dsw-alias-brand-primary,#3b6cf6);border-color:var(--dsw-alias-brand-primary,#3b6cf6);font-weight:500}',
      '.dsh-ima-actbtn-p:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.05));color:var(--dsw-alias-brand-primary,#3b6cf6)}',
      '.dsh-ima-empty{padding:48px 20px;text-align:center;color:var(--dsw-alias-label-tertiary,#999);font-size:1em}',
      '.dsh-ima-pre{white-space:pre-wrap;word-break:break-word;font-size:1em;line-height:1.75;background:var(--dsw-alias-bg-layer-2,#f5f5f5);border-radius:var(--ima-r-md);padding:16px;margin-top:12px;overflow:auto;font-family:var(--dsw-font-family,inherit)}',
      '.dsh-ima-vbox{margin-top:12px;border-radius:var(--ima-r-md);overflow:hidden;background:var(--dsw-alias-bg-layer-2,#f5f5f5)}',
      '.dsh-ima-vbox>div{height:100%}',
      '.dsh-ima-md h1{font-size:1.45em;font-weight:500;margin:1em 0 .5em}',
      '.dsh-ima-md h2{font-size:1.25em;font-weight:500;margin:1em 0 .5em}',
      '.dsh-ima-md h3{font-size:1.1em;font-weight:500;margin:.9em 0 .5em}',
      '.dsh-ima-md h4,.dsh-ima-md h5,.dsh-ima-md h6{font-size:1em;font-weight:500;margin:.8em 0 .4em}',
      '.dsh-ima-md p{margin:.55em 0}',
      '.dsh-ima-md code{font-size:.92em;background:var(--dsw-alias-bg-layer-3,rgba(0,0,0,.06));padding:1px 5px;border-radius:4px;font-family:ui-monospace,Menlo,Consolas,monospace}',
      '.dsh-ima-md pre{background:var(--dsw-alias-bg-layer-3,rgba(0,0,0,.06));border-radius:6px;padding:10px 12px;overflow:auto;margin:.6em 0}',
      '.dsh-ima-md pre code{background:none;padding:0}',
      '.dsh-ima-md strong{font-weight:500}',
      '.dsh-ima-md em{font-style:italic}',
      '.dsh-ima-md ul,.dsh-ima-md ol{padding-left:1.5em;margin:.5em 0}',
      '.dsh-ima-md li{margin:.22em 0}',
      '.dsh-ima-md a{color:var(--dsw-alias-brand-primary,#3b6cf6);text-decoration:none;word-break:break-all}',
      '.dsh-ima-md a:hover{text-decoration:underline}',
      '.dsh-ima-md hr{border:none;border-top:1px solid var(--dsw-alias-border-l2,rgba(0,0,0,.12));margin:1em 0}',
      '.dsh-ima-md blockquote{margin:.6em 0;padding:.1em 0 .1em .9em;border-left:2px solid var(--dsw-alias-border-l2,rgba(0,0,0,.16));color:var(--dsw-alias-label-secondary,#666)}',
      // 会议听记的发言人行（ima 听记类笔记展平后靠「发言人N 时间戳」还原）
      '.dsh-ima-spk{display:inline-block;margin:.9em 0 .15em;padding:1px 8px;border-radius:5px;background:var(--dsw-alias-bg-layer-3,rgba(0,0,0,.06));color:var(--dsw-alias-label-secondary,#666);font-size:.88em;line-height:1.6;font-variant-numeric:tabular-nums}',
      '.dsh-ima-md>:first-child{margin-top:0}',
      '.dsh-ima-md>:last-child{margin-bottom:0}',
      '.dsh-ima-rawhint{font-size:.85em;color:var(--dsw-alias-label-tertiary,#999);line-height:1.7;margin-top:10px;padding-top:10px;border-top:1px solid var(--dsw-alias-border-l2,rgba(0,0,0,.08))}',
      '.dsh-ima-dlg h3{margin:0 0 8px;font-size:1.12em;font-weight:500}',
      '.dsh-ima-f{margin-top:14px}',
      '.dsh-ima-f label{display:block;font-size:.92em;color:var(--dsw-alias-label-secondary,#666);margin-bottom:6px}',
      '.dsh-ima-f input{width:100%;box-sizing:border-box;font-size:.95em;padding:9px 11px;border-radius:6px;border:1px solid var(--dsw-alias-border-l2,rgba(0,0,0,.12));background:var(--dsw-alias-bg-layer-1,#fff);color:var(--dsw-alias-label-primary,#1a1a1a);font-family:inherit}',
      '.dsh-ima-acts{display:flex;gap:8px;justify-content:flex-end;align-items:center;margin-top:20px}',
      '.dsh-ima-link{background:none;border:none;padding:0;font-size:.88em;color:var(--dsw-alias-label-tertiary,#999);cursor:pointer;font-family:inherit;text-decoration:underline;text-underline-offset:2px}',
      '.dsh-ima-link:hover{color:var(--dsw-alias-label-secondary,#666)}',
      '.dsh-ima-step{display:flex;gap:10px;margin-top:16px;align-items:flex-start}',
      '.dsh-ima-stepno{flex-shrink:0;width:20px;height:20px;border-radius:50%;background:var(--dsw-alias-bg-layer-2,#f0f0f0);color:var(--dsw-alias-label-secondary,#666);font-size:.85em;display:inline-flex;align-items:center;justify-content:center;margin-top:2px}',
      '.dsh-ima-tip2{font-size:.9em;color:var(--dsw-alias-state-success-primary,#1a9e6a);background:var(--dsw-alias-bg-layer-2,#f5f5f5);border-radius:6px;padding:8px 12px;margin-top:14px;line-height:1.6}',
      '.dsh-ima-big{width:100%;box-sizing:border-box;padding:12px;font-size:1.05em;margin-top:18px;border-radius:8px}',
      '.dsh-ima-waitbar{display:flex;align-items:center;gap:8px;font-size:.92em;color:var(--dsw-alias-label-secondary,#666);margin-top:14px}',
      '.dsh-ima-spin{display:inline-block;width:13px;height:13px;border:2px solid var(--dsw-alias-brand-primary,#3b6cf6);border-top-color:transparent;border-radius:50%;animation:dsh-ima-rot .75s linear infinite}',
      '@keyframes dsh-ima-rot{to{transform:rotate(360deg)}}',
      '.dsh-ima-filled{font-size:.9em;color:var(--dsw-alias-label-secondary,#666);background:var(--dsw-alias-bg-layer-2,#f5f5f5);border-radius:6px;padding:10px 12px;margin-top:14px;line-height:1.9;font-family:ui-monospace,Menlo,Consolas,monospace}',
      '.dsh-ima-note{font-size:.92em;color:var(--dsw-alias-label-secondary,#666);line-height:1.7}',
      '.dsh-ima-toast{position:fixed;bottom:28px;left:50%;transform:translateX(-50%);background:rgba(0,0,0,.82);color:#fff;font-size:.92em;padding:9px 18px;border-radius:8px;z-index:3000;pointer-events:none}',
    
      // ── 授权状态：右上角一个小图标 + 点击浮窗 ──────────────
      // 状态正常时不该占视线：常驻的只有一个 7px 圆点 + 盾牌图标，
      // 具体信息放进浮窗，想看才看。圆点变黄 = 超过 7 天没验证，提示页主该确认了。
      '.dsh-ima-authwrap{position:relative;flex-shrink:0}',
      '.dsh-ima-authbtn{display:inline-flex;align-items:center;gap:5px;height:28px;padding:0 8px;border:none;border-radius:6px;background:transparent;color:var(--dsw-alias-label-secondary,#666);cursor:pointer;flex-shrink:0}',
      '.dsh-ima-authbtn:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.05))}',
      '.dsh-ima-authbtn-on{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.05))}',
      '.dsh-ima-dot{width:7px;height:7px;border-radius:50%;flex-shrink:0;background:var(--dsw-alias-state-success-primary,#1a9e6a)}',
      '.dsh-ima-dot-warn{background:var(--dsw-alias-state-warn-primary,#d9a300)}',
      '.dsh-ima-dot-bad{background:var(--dsw-alias-label-error,#d93838)}',
      '.dsh-ima-authpop{position:absolute;top:34px;right:0;width:260px;box-sizing:border-box;padding:14px;border-radius:10px;background:var(--dsw-alias-bg-layer-1,#fff);border:1px solid var(--dsw-alias-border-l2,rgba(0,0,0,.1));box-shadow:0 8px 28px rgba(0,0,0,.12);z-index:60;font-size:.92em;line-height:1.6}',
      '.dsh-ima-authpop-row{display:flex;align-items:center;gap:7px;margin-bottom:6px}',
      '.dsh-ima-authpop-note{font-size:.92em;color:var(--dsw-alias-label-secondary,#666);line-height:1.7}',
      '.dsh-ima-authpop-warn{font-size:.92em;color:var(--dsw-alias-state-warn-primary,#b07d00);background:var(--dsw-alias-bg-layer-2,rgba(0,0,0,.03));border-radius:6px;padding:6px 9px;margin-top:8px;line-height:1.6}',
      '.dsh-ima-auth-link{background:none;border:none;padding:0;font:inherit;color:var(--dsw-alias-brand-primary,#3b6cf6);cursor:pointer;text-decoration:underline;text-underline-offset:2px;flex-shrink:0}',
      '.dsh-ima-auth-link:disabled{color:var(--dsw-alias-label-tertiary,#999);cursor:default;text-decoration:none}',
    
      // ── 搜索框（Ctrl+K 聚焦） ──────────────────────────────
      '.dsh-ima-search{display:flex;align-items:center;gap:7px;padding:0 10px;height:30px;border-radius:7px;border:1px solid var(--dsw-alias-border-l2,rgba(0,0,0,.12));background:var(--dsw-alias-bg-layer-1,#fff);margin-bottom:10px;flex-shrink:0}',
      '.dsh-ima-search:focus-within{border-color:var(--dsw-alias-brand-primary,#3b6cf6)}',
      '.dsh-ima-search input{flex:1;min-width:0;border:none;outline:none;background:transparent;font:inherit;font-size:.94em;color:var(--dsw-alias-label-primary,#1a1a1a);padding:0}',
      '.dsh-ima-search input::placeholder{color:var(--dsw-alias-label-tertiary,#999)}',
      '.dsh-ima-kbd{font-size:.78em;color:var(--dsw-alias-label-tertiary,#999);border:1px solid var(--dsw-alias-border-l2,rgba(0,0,0,.12));border-radius:4px;padding:1px 5px;flex-shrink:0;font-family:ui-monospace,Menlo,Consolas,monospace}',
    
      // ── 命中高亮 ──
      // 不用警告色（黄色）做高亮 —— 语义错位，用户会以为命中处是"警告"。
      // 改用品牌色的低饱和混合，既醒目又不吓人。
      '.dsh-ima-hit{background:color-mix(in srgb,var(--dsw-alias-brand-primary,#3b6cf6) 22%,transparent);color:inherit;border-radius:3px;padding:0 1px;scroll-margin:120px;box-shadow:0 0 0 1px color-mix(in srgb,var(--dsw-alias-brand-primary,#3b6cf6) 30%,transparent)}',
    
      // ── 空状态：有说明、有一个明确的下一步 ─────────────────
      '.dsh-ima-emptybox{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:40px 20px;text-align:center}',
      '.dsh-ima-empty-t{font-size:1em;color:var(--dsw-alias-label-secondary,#666)}',
      '.dsh-ima-empty-d{font-size:.9em;color:var(--dsw-alias-label-tertiary,#999);line-height:1.7;max-width:320px}',
      '.dsh-ima-empty-ico{color:var(--dsw-alias-label-tertiary,#bbb);margin-bottom:4px}',
    
      // ── 排序 ─────────────────────────────────────────────
      '.dsh-ima-sort{display:flex;align-items:center;gap:4px;flex-shrink:0}',
      '.dsh-ima-sortbtn{font-size:.86em;padding:3px 8px;border-radius:5px;border:none;background:transparent;color:var(--dsw-alias-label-tertiary,#999);cursor:pointer;font-family:inherit;white-space:nowrap}',
      '.dsh-ima-sortbtn:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.05));color:var(--dsw-alias-label-secondary,#666)}',
      '.dsh-ima-sortbtn-on{color:var(--dsw-alias-label-primary,#1a1a1a);font-weight:500}',
      '.dsh-ima-sortbtn-on:hover{color:var(--dsw-alias-label-primary,#1a1a1a)}',
    
      // ── 上传 / 写入 ───────────────────────────────────────
      '.dsh-ima-up{position:relative;flex-shrink:0}',
      // 拖拽遮罩：常驻 DOM，用 opacity 过渡（条件挂载会"啪"一下闪出来）
      '.dsh-ima-drop{position:absolute;inset:0;border:2px dashed var(--dsw-alias-brand-primary,#3b6cf6);border-radius:var(--ima-r-md);background:color-mix(in srgb,var(--dsw-alias-bg-layer-1,#fff) 92%,transparent);display:flex;align-items:center;justify-content:center;font-size:.95em;color:var(--dsw-alias-brand-primary,#3b6cf6);z-index:20;pointer-events:none;opacity:0;visibility:hidden;transition:opacity var(--ima-dur-base) var(--ima-ease-out),visibility 0s linear var(--ima-dur-base)}',
      '.dsh-ima-drop-on{opacity:1;visibility:visible;transition-delay:0s}',
      '.dsh-ima-uplist{margin-top:10px;display:flex;flex-direction:column;gap:6px;flex-shrink:0}',
      '.dsh-ima-uprow{display:flex;align-items:center;gap:8px;font-size:.9em;padding:7px 10px;border-radius:var(--ima-r-sm);background:var(--dsw-alias-bg-layer-2,rgba(0,0,0,.03));position:relative;overflow:hidden;transition:background-color var(--ima-dur-base) var(--ima-ease-out),color var(--ima-dur-base) var(--ima-ease-out)}',
      '.dsh-ima-uprow-ok{color:var(--dsw-alias-state-success-primary,#1a9e6a)}',
      '.dsh-ima-uprow-bad{color:var(--dsw-alias-label-error,#d93838)}',
      // 进行中：左侧 4px 状态竖条 + 底部 2px 不确定进度条，多个文件同时传也分得清
      '.dsh-ima-uprow-busy::before{content:"";position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--dsw-alias-brand-primary,#3b6cf6);animation:dsh-ima-pulse 1.4s ease-in-out infinite}',
      '.dsh-ima-uprow-busy::after{content:"";position:absolute;left:0;right:0;bottom:0;height:2px;background:linear-gradient(90deg,transparent,var(--dsw-alias-brand-primary,#3b6cf6),transparent);animation:dsh-ima-indet2 1.2s linear infinite}',
      '@keyframes dsh-ima-indet2{0%{transform:translateX(-100%)}100%{transform:translateX(100%)}}',
      '.dsh-ima-uprow-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-primary,#1a1a1a)}',
      '.dsh-ima-btn:hover .dsh-ima-ico,.dsh-ima-actbtn:hover .dsh-ima-ico{opacity:.85}',
    
      // 整段粘贴框：等宽字体，让用户能看清粘进来的是什么
      '.dsh-ima-paste{width:100%;box-sizing:border-box;margin-top:8px;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:.86em;line-height:1.5;padding:9px 11px;border-radius:var(--ima-r-sm);border:1px solid var(--dsw-alias-border-l2,rgba(0,0,0,.14));background:var(--dsw-alias-bg-layer-1,#fff);color:var(--dsw-alias-label-primary,#1a1a1a);resize:vertical;min-height:64px}',
      '.dsh-ima-paste:focus{outline:none;border-color:var(--dsw-alias-brand-primary,#3b6cf6);box-shadow:0 0 0 2px color-mix(in srgb,var(--dsw-alias-brand-primary,#3b6cf6) 18%,transparent)}',
      '.dsh-ima-paste::placeholder{color:var(--dsw-alias-label-tertiary,#999);font-family:var(--dsw-font-family,inherit)}',
      // 凭证还没齐时，主按钮别做成"看起来能点"
      '.dsh-ima-btn-dim{background:color-mix(in srgb,var(--dsw-alias-brand-primary,#3b6cf6) 45%,transparent);border-color:transparent;color:#fff}',
    
      // ══ 动效基础 ══════════════════════════════════════════
      // 数据来自远程接口，300ms~3s 的等待必须有反馈，否则像"卡住"。
      // 时长规则：交互反馈 120ms / 状态过渡 180ms / 内容进出 220~260ms。
      '@keyframes dsh-ima-rot{to{transform:rotate(360deg)}}',
      '@keyframes dsh-ima-shimmer{from{background-position:100% 0}to{background-position:-100% 0}}',
      '@keyframes dsh-ima-in{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}',
      '@keyframes dsh-ima-fadein{from{opacity:0}to{opacity:1}}',
      '@keyframes dsh-ima-pop{from{opacity:0;transform:translateY(-4px) scale(.97)}to{opacity:1;transform:none}}',
      '@keyframes dsh-ima-pulse{0%,100%{opacity:1}50%{opacity:.4}}',
      '@keyframes dsh-ima-indet{0%{transform:translateX(-100%)}100%{transform:translateX(320%)}',
    
      // 所有可交互元素统一过渡，避免逐个补
      '.dsh-ima-btn,.dsh-ima-ibtn,.dsh-ima-actbtn,.dsh-ima-sortbtn,.dsh-ima-kb,.dsh-ima-item,.dsh-ima-kbsec-h,.dsh-ima-link,.dsh-ima-auth-link,.dsh-ima-authbtn{transition:background-color var(--ima-dur-fast) var(--ima-ease-out),color var(--ima-dur-fast) var(--ima-ease-out),border-color var(--ima-dur-fast) var(--ima-ease-out),opacity var(--ima-dur-fast) var(--ima-ease-out),transform 90ms var(--ima-ease-out)}',
      '.dsh-ima-btn:active,.dsh-ima-actbtn:active,.dsh-ima-ibtn:active{transform:scale(.97)}',
    
      // 焦点可见（键盘用户），不影响鼠标观感
      '.dsh-ima-root :focus-visible{outline:2px solid var(--dsw-focus-ring-color,var(--dsw-alias-brand-primary,#3b6cf6));outline-offset:2px;border-radius:var(--ima-r-sm)}',
    
      // 顶部不确定进度条：>800ms 的等待才出现，比转圈更能表达"在动"
      '.dsh-ima-prog{position:relative;height:2px;overflow:hidden;flex-shrink:0;background:transparent}',
      '.dsh-ima-prog::after{content:"";position:absolute;inset:0;width:32%;background:var(--dsw-alias-brand-primary,#3b6cf6);border-radius:2px;animation:dsh-ima-indet 1.2s var(--ima-ease-in-out) infinite}',
    
      // 骨架屏：与真实行同高（36px），避免布局跳动
      '.dsh-ima-skel{display:flex;align-items:center;gap:10px;padding:9px 12px;height:36px;box-sizing:border-box;flex-shrink:0}',
      '.dsh-ima-skel-ico{width:20px;height:20px;border-radius:var(--ima-r-xs);flex-shrink:0}',
      '.dsh-ima-skel-bar{height:9px;border-radius:5px;flex:1;max-width:220px}',
      '.dsh-ima-skel-ico,.dsh-ima-skel-bar{background:linear-gradient(90deg,var(--dsw-alias-bg-skeleton,var(--dsw-alias-bg-layer-3,rgba(0,0,0,.06))) 0%,var(--dsw-alias-bg-layer-2,rgba(0,0,0,.03)) 50%,var(--dsw-alias-bg-skeleton,var(--dsw-alias-bg-layer-3,rgba(0,0,0,.06))) 100%);background-size:200% 100%;animation:dsh-ima-shimmer 1.2s ease-in-out infinite}',
      // 文件预览的等待骨架：点下就在正文位置给反馈，不再让旧列表僵在眼前
      '.dsh-ima-pvskel{display:flex;flex-direction:column;gap:11px;padding:18px 10px 8px 2px;flex:1;min-height:0}',
      '.dsh-ima-pvhead{display:flex;align-items:center;gap:8px;color:var(--dsw-alias-label-tertiary,#999);font-size:.88em;margin-bottom:2px}',
      '.dsh-ima-pvbar{height:11px;border-radius:5px;background:var(--dsw-alias-bg-skeleton,var(--dsw-alias-bg-layer-3,rgba(0,0,0,.06)));flex:none}',
    
      // 旧数据淡出：切库/刷新时保留旧列表，不清空（避免闪白）
      '.dsh-ima-list{transition:opacity var(--ima-dur-base) var(--ima-ease-out)}',
      '.dsh-ima-list-stale{opacity:.45}',
    
      // 列表项进场：进新目录时逐项淡入，级联 8ms（超过 10 项不再排队，避免显得慢）
      '.dsh-ima-item{animation:dsh-ima-fadein .12s var(--ima-ease-out) both}',
      '.dsh-ima-item{animation-delay:calc(var(--i,0) * 8ms)}',
    
      // 预览层进出
      '.dsh-ima-pane-in{animation:dsh-ima-fadein .14s var(--ima-ease-out) both}',
      '.dsh-ima-authpop{animation:dsh-ima-pop .16s var(--ima-ease-out) both;transform-origin:top right}',
      '.dsh-ima-dlg{animation:dsh-ima-pop .2s var(--ima-ease-out) both}',
      '.dsh-ima-emptybox{animation:dsh-ima-in .22s var(--ima-ease-out) both}',
    
      // 验证中的状态点：呼吸
      '.dsh-ima-dot-pulse{animation:dsh-ima-pulse 1.6s ease-in-out infinite}',
    
      // 减少动态效果：全部降为瞬时，保留文字提示（否则"转圈没了以为卡死"）
      '@media (prefers-reduced-motion:reduce){.dsh-ima-root *,.dsh-ima-root *::before,.dsh-ima-root *::after{animation-duration:.01ms !important;animation-iteration-count:1 !important;transition-duration:.01ms !important;scroll-behavior:auto !important}.dsh-ima-spin,.dsh-ima-prog::after{display:none}.dsh-ima-waitbar::after{content:"（正在加载，请稍候）"}}',
    
      // ══ 错误样式：从"一行红字"改成有背景、有图标、有下一步 ══
      '.dsh-ima-alert{display:flex;gap:8px;align-items:flex-start;font-size:.92em;line-height:1.6;padding:9px 12px;border-radius:var(--ima-r-md);margin:8px 16px;border:1px solid var(--dsw-alias-label-error,rgba(217,56,56,.28));background:color-mix(in srgb,var(--dsw-alias-label-error,#d93838) 8%,transparent);color:var(--dsw-alias-label-primary,#1a1a1a);flex-shrink:0}',
      '.dsh-ima-alert>.dsh-ima-ico{color:var(--dsw-alias-label-error,#d93838);margin-top:2px}',
      '.dsh-ima-alert-body{flex:1;min-width:0}',
      '.dsh-ima-alert-warn{border-color:var(--dsw-alias-state-warn-primary,rgba(217,163,0,.32));background:color-mix(in srgb,var(--dsw-alias-state-warn-primary,#d9a300) 10%,transparent)}',
      '.dsh-ima-alert-warn>.dsh-ima-ico{color:var(--dsw-alias-state-warn-primary,#b07d00)}',
      '.dsh-ima-alert-actions{display:flex;gap:6px;margin-top:6px}',
    
      // ══ toast：加进出场，定位在面板内不再压主对话区 ══
      '.dsh-ima-toast{position:absolute;bottom:16px;left:50%;transform:translateX(-50%);background:var(--dsw-alias-toast-bg,rgba(0,0,0,.82));color:var(--dsw-alias-toast-label,#fff);font-size:.92em;padding:9px 18px;border-radius:var(--ima-r-md);z-index:30;pointer-events:none;max-width:80%;text-align:center;animation:dsh-ima-in .2s var(--ima-ease-out) both}',
    ].join('')
    
    var CSS_TAG_ID = 'local-ima/panel.css'
    function injectStyle(tagId, css, plugin, update) {
      if (typeof document === 'undefined' || !css) return
      var existed = document.querySelector('style[data-plugin-css=' + JSON.stringify(tagId) + ']')
      if (existed) {
        // 热重载 / 插件升级后同一个页面里的旧 CSS 也要跟着更新，否则新加的样式永远不生效
        if (update && existed.textContent !== css) existed.textContent = css
        return
      }
      var tag = document.createElement('style')
      tag.dataset.plugin = plugin
      tag.dataset.pluginCss = tagId
      tag.textContent = css
      document.head.appendChild(tag)
    }
    function injectCss() {
      injectStyle(CSS_TAG_ID, CSS, 'local-ima', true)
      // 预览引擎的样式不在这里注入：它现在是单独加载的（lib/viewer.js），
      // 首屏到这里时 window.__DSH_IMA_VIEWER_CSS__ 还是 undefined，注入了也是空。
      // 改成引擎加载完成时由 injectViewerCss() 补上。
    }
    
    /** 引擎加载完成后调用：把它的样式注入页面（只注入一次） */
    function injectViewerCss() {
      var css = window.__DSH_IMA_VIEWER_CSS__
      if (!css) return
      if (document.querySelector('style[data-plugin-css="local-ima/viewer.css"]')) return
      injectStyle('local-ima/viewer.css', css, 'local-ima')
    }
    
    // ── 图标（DSH 内置图标，与宿主视觉一致，零外部依赖） ──────
    // 数据来自 dsh-web-frontend bundle 的 ICON_SYMBOLS，见 lib/dsh-icons.js
    //   · 线宽：regular = 1，跟随 currentColor，自动适配主题色
    //   · 统一 17×17 viewBox，与 DSH 侧边栏图标同源
    // ICON 模块已在构建时内联到本文件顶部
    /** 把 ICON_SYMBOLS 的 svg 字符串包成 React 元素（dangerouslySetInnerHTML 走 svg 内容） */
    function DshIcon(props) {
      var name = props.name
      var size = props.size || 16
      var stroke = props.stroke == null ? 1 : props.stroke
      var got = DSH_ICONS.iconSvg(name, { stroke: stroke })
      // 找不到图标时不能返回 null（会渲染成一片空白，看起来像排版坏了），
      // 换成"未知图标"占位，保证任何位置都有东西显示。
      if (!got) {
        return h('span', {
          className: 'dsh-ima-ico dsh-ima-ico-miss' + (props.className ? ' ' + props.className : ''),
          style: { width: size, height: size, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, borderRadius: '3px', border: '1px dashed currentColor', opacity: 0.5 },
          title: '图标缺失：' + name,
        })
      }
      // got.html 是完整 <svg …>…</svg>，取出内层与属性
      return h('span', {
        className: 'dsh-ima-ico' + (props.className ? ' ' + props.className : ''),
        style: { width: size, height: size, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
        // 内容全部来自 DSH 官方图标，不含用户输入
        dangerouslySetInnerHTML: {
          __html: got.html
            .replace(/<svg([^>]*)>/, '<svg$1 width="' + size + '" height="' + size + '" style="display:block">'),
        },
      })
    }
    
    // 兼容旧调用点：保留同名函数，内部改用 DSH 图标
    function FolderGlyph(props) {
      return h(DshIcon, { name: 'folder-open', size: (props && props.size) || 18 })
    }
    function RefreshIcon(props) {
      return h(DshIcon, { name: 'refresh-outline', size: (props && props.size) || 15 })
    }
    function CopyGlyph(props) {
      return h(DshIcon, { name: 'copy-outline', size: (props && props.size) || 14 })
    }
    function QuoteGlyph(props) {
      return h(DshIcon, { name: 'share-outline', size: (props && props.size) || 14 })
    }
    function ExternalGlyph(props) {
      return h(DshIcon, { name: 'link-outline', size: (props && props.size) || 14 })
    }
    function ChevGlyph() {
      return h(DshIcon, { name: 'chevron-down-outline', size: 10 })
    }
    
    /**
     * 文件类型图标：**自己画一套格式图标**。
     *
     * 为什么不能直接用 DSH 的图标：查了 `dsh-client-ui-attachment`，
     * DSH 客户端对附件只画一个通用纸夹，根本没有"按文件格式区分图标"这套东西。
     * 硬拿界面动作图标去套格式，就会出现"txt 显示成播放键"这种荒唐结果。
     *
     * 所以这里自绘一套格式图标，规矩是三条：
     *   1. 形状认得出格式：文档=折角纸、表格=纸+格子、演示=纸+屏幕、音频=音符、视频=播放键
     *   2. 颜色只用来辅助区分（PDF红/Word蓝/Excel绿/PPT橙），主判断靠形状
     *   3. 任何未知类型都有默认文档图标，永远不留空
     *
     * 视觉上和 DSH 保持一致：17×17 viewBox、stroke=currentColor、线宽 1。
     */
    
    /** 文档底：一张折角的纸（所有文档类的共同底座） */
    function docBase(extra) {
      return [
        h('path', {
          key: 'base',
          d: 'M4.2 1.6h5.1L13 5.3v10.1H4.2z',
          stroke: 'currentColor', strokeWidth: 1, fill: 'none', strokeLinejoin: 'round',
        }),
        h('path', {
          key: 'fold',
          d: 'M9.3 1.6v3.7H13',
          stroke: 'currentColor', strokeWidth: 1, fill: 'none', strokeLinejoin: 'round',
        }),
      ].concat(extra || [])
    }
    
    /** 每种类型的图形（画在 17×17 里，统一线宽 1） */
    var FILE_GLYPH = {
      // PDF：纸 + 文字行
      paper: docBase([
        h('path', { key: 'l1', d: 'M6.2 8.6h5M6.2 11.2h5M6.2 13.8h3.2', stroke: 'currentColor', strokeWidth: 1, strokeLinecap: 'round' }),
      ]),
      // Word：纸 + 文字行 + 粗竖条（像段落标记）
      word: docBase([
        h('path', { key: 'l1', d: 'M6.4 8.5h4.4M6.4 11h4.4M6.4 13.5h3', stroke: 'currentColor', strokeWidth: 1, strokeLinecap: 'round' }),
        h('path', { key: 'bar', d: 'M10.6 8.2v5.6', stroke: 'currentColor', strokeWidth: 1.3, strokeLinecap: 'round' }),
      ]),
      // Excel：纸 + 表格格子
      sheet: docBase([
        h('rect', { key: 'g1', x: 6.2, y: 8.4, width: 5.6, height: 5.6, stroke: 'currentColor', strokeWidth: 1, fill: 'none' }),
        h('path', { key: 'g2', d: 'M6.2 11.2h5.6M9 8.4v5.6', stroke: 'currentColor', strokeWidth: 0.9 }),
      ]),
      // PPT：纸 + 投影屏幕（像演示）
      slide: docBase([
        h('rect', { key: 's1', x: 6, y: 8.6, width: 6, height: 4.2, stroke: 'currentColor', strokeWidth: 1, fill: 'none' }),
        h('path', { key: 's2', d: 'M9 12.8v1.4', stroke: 'currentColor', strokeWidth: 1, strokeLinecap: 'round' }),
      ]),
      // 纯文本：纸 + 更多文字行（没有别的装饰，最朴素）
      text: docBase([
        h('path', { key: 'l1', d: 'M6.2 8.4h5.4M6.2 10.6h5.4M6.2 12.8h5.4M6.2 15h3', stroke: 'currentColor', strokeWidth: 0.9, strokeLinecap: 'round' }),
      ]),
      // Markdown：纸 + 下箭头（md 的通用记法）
      markdown: docBase([
        h('path', { key: 'l1', d: 'M6.3 9.2h1.6M7.1 9.2v3.4', stroke: 'currentColor', strokeWidth: 1, strokeLinecap: 'round' }),
        h('path', { key: 'l2', d: 'M9.3 9.2l1 1.4 1-1.4M10.3 10.6v2', stroke: 'currentColor', strokeWidth: 1, strokeLinecap: 'round', fill: 'none' }),
      ]),
      // 网页：地球
      web: [
        h('circle', { key: 'c', cx: 8.5, cy: 8.5, r: 6.3, stroke: 'currentColor', strokeWidth: 1, fill: 'none' }),
        h('ellipse', { key: 'e', cx: 8.5, cy: 8.5, rx: 2.7, ry: 6.3, stroke: 'currentColor', strokeWidth: 0.9, fill: 'none' }),
        h('path', { key: 'h', d: 'M2.6 6.4h11.8M2.6 10.6h11.8', stroke: 'currentColor', strokeWidth: 0.9 }),
      ],
      // 图片：山与太阳
      image: [
        h('rect', { key: 'r', x: 2.2, y: 3.2, width: 12.6, height: 10.6, rx: 1.2, stroke: 'currentColor', strokeWidth: 1, fill: 'none' }),
        h('circle', { key: 'sun', cx: 5.8, cy: 6.5, r: 1.2, stroke: 'currentColor', strokeWidth: 1, fill: 'none' }),
        h('path', { key: 'hill', d: 'M2.6 12.2l3.4-3.4 2.6 2.6 2.2-2 3.8 3.8', stroke: 'currentColor', strokeWidth: 1, fill: 'none', strokeLinejoin: 'round' }),
      ],
      // 音频：音符
      audio: [
        h('path', { key: 'stem', d: 'M6.8 12.6V3.8l6.2-1.2v8.6', stroke: 'currentColor', strokeWidth: 1, fill: 'none', strokeLinejoin: 'round' }),
        h('ellipse', { key: 'n1', cx: 5.2, cy: 12.9, rx: 1.9, ry: 1.5, stroke: 'currentColor', strokeWidth: 1, fill: 'none' }),
        h('ellipse', { key: 'n2', cx: 11.4, cy: 11.6, rx: 1.9, ry: 1.5, stroke: 'currentColor', strokeWidth: 1, fill: 'none' }),
      ],
      // 视频：胶片框 + 播放键
      video: [
        h('rect', { key: 'r', x: 2.2, y: 4, width: 12.6, height: 9, rx: 1.4, stroke: 'currentColor', strokeWidth: 1, fill: 'none' }),
        h('path', { key: 'p', d: 'M7 6.8l3.6 2.2-3.6 2.2z', stroke: 'currentColor', strokeWidth: 1, fill: 'none', strokeLinejoin: 'round' }),
      ],
      // 思维导图：中心点 + 三个分支
      mind: [
        h('circle', { key: 'c', cx: 5.4, cy: 8.5, r: 2.2, stroke: 'currentColor', strokeWidth: 1, fill: 'none' }),
        h('path', { key: 'b1', d: 'M7.6 7.6l3.6-2.6M7.6 9.4l3.6 2.6M7.6 8.5h4', stroke: 'currentColor', strokeWidth: 0.9 }),
        h('circle', { key: 'n1', cx: 12.6, cy: 4.6, r: 1.5, stroke: 'currentColor', strokeWidth: 1, fill: 'none' }),
        h('circle', { key: 'n2', cx: 12.6, cy: 12.4, r: 1.5, stroke: 'currentColor', strokeWidth: 1, fill: 'none' }),
        h('circle', { key: 'n3', cx: 13.4, cy: 8.5, r: 1.5, stroke: 'currentColor', strokeWidth: 1, fill: 'none' }),
      ],
      // 笔记：纸 + 笔
      note: docBase([
        h('path', { key: 'pen', d: 'M6.6 13.6l.5-2 3-3a1 1 0 011.4 1.4l-3 3z', stroke: 'currentColor', strokeWidth: 1, fill: 'none', strokeLinejoin: 'round' }),
      ]),
      // 会话：对话气泡
      chat: [
        h('path', { key: 'b', d: 'M2.6 4.2h11.8v6.6H7.2l-2.8 2.4v-2.4H2.6z', stroke: 'currentColor', strokeWidth: 1, fill: 'none', strokeLinejoin: 'round' }),
        h('path', { key: 'd', d: 'M5.6 7.5h.1M8.5 7.5h.1M11.4 7.5h.1', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' }),
      ],
      // 压缩包：带拉链的盒子
      archive: [
        h('rect', { key: 'r', x: 2.4, y: 3.4, width: 12.2, height: 10.2, rx: 1.2, stroke: 'currentColor', strokeWidth: 1, fill: 'none' }),
        h('path', { key: 'z', d: 'M8.5 3.4v2M8.5 6.6v2M8.5 9.8v2M8.5 12.8v.8', stroke: 'currentColor', strokeWidth: 1, strokeLinecap: 'round' }),
      ],
      // 代码 / HTML：尖括号
      code: [
        h('path', { key: 'l', d: 'M6.2 4.8L2.4 8.5l3.8 3.7', stroke: 'currentColor', strokeWidth: 1, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' }),
        h('path', { key: 'r', d: 'M10.8 4.8l3.8 3.7-3.8 3.7', stroke: 'currentColor', strokeWidth: 1, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' }),
        h('path', { key: 's', d: 'M9.6 4.2l-2.2 8.6', stroke: 'currentColor', strokeWidth: 1, strokeLinecap: 'round' }),
      ],
      // 电子书：翻开的书
      book: [
        h('path', { key: 'b', d: 'M8.5 4.4C7 3.2 4.6 3 2.6 3.4v9.4c2-.4 4.4-.2 5.9 1 1.5-1.2 3.9-1.4 5.9-1V3.4c-2-.4-4.4-.2-5.9 1z', stroke: 'currentColor', strokeWidth: 1, fill: 'none', strokeLinejoin: 'round' }),
        h('path', { key: 'm', d: 'M8.5 4.4v9.4', stroke: 'currentColor', strokeWidth: 0.9 }),
      ],
      // 未知格式：空白文档轮廓（最保险，不像任何具体格式）
      unknown: docBase([]),
    }
    
    /**
     * 文件类型 → 图形 + 颜色。
     * 颜色只做辅助，形状才是主判断依据。ima 的 media_type 取值见 ima-client.js。
     */
    var TYPE_ICON = {
      1:  { glyph: 'paper',    color: 'var(--dsw-alias-label-error, #d94b4b)' },  // PDF
      2:  { glyph: 'web',      color: '#2f7fd4' },                                    // 网页
      3:  { glyph: 'word',     color: '#2b579a' },                                    // Word
      4:  { glyph: 'slide',    color: '#d2712a' },                                    // PPT
      5:  { glyph: 'sheet',    color: '#217346' },                                    // Excel
      6:  { glyph: 'web',      color: '#07a05a' },                                    // 微信公众号文章
      7:  { glyph: 'markdown', color: '#5b6b7c' },                                    // Markdown
      8:  { glyph: 'image',    color: '#2fa39a' },                                    // 图片
      9:  { glyph: 'note',     color: '#c98a00' },                                    // ima 笔记
      10: { glyph: 'chat',     color: 'var(--dsw-alias-label-secondary, #666)' },     // 会话
      11: { glyph: 'text',     color: 'var(--dsw-alias-label-secondary, #666)' },     // 纯文本 TXT
      12: { glyph: 'mind',     color: '#7c5cff' },                                    // XMind
      13: { glyph: 'audio',    color: '#9b59b6' },                                    // 录音
      14: { glyph: 'video',    color: '#e0651f' },                                    // 视频
      15: { glyph: 'audio',    color: '#e0518f' },                                    // 播客
      16: { glyph: 'archive',  color: '#8a8f98' },                                    // 压缩包
      20: { glyph: 'code',     color: '#8a5cf6' },                                    // HTML
      21: { glyph: 'book',     color: '#d9a300' },                                    // EPUB
      99: { glyph: 'folder',   color: 'var(--dsw-alias-label-secondary, #666)' },     // 文件夹
    }
    
    /**
     * 文件类型图标。
     *
     * ⚠️ 关键教训：**ima 返回的 mediaType 不能直接用来决定图标**。
     *    实测「2026081010 路演中APP7.0 会议培训.txt」这条，ima 给的是 mediaType=13（录音），
     *    因为它按「内容来源」归类（这条是从录音转写来的），而不是按文件后缀。
     *    直接照着画就会出现"txt 显示成音符"这种荒唐结果。
     *
     * 所以判断顺序是：**先看文件名后缀**（用户看到的就是文件名），
     * 后缀认不出来才退回 ima 的 mediaType。
     */
    
    /** 扩展名 → 图形（这是最准的判断依据） */
    var EXT_GLYPH = {
      pdf: 'paper',
      doc: 'word', docx: 'word', rtf: 'word', odt: 'word', wps: 'word',
      ppt: 'slide', pptx: 'slide', pps: 'slide', ppsx: 'slide', key: 'slide', dps: 'slide',
      xls: 'sheet', xlsx: 'sheet', csv: 'sheet', et: 'sheet', ods: 'sheet',
      txt: 'text', log: 'text', ini: 'text', conf: 'text',
      md: 'markdown', markdown: 'markdown', mdx: 'markdown',
      png: 'image', jpg: 'image', jpeg: 'image', webp: 'image', gif: 'image',
      bmp: 'image', svg: 'image', avif: 'image', ico: 'image', heic: 'image',
      mp3: 'audio', m4a: 'audio', wav: 'audio', aac: 'audio', flac: 'audio', ogg: 'audio', amr: 'audio',
      mp4: 'video', mov: 'video', m4v: 'video', webm: 'video', mkv: 'video', avi: 'video', flv: 'video',
      xmind: 'mind',
      zip: 'archive', rar: 'archive', '7z': 'archive', tar: 'archive', gz: 'archive',
      html: 'code', htm: 'code', js: 'code', ts: 'code', json: 'code', xml: 'code',
      css: 'code', py: 'code', java: 'code', c: 'code', cpp: 'code', go: 'code', sql: 'code', sh: 'code',
      epub: 'book', mobi: 'book', azw3: 'book',
    }
    
    /** 图形 → 颜色 */
    var GLYPH_COLOR = {
      paper: 'var(--dsw-alias-label-error, #d94b4b)',  // PDF
      web: '#2f7fd4',
      word: '#2b579a',
      slide: '#d2712a',
      sheet: '#217346',
      markdown: '#5b6b7c',
      text: 'var(--dsw-alias-label-secondary, #666)',
      image: '#2fa39a',
      note: '#c98a00',
      chat: 'var(--dsw-alias-label-secondary, #666)',
      mind: '#7c5cff',
      audio: '#9b59b6',
      video: '#e0651f',
      archive: '#8a8f98',
      code: '#8a5cf6',
      book: '#d9a300',
      folder: 'var(--dsw-alias-label-secondary, #666)',
      unknown: 'var(--dsw-alias-label-tertiary, #999)',
    }
    
    /** ima mediaType → 图形（只作为后缀认不出来时的兜底） */
    var TYPE_GLYPH = {
      1: 'paper', 2: 'web', 3: 'word', 4: 'slide', 5: 'sheet', 6: 'web', 7: 'markdown',
      8: 'image', 9: 'note', 10: 'chat', 11: 'text', 12: 'mind', 13: 'audio', 14: 'video',
      15: 'audio', 16: 'archive', 20: 'code', 21: 'book', 99: 'folder',
    }
    
    /** 从标题里取扩展名（标题没有就返回空串） */
    function extOfTitle(title) {
      var m = String(title || '').match(/\.([A-Za-z0-9]{1,8})$/)
      return m ? m[1].toLowerCase() : ''
    }
    
    /**
     * 决定用哪个图形：文件名后缀优先，其次 ima 的 mediaType，最后 unknown。
     * 任何情况下都返回一个能画出来的图形，绝不留空。
     */
    function resolveGlyph(title, mediaType) {
      var ext = extOfTitle(title)
      if (ext && EXT_GLYPH[ext]) return EXT_GLYPH[ext]
      if (TYPE_GLYPH[mediaType]) return TYPE_GLYPH[mediaType]
      return 'unknown'
    }
    
    /**
     * 文件类型图标。
     * props: { title, mediaType, size }
     */
    function FileTypeIcon(props) {
      var size = (props && props.size) || 22
      var glyphName = resolveGlyph(props.title, props.type)
      var color = GLYPH_COLOR[glyphName] || GLYPH_COLOR.unknown
    
      // 文件夹用自己的实心图标
      if (glyphName === 'folder') {
        return h('span', { style: { color: color, display: 'inline-flex', flexShrink: 0 } },
          h(DshIcon, { name: 'folder-open', size: size }))
      }
    
      var glyph = FILE_GLYPH[glyphName] || FILE_GLYPH.unknown
      return h('svg', {
        width: size, height: size, viewBox: '0 0 17 17', fill: 'none',
        style: { flexShrink: 0, display: 'block', color: color },
        'aria-hidden': 'true',
      }, glyph)
    }
    
    /** 文件夹图标：统一用 DSH 的 folder-open（实心说明"已展开/知识库"） */
    function MacFolderIcon(props) {
      return h(DshIcon, { name: 'folder-open', size: (props && props.size) || 20 })
    }
    
    /**
     * 知识库图标：与 DSH 侧边栏一致的线性文件夹。
     */
    function KbIcon(props) {
      return h(DshIcon, { name: 'folder-open-outline', size: (props && props.size) || 18 })
    }
    
    /** 类型兜底扩展名：标题没有扩展名时，用类型推断出来喂给预览引擎 */
    var TYPE_EXT = {
      1: 'pdf', 3: 'docx', 4: 'pptx', 5: 'xlsx', 7: 'md', 8: 'png',
      11: 'txt', 12: 'xmind', 13: 'txt', 14: 'mp4', 15: 'm4a',
    }
    /** 直接打开原链接、不进详情页的类型 */
    var OPEN_URL_TYPES = { 2: 1, 6: 1 }
    
    /**
     * 给预览引擎一个带扩展名的文件名。
     * ima 的标题常常没有扩展名（比如播客「xxx宣讲_260811170025」），
     * 引擎认不出格式就会显示"不支持预览" —— 实际上文件是好的。
     * 优先从 URL 路径取扩展名，取不到再用类型兜底。
     */
    function fileNameFor(title, url, mediaType) {
      var t = String(title || '')
      if (/\.[A-Za-z0-9]{2,5}$/.test(t)) return t
      try {
        var m = new URL(url).pathname.match(/\.([A-Za-z0-9]{2,5})$/)
        if (m) return t + '.' + m[1].toLowerCase()
      } catch (e) {}
      var ext = TYPE_EXT[mediaType]
      return ext ? t + '.' + ext : t
    }
    
    // ── 工具 ─────────────────────────────────────────────────
    function api(path, opts) {
      return fetch(API + path, opts).then(function (r) { return r.json() })
    }
    // ── 读缓存与在途合并 ──────────────────────────────────────
    // 列表 3 分钟、正文 10 分钟内直接复用；悬停/预热与真正点击共享同一个 Promise。
    // 只缓存成功的读响应；手动刷新、上传、绑定/解绑会整体失效。
    var READ_LIST_TTL = 3 * 60 * 1000
    var READ_CONTENT_TTL = 10 * 60 * 1000
    var READ_LIST_MAX = 24
    var READ_CONTENT_MAX = 24
    var readCacheEpoch = 0
    var readListCache = new Map()
    var readContentCache = new Map()
    var readListPending = new Map()
    var readContentPending = new Map()
    // 面板被宿主切走时 ImaPage 会卸载，但模块仍在内存里。把上次的授权、知识库和
    // 所在目录留在这里，下次点开插件先直接恢复画面，再在后台悄悄刷新（stale-while-revalidate）。
    // 只存成功读到的视图，不存正文/预览：重开先回列表，绝不把重预览挂到切换操作上。
    var panelBootCache = { status: null, kbs: [], updatedAt: null, view: null }
    function trimReadCache(map, max) {
      while (map.size > max) map.delete(map.keys().next().value)
    }
    function invalidateReadCache() {
      readCacheEpoch++
      readListCache.clear(); readContentCache.clear()
      readListPending.clear(); readContentPending.clear()
    }
    function cachedRead(kind, key, ttl, fresh, loader) {
      var cache = kind === 'list' ? readListCache : readContentCache
      var pending = kind === 'list' ? readListPending : readContentPending
      var max = kind === 'list' ? READ_LIST_MAX : READ_CONTENT_MAX
      if (!fresh) {
        var hit = cache.get(key)
        if (hit && hit.expiresAt > Date.now()) return Promise.resolve(hit.value)
        if (hit) cache.delete(key)
        var inflight = pending.get(key)
        if (inflight) return inflight
      } else {
        // 强制刷新：旧的缓存与在途请求都不能再回填
        readCacheEpoch++
        cache.delete(key); pending.delete(key)
      }
      var epoch = readCacheEpoch
      var request
      request = Promise.resolve().then(loader).then(function (value) {
        if (pending.get(key) === request) pending.delete(key)
        if (value && value.ok && epoch === readCacheEpoch) {
          cache.delete(key)
          cache.set(key, { value: value, expiresAt: Date.now() + ttl })
          trimReadCache(cache, max)
        }
        return value
      }, function (e) {
        if (pending.get(key) === request) pending.delete(key)
        throw e
      })
      pending.set(key, request)
      return request
    }
    function getMediaPage(kbId, folderId, fresh) {
      var key = String(kbId) + '\u0000' + String(folderId || '')
      return cachedRead('list', key, READ_LIST_TTL, fresh, function () {
        return api('/media?kb=' + encodeURIComponent(kbId) + '&folder=' + encodeURIComponent(folderId || '') + (fresh ? '&fresh=1' : ''))
      })
    }
    function getMediaContent(mediaId, fresh) {
      var key = String(mediaId || '')
      return cachedRead('content', key, READ_CONTENT_TTL, fresh, function () {
        return api('/mediaContent?id=' + encodeURIComponent(key) + (fresh ? '&fresh=1' : ''))
      })
    }
    function fmtTime(d) {
      if (!d) return ''
      var p = function (n) { return String(n).padStart(2, '0') }
      return p(d.getHours()) + ':' + p(d.getMinutes())
    }
    /** 文件最后更新时间：有就显示（今年省略年份），没有就留空 —— 绝不造假数据 */
    function fmtDate(v) {
      if (!v) return ''
      var n = Number(v)
      var d = isNaN(n) || v === '' ? new Date(v) : new Date(n > 1e12 ? n : n * 1000)
      if (isNaN(d.getTime())) return ''
      var p = function (x) { return String(x).padStart(2, '0') }
      var now = new Date()
      return d.getFullYear() === now.getFullYear()
        ? p(d.getMonth() + 1) + '-' + p(d.getDate())
        : d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate())
    }
    function toast(msg) {
      try {
        var el = document.createElement('div')
        el.className = 'dsh-ima-toast'
        el.textContent = msg
        document.body.appendChild(el)
        setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el) }, 1800)
      } catch (e) {}
    }
    /**
     * 复制到剪贴板。
     * @param {boolean} silent 静默模式：不弹「已复制」提示。
     *        调用方自己会弹更具体的提示时用它，避免两个 toast 叠在一起糊成一团。
     */
    function copyText(text, silent) {
      var onOk = function () { if (!silent) toast('已复制') }
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(onOk, function () { fallbackCopy(text, silent) })
          return
        }
      } catch (e) {}
      fallbackCopy(text, silent)
    }
    function fallbackCopy(text, silent) {
      try {
        var ta = document.createElement('textarea')
        ta.value = text
        ta.style.position = 'fixed'
        ta.style.opacity = '0'
        document.body.appendChild(ta)
        ta.select()
        document.execCommand('copy')
        document.body.removeChild(ta)
        if (!silent) toast('已复制')
      } catch (e) { toast('复制失败，请手动选中') }
    }
    function sendToConversation(text) {
      try {
        var el = document.querySelector('textarea[placeholder]') ||
                 document.querySelector('[contenteditable="true"]')
        if (el) {
          if (el.tagName === 'TEXTAREA') {
            var setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value').set
            setter.call(el, text)
            el.dispatchEvent(new Event('input', { bubbles: true }))
            el.focus()
            toast('已填入对话框')
            return true
          }
          if (el.isContentEditable) {
            el.focus()
            document.execCommand('insertText', false, text)
            toast('已填入对话框')
            return true
          }
        }
      } catch (e) {}
      // 兜底：放进剪贴板。这里用静默复制，只弹下面这一条提示
      copyText(text, true)
      toast('已复制，粘贴到对话框即可')
      return false
    }
    
    /**
     * 当前要高亮的搜索词（空 = 不高亮）。
     * 用模块级变量而不是透传参数，是因为 renderMarkdown 的调用点有好几层，
     * 逐个加参数会把签名搞得很脏；这里只是渲染期的一次性上下文。
     */
    var HIT_TEXT = ''
    
    /** 极简 Markdown 渲染（笔记/纯文本兜底用） */
    var MARKDOWN_CACHE = new Map()
    var MARKDOWN_CACHE_MAX = 8
    function renderMarkdown(src) {
      var source = String(src)
      var hit = String(HIT_TEXT || '')
      var cacheKey = hit.length + ':' + hit + source
      var cachedTree = MARKDOWN_CACHE.get(cacheKey)
      if (cachedTree) return cachedTree
      var lines = source.split('\n')
      var out = []
      var listBuf = []
      var key = 0
    
      var URL_RE = /https?:\/\/[A-Za-z0-9\-._~:\/?#\[\]@!$&'()*+,;=%]+/g
      // 段落开头的序号/小标题标记 —— 保留原样并加粗。
      // ⚠️ 故意不把「1.」「（一）」转成 <ol>：相邻的「（一）…」和「1.…」会被浏览器
      //    当成同一个列表重新编号，原来的 1. 会被显示成 2.，那是篡改语义。
      var LEAD_MARK = /^([（(][0-9一二三四五六七八九十]{1,3}[）)]|[一二三四五六七八九十]{1,3}、|[0-9]{1,3}[.、](?=[\u3400-\u4dbf\u4e00-\u9fff])|【[^】\n]{1,40}】)/
    
      function inline(t) {
        // 先把 **加粗** / `代码` / [文字](链接) / 裸链接 抠出来
        var re = /(\*\*[^*\n]+\*\*|`[^`\n]+`|\[[^\]\n]*\]\([^)\s]+\))/g
        var parts = []
        var last = 0
        var m
        function plain(chunk) {
          // 裸链接：笔记里经常直接贴 URL（实测有些还和前后汉字粘在一起，只能尽力切）
          URL_RE.lastIndex = 0
          var cut = 0
          var mm
          while ((mm = URL_RE.exec(chunk))) {
            if (mm.index > cut) pushPlain(chunk.slice(cut, mm.index))
            parts.push(h('a', { key: 'a' + (key++), href: mm[0], target: '_blank', rel: 'noreferrer' }, mm[0]))
            cut = mm.index + mm[0].length
          }
          if (cut < chunk.length) pushPlain(chunk.slice(cut))
        }
        /**
         * 纯文本片段：如果命中了搜索词，就切成「普通 + 高亮 + 普通…」几段。
         * 只在这一层做，所以加粗/代码/链接里的文字不受影响、也不会被拆坏标签。
         */
        function pushPlain(chunk) {
          var q = String(HIT_TEXT || '')
          if (!q || !chunk) { parts.push(chunk); return }
          var lo = chunk.toLowerCase()
          var ql = q.toLowerCase()
          var from = 0
          var at
          while ((at = lo.indexOf(ql, from)) !== -1) {
            if (at > from) parts.push(chunk.slice(from, at))
            parts.push(h('mark', { key: 'hit' + (key++), className: 'dsh-ima-hit' }, chunk.slice(at, at + ql.length)))
            from = at + ql.length
          }
          if (from < chunk.length) parts.push(chunk.slice(from))
        }
        while ((m = re.exec(t))) {
          if (m.index > last) plain(t.slice(last, m.index))
          var tok = m[0]
          if (tok.slice(0, 2) === '**') parts.push(h('strong', { key: 'b' + (key++) }, tok.slice(2, -2)))
          else if (tok.charAt(0) === '`') parts.push(h('code', { key: 'c' + (key++) }, tok.slice(1, -1)))
          else {
            var mm2 = /^\[([^\]]*)\]\(([^)\s]+)\)$/.exec(tok)
            parts.push(h('a', { key: 'k' + (key++), href: mm2[2], target: '_blank', rel: 'noreferrer' }, mm2[1] || mm2[2]))
          }
          last = m.index + tok.length
        }
        if (last < t.length) plain(t.slice(last))
        if (!parts.length) return t
        // 过滤掉纯文本里的 '\n' 不该出现（行已切分），但保留以兼容异常输入
        return parts
      }
    
      function flushList() {
        if (!listBuf.length) return
        out.push(h('ul', { key: 'u' + (key++) },
          listBuf.map(function (t, i) { return h('li', { key: i }, inline(t)) })))
        listBuf = []
      }
    
      /** 段首的序号标记加粗，其余照旧 */
      function para(line) {
        var m = LEAD_MARK.exec(line)
        if (!m) return inline(line)
        var rest = line.slice(m[0].length)
        return [h('strong', { key: 'm' + (key++) }, m[0])].concat(rest ? inline(rest) : [])
      }
    
      lines.forEach(function (line) {
        var m
        if ((m = /^(#{1,6})\s+(.*)$/.exec(line))) {
          flushList()
          out.push(h('h' + m[1].length, { key: 'h' + (key++) }, inline(m[2])))
        } else if (/^\s*(?:-{3,}|\*{3,}|_{3,})\s*$/.test(line)) {
          flushList()
          out.push(h('hr', { key: 'r' + (key++) }))
        } else if ((m = /^>\s?(.*)$/.exec(line))) {
          flushList()
          out.push(h('blockquote', { key: 'q' + (key++) }, inline(m[1])))
        } else if (/^(发言人|说话人|说话者|Speaker)\s*\d{1,2}\s+\d{1,2}:\d{2}$/i.test(line.trim())) {
          flushList()
          out.push(h('div', { key: 's' + (key++) }, h('span', { className: 'dsh-ima-spk' }, line.trim())))
        } else if ((m = /^\s*[-*+]\s+(.*)$/.exec(line))) {
          // 真 Markdown 的项目符号（.md 类文件才有，展平后的笔记不会有）
          listBuf.push(m[1])
        } else if (line.trim() === '') {
          flushList()
        } else {
          flushList()
          out.push(h('p', { key: 'p' + (key++) }, para(line)))
        }
      })
      flushList()
      var tree = h('div', { className: 'dsh-ima-md' }, out)
      // 渲染结果只依赖正文和当前高亮词，重复渲染（如切换「看原文」、搜索框失焦）直接复用。
      if (cacheKey.length <= 2 * 1024 * 1024 + 256) {
        MARKDOWN_CACHE.set(cacheKey, tree)
        while (MARKDOWN_CACHE.size > MARKDOWN_CACHE_MAX) {
          MARKDOWN_CACHE.delete(MARKDOWN_CACHE.keys().next().value)
        }
      }
      return tree
    }
    
    // ── 笔记正文重排（2026-10-16 实测，别再试图「修好」它）──────────────────
    // ima 的笔记接口 openapi/note/v1/get_doc_content 只返回一个**已被服务端展平的
    // 纯文本 content 字段**，段落边界是在 ima 那一侧丢掉的：
    //   · data 顶层只有 content 一个键；format / content_type / with_blocks / rich / type
    //     这些参数传什么都一样，返回字节完全一致（md5 相同）
    //   · 另探 8 个更「结构化」的候选接口（get_doc_blocks / get_doc_content_v2 /
    //     get_doc_detail / list_doc_blocks / get_doc_markdown …）全部 HTTP 404
    //   · 6 个真实样本里零宽空格、BOM、\r、\t、全角空格、U+2028 的数量**全部为 0**
    //   · 一份 28868 字的会议记录，\n 的数量是 0
    // 所以「无损还原」不可能做到。这里退一步：只用**实测出现过、且不会误伤**的
    // 高置信锚点做「有损但可读」的段落重排；界面上留了「原文」按钮可随时对照。
    var NOTE_CJK = /[\u3400-\u4dbf\u4e00-\u9fff]/
    var NOTE_SENT_END = '。！？；：!?;:…）)」』】"”'
    // 这些字后面的「X、」不是标题而是量词/序数（如「二十届二中、三中全会」）
    var NOTE_NO_BREAK_AFTER = '第届中月日号年十百千万亿期时分秒'
    
    function isCjk(ch) { return !!ch && NOTE_CJK.test(ch) }
    function isSentEnd(ch) { return !!ch && NOTE_SENT_END.indexOf(ch) >= 0 }
    
    /** 如果正文开头就是标题原样重复（实测 6 个样本里 5 个如此），去掉这一段 */
    function stripLeadingTitle(s, title) {
      var t = String(title == null ? '' : title).trim()
      if (!t || t.length < 4) return s
      var k = 0
      var i = 0
      while (k < t.length && i < s.length) {
        if (/\s/.test(t.charAt(k))) { k++; continue }
        if (/\s/.test(s.charAt(i))) { i++; continue }
        if (t.charAt(k) !== s.charAt(i)) break
        k++; i++
      }
      if (k < t.length) return s
      return s.slice(i).replace(/^[\s:：\-—|·]+/, '')
    }
    
    /**
     * 把 ima 展平后的正文按高置信锚点重排成有段落的样子。
     * 有损、但**不改一个字**：只在锚点前面插入换行，不增删任何原文内容。
     */
    var NOTE_PRETTY_CACHE = new Map()
    var NOTE_PRETTY_CACHE_MAX = 8
    function beautifyNoteText(raw, title) {
      var source = String(raw == null ? '' : raw)
      var titleText = String(title == null ? '' : title)
      var cacheKey = titleText.length + ':' + titleText + source
      var cached = NOTE_PRETTY_CACHE.get(cacheKey)
      if (cached !== undefined) return cached
      var result = beautifyNoteTextUncached(source, titleText)
      if (cacheKey.length <= 2 * 1024 * 1024 + 512) {
        NOTE_PRETTY_CACHE.set(cacheKey, result)
        while (NOTE_PRETTY_CACHE.size > NOTE_PRETTY_CACHE_MAX) {
          NOTE_PRETTY_CACHE.delete(NOTE_PRETTY_CACHE.keys().next().value)
        }
      }
      return result
    }
    
    function beautifyNoteTextUncached(s, title) {
      if (!s.trim()) return s
      s = s.replace(/\r\n?/g, '\n')
      s = stripLeadingTitle(s, title)
    
      // ① 会议听记：把「发言人1 00:24」提成独立一行（实测单文件出现 414 次，收益最大）
      s = s.replace(/(发言人|说话人|说话者|Speaker)\s*(\d{1,2})\s*(\d{1,2}:\d{2})/gi,
        function (_, who, n, ts) { return '\n\n' + who + n + ' ' + ts + '\n' })
    
      // ②~⑥ 收集「应在该下标之前换行」的位置，level 2 = 空行分段，1 = 仅换行
      var marks = Object.create(null)
      function mark(i, lv) {
        if (i > 0 && (!marks[i] || marks[i] < lv)) marks[i] = lv
      }
      var m
    
      // ② 【…】小标题
      var reA = /【[^】\n]{1,40}】/g
      while ((m = reA.exec(s))) mark(m.index, 2)
    
      // ③ 旧版- / 新版-
      var reB = /(?:旧版|新版)\s*[-—－]/g
      while ((m = reB.exec(s))) mark(m.index, 2)
    
      // ④ （一）（二）式中文序号（全角/半角括号都认）
      var reC = /[（(][一二三四五六七八九十]{1,3}[）)]/g
      while ((m = reC.exec(s))) mark(m.index, 2)
    
      // ④b （1）（2）式阿拉伯序号
      var reF = /[（(][0-9]{1,3}[）)]/g
      while ((m = reF.exec(s))) mark(m.index, 2)
    
      // ⑤ 一、二、三、式章节标题（最容易误伤，条件最严）
      var reD = /[一二三四五六七八九十]{1,3}、/g
      while ((m = reD.exec(s))) {
        var p = s.charAt(m.index - 1)
        var nx = s.charAt(m.index + m[0].length)
        // 前一字必须是段首/换行/句末，且不能是量词 —— 否则「二中、」会被误切
        var okPrev = m.index === 0 || p === '\n' || isSentEnd(p)
        if (okPrev && NOTE_NO_BREAK_AFTER.indexOf(p) < 0 && isCjk(nx)) mark(m.index, 2)
      }
    
      // ⑥ 1. / 1、式列表项 —— 必须同时躲开 URL、小数、版本号
      var reE = /[0-9]{1,2}[.、]/g
      while ((m = reE.exec(s))) {
        var pi = m.index - 1
        var p2 = s.charAt(pi)
        var n2 = s.charAt(m.index + m[0].length)
        // 前一字符是字母/数字/点/斜杠等 → 一定是 URL、小数、版本号（agnes-2.5-flash、…-20230901）
        if (/[0-9A-Za-z./%\-_]/.test(p2)) continue
        // 后面必须紧跟中文，否则不是列表项（"480p"、"2024 年"、"2.5 万"都被这条挡住）
        if (!isCjk(n2)) continue
        // 前面必须是段首/换行/句末/右括号/中文（"（一）政务服务类1.智能问答" 这种就是前面接中文）
        if (!(m.index === 0 || p2 === '\n' || isSentEnd(p2) || p2 === '）' || p2 === ')' || isCjk(p2))) continue
        mark(m.index, 1)
      }
    
      // ⑦ 裸链接另起一行（笔记里经常直接把一堆 URL 堆在一起）
      var reU = /https?:\/\//g
      while ((m = reU.exec(s))) {
        var pu = s.charAt(m.index - 1)
        if (pu === '(' || pu === '<' || pu === '"' || pu === '=' || pu === '\n') continue
        mark(m.index, 1)
      }
    
      var idx = Object.keys(marks).map(Number).sort(function (a, b) { return a - b })
      if (!idx.length) return s.replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').replace(/^\n+/, '')
    
      var out = ''
      var last = 0
      idx.forEach(function (i) {
        if (i <= last) return
        out += s.slice(last, i)
        out += marks[i] >= 2 ? '\n\n' : '\n'
        last = i
      })
      out += s.slice(last)
      return out.replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').replace(/^\n+/, '')
    }
    
    // ── 预览引擎按需加载 ──────────────────────────────────────
    /**
     * 预览引擎（8.7MB）不在 client.js 里，而是由宿主半通过 /api/local-ima/viewer.js 提供，
     * 用户第一次点开文件时才拉进来。
     *
     * 为什么：把引擎塞进 client.js 会让它变成 8.76MB（同类插件约 0.94MB），
     * 实测在 DSH 0.3.0 下这么大的客户端包加载失败，侧边栏面板根本注册不出来。
     *
     * 用 <script src> 注入而不是 eval，是为了让浏览器正常走缓存与 CSP 校验。
     */
    var VIEWER_URL = API + '/viewer.js'
    var viewerPromise = null
    
    function ensureViewer() {
      if (window.__DSH_IMA_VIEWER__) {
        injectViewerCss()
        return Promise.resolve(window.__DSH_IMA_VIEWER__)
      }
      if (viewerPromise) return viewerPromise
    
      viewerPromise = new Promise(function (resolve, reject) {
        // 超时保护：8.7MB 首次加载在慢机器上可能要几秒，给足 40 秒
        var timer = setTimeout(function () {
          viewerPromise = null
          reject(new Error('预览引擎加载超时'))
        }, 40000)
    
        var s = document.createElement('script')
        s.src = VIEWER_URL
        s.async = true
        s.dataset.plugin = 'local-ima'
        s.onload = function () {
          clearTimeout(timer)
          if (window.__DSH_IMA_VIEWER__) {
            // 引擎脚本自带 CSS 变量（window.__DSH_IMA_VIEWER_CSS__），加载完立刻注入，
            // 否则组件没有样式 —— 会把 spinner 等元素显示成巨大圆环/错位。
            injectViewerCss()
            resolve(window.__DSH_IMA_VIEWER__)
          } else reject(new Error('预览引擎加载后未就绪'))
        }
        s.onerror = function () {
          clearTimeout(timer)
          viewerPromise = null
          reject(new Error('预览引擎加载失败'))
        }
        document.head.appendChild(s)
      })
      return viewerPromise
    }
    
    // ── 预览挂载器（真正用 open-file-viewer 渲染） ────────────
    // 引擎认不出的格式（比如 PDF —— 我们没打 pdfPlugin，它有 Node 原生依赖）
    // 自动退回浏览器原生 iframe，不让用户看到空白
    function previewBlobMime(fileName) {
      return /^(md|markdown)$/.test(extOfTitle(fileName))
        ? 'text/markdown;charset=utf-8'
        : 'text/plain;charset=utf-8'
    }
    function ViewerBox(props) {
      var ref = React.useRef(null)
      var instRef = React.useRef(null)
      // 接口已经把可预览正文放进内存时，用本地 Blob 喂给预览引擎：
      // 同一份内容不再从 COS 下载第二次，打开速度不再受对象存储抖动影响。
      // 只在挂载时创建一次；预览面板按 mediaId 设 key，换文件会重新挂载并撤销旧 URL。
      var lu = React.useState(function () {
        if (!props.content) return ''
        try {
          return URL.createObjectURL(new Blob([props.content], { type: previewBlobMime(props.fileName) }))
        } catch (e) { return '' }
      })
      var localUrl = lu[0]
      React.useEffect(function () {
        return function () {
          if (localUrl) { try { URL.revokeObjectURL(localUrl) } catch (e) {} }
        }
      }, [])
      var fileSource = localUrl || props.source
      var fs = React.useState(false)
      var fallback = fs[0], setFallback = fs[1]
      // 引擎是异步来的，加载期间要有画面，不能白屏
      var vs = React.useState(!!window.__DSH_IMA_VIEWER__)
      var ready = vs[0], setReady = vs[1]
      var er = React.useState('')
      var loadErr = er[0], setLoadErr = er[1]
    
      React.useEffect(function () { setFallback(false) }, [fileSource])
    
      // 第一次用到就把它拉进来，之后常驻
      React.useEffect(function () {
        if (ready) return
        var alive = true
        ensureViewer().then(function () {
          if (alive) setReady(true)
        }, function (e) {
          if (alive) setLoadErr(errText(e, '加载预览'))
        })
        return function () { alive = false }
      }, [ready])
    
      React.useEffect(function () {
        var V = window.__DSH_IMA_VIEWER__
        if (!ready || fallback || !ref.current || !V) return
        var destroyed = false
    
        try {
          if (instRef.current) { try { instRef.current.destroy() } catch (e) {} instRef.current = null }
          instRef.current = V.createViewer({
            container: ref.current,
            file: fileSource,
            fileName: props.fileName,
            height: '100%',
            width: '100%',
            fit: 'contain',
            toolbar: true,
            theme: 'auto',
            plugins: V.makePlugins(),
            onUnsupported: function (reason) {
              // 把引擎给出的原因带出来，别只静默降级 —— 用户和排查都要知道为什么
              if (!destroyed) { setFallback(true); setLoadErr(String(reason || '该格式暂不支持内联预览')) }
            },
            onError: function (reason) {
              if (!destroyed) { setFallback(true); setLoadErr(String(reason || '预览出错')) }
            },
          })
        } catch (e) {
          setFallback(true)
        }
    
        return function () {
          destroyed = true
          if (instRef.current) { try { instRef.current.destroy() } catch (e) {} instRef.current = null }
        }
      }, [fileSource, props.fileName, fallback, ready])
    
      // 引擎还没到位：先给个占位，说明在干什么
      if (!ready && !loadErr && !fallback) {
        return h('div', { className: 'dsh-ima-vbox', style: { flex: 1, minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' } },
          h('div', { className: 'dsh-ima-emptybox' },
            h('span', { className: 'dsh-ima-spin' }),
            h('div', { className: 'dsh-ima-empty-t', style: { marginTop: '10px' } }, '正在准备预览…'),
            h('div', { className: 'dsh-ima-empty-d' }, '第一次打开会稍慢，之后就好了'),
          ),
        )
      }
    
      // 引擎加载失败：直接走原生兜底（不在渲染期 setState）
      var useFallback = fallback || !!loadErr
      if (useFallback) {
        // 原生兜底：PDF / 图片 / 音视频浏览器都能直接渲染
        var ext = String(props.fileName || '').split('.').pop().toLowerCase()
        if (ext === 'pdf') {
          return h('iframe', {
            className: 'dsh-ima-frame',
            src: props.source,
            title: props.fileName,
            style: { flex: 1, minHeight: '60vh' },
          })
        }
        if (/^(png|jpe?g|gif|webp|bmp|svg|avif|ico)$/.test(ext)) {
          return h('img', { className: 'dsh-ima-media', src: props.source, alt: props.fileName })
        }
        if (/^(mp4|webm|mov|m4v)$/.test(ext)) {
          return h('video', { className: 'dsh-ima-media', src: props.source, controls: true })
        }
        if (/^(mp3|wav|m4a|ogg|aac|flac)$/.test(ext)) {
          return h('audio', { className: 'dsh-ima-media', src: props.source, controls: true })
        }
        return h('div', { className: 'dsh-ima-note', style: { marginTop: '12px' } },
          '这个格式没法内联预览，点右上角「下载」拿原文件。' +
          (loadErr ? '（原因：' + loadErr + '）' : ''))
      }
    
      return h('div', { ref: ref, className: 'dsh-ima-vbox', style: { flex: 1, minHeight: '60vh' } })
    }
    
    // ── 侧边栏入口（⚠️ 只返回图标） ──────────────────────────
    function PanelGlyph(props) {
      return h(DshIcon, { name: 'database-outline', size: (props && props.size) || 18 })
    }
    
    // ── 主面板 ───────────────────────────────────────────────
    /**
     * 错误边界：界面渲染出错时显示原因，而不是让整个面板变成一片空白。
     * 空白面板是最糟的失败方式 —— 用户看不到任何线索，也没法自助。
     */
    class PanelBoundary extends React.Component {
      constructor(props) {
        super(props)
        this.state = { err: null }
      }
      static getDerivedStateFromError(err) { return { err } }
      componentDidCatch(err) {
        console.error('[local-ima] 界面渲染出错：', err)
      }
      render() {
        if (this.state.err) {
          return h('div', { className: 'dsh-ima-root' },
            h('div', { className: 'dsh-ima-head' }, h('span', { className: 'dsh-ima-title' }, '我的 ima 知识库')),
            h('div', { className: 'dsh-ima-main' },
              h('div', { className: 'dsh-ima-alert', style: { margin: '12px 16px' }, role: 'alert' },
                '界面出了点问题：' + String((this.state.err && this.state.err.message) || this.state.err)),
              h('div', { className: 'dsh-ima-note', style: { marginTop: '10px' } },
                '可以点下面的按钮重试；如果反复出现，重启 DSH 再看看。'),
              h('button', {
                className: 'dsh-ima-btn dsh-ima-btn-p', style: { marginTop: '14px' },
                onClick: function () { this.setState({ err: null }) }.bind(this),
              }, '重试'),
            ),
          )
        }
        return this.props.children
      }
    }
    
    function ImaPage(props) {
      // 面板可见时才需要读剪贴板；DSH 会把 active 传进来，拿不到就默认可读
      var panelActive = !props || props.active !== false
      var boot = panelBootCache
      var bootView = boot.view
      var bootKbs = boot.kbs || []
      var bootKb = bootView && bootView.kb
        ? (bootKbs.filter(function (k) { return k.id === bootView.kb.id })[0] || null)
        : null
      var bootFolder = bootKb ? String(bootView.folderId || '') : ''
      var bootPath = bootKb ? (bootView.path || []) : []
      var bootItems = bootKb ? (bootView.items || []) : []
      var st = React.useState(boot.status || null); var status = st[0], setStatus = st[1]
      var ks = React.useState(function () { return bootKbs.slice() }); var kbs = ks[0], setKbs = ks[1]
      var os = React.useState({ mine: true, shared: true }); var secOpen = os[0], setSecOpen = os[1]
      var cs = React.useState(bootKb); var curKb = cs[0], setCurKb = cs[1]
      var is = React.useState(function () { return bootItems.slice() }); var items = is[0], setItems = is[1]
      var ps = React.useState(function () { return bootPath.slice() }); var path = ps[0], setPath = ps[1]
      var ls = React.useState(!!(boot.status && boot.status.bound && !bootKbs.length)); var loading = ls[0], setLoading = ls[1]
      var es = React.useState(''); var error = es[0], setError = es[1]
      var vs = React.useState(null); var preview = vs[0], setPreview = vs[1]
      var bs = React.useState(false); var showBind = bs[0], setShowBind = bs[1]
      var us = React.useState(function () { return (bootKb && bootView.updatedAt) || boot.updatedAt || null }); var updatedAt = us[0], setUpdatedAt = us[1]
      var cus = React.useState(false); var confirmUnbind = cus[0], setConfirmUnbind = cus[1]
      // 笔记正文是 ima 展平过的，「还原排版」只是尽力重排，保留一个「原文」视角便于对照
      var rms = React.useState(false); var rawMode = rms[0], setRawMode = rms[1]
      // ── 搜索与排序 ──
      var qs = React.useState(''); var query = qs[0], setQuery = qs[1]
      var ss2 = React.useState('name'); var sortBy = ss2[0], setSortBy = ss2[1]
      var srs = React.useState([]); var searchResults = srs[0], setSearchResults = srs[1]
      var sbs = React.useState(false); var searching = sbs[0], setSearching = sbs[1]
      var sks = React.useState(''); var searchKb = sks[0], setSearchKb = sks[1]
      // ── 快捷键 / 滚动定位 ──
      var searchRef = React.useRef(null)
      var rootRef = React.useRef(null)
      var preRef = React.useRef(null)
      // 新输入开始时中止旧搜索，并丢弃迟到响应；短时结果缓存避免重复请求。
      var searchSeqRef = React.useRef(0)
      var searchAbortRef = React.useRef(null)
      var searchCacheRef = React.useRef(null)
      if (!searchCacheRef.current) searchCacheRef.current = new Map()
      // 列表/预览的“最新请求”序号：迟到的旧响应只能被丢弃，不能盖掉用户刚点的东西
      var kbsSeqRef = React.useRef(0)
      var listSeqRef = React.useRef(0)
      var previewSeqRef = React.useRef(0)
      // 预览正文可能已经在读缓存里，但 ViewerBox / Markdown 的一次性挂载仍然不轻。
      // 先把预览骨架画到屏幕上，下一帧之后再挂重内容，点击的当帧只做轻量更新。
      var pvs = React.useState(false); var previewRevealed = pvs[0], setPreviewRevealed = pvs[1]
      var listKeyRef = React.useRef(bootKb ? bootKb.id + '\u0000' + bootFolder : '')
      var prefetchTimerRef = React.useRef(null)
      var warmTimerRef = React.useRef(null)
      // ── 授权重新验证 ──
      var vfs = React.useState(false); var verifying = vfs[0], setVerifying = vfs[1]
      var aos = React.useState(false); var authOpen = aos[0], setAuthOpen = aos[1]
      // ── 上传（写入）──
      var ups = React.useState([]); var uploads = ups[0], setUploads = ups[1]
      var uds = React.useState(false); var dragOver = uds[0], setDragOver = uds[1]
      var fileRef = React.useRef(null)
    
      var msg = function (e) { return String((e && e.message) || e) }
    
      var refreshStatus = function () {
        return api('/status').then(function (s) {
          if (s && s.bound) {
            panelBootCache.status = s
          } else {
            panelBootCache.status = s || null
            panelBootCache.kbs = []
            panelBootCache.updatedAt = null
            panelBootCache.view = null
          }
          setStatus(s)
          if (!s.bound) {
            kbsSeqRef.current++; listSeqRef.current++; previewSeqRef.current++
            invalidateReadCache()
            setKbs([]); setCurKb(null); setItems([]); setPath([]); setPreview(null)
          }
          return s
        }).catch(function (e) { setError(msg(e)) })
      }
      var loadKbs = function (fresh, opts) {
        var background = !!(opts && opts.background)
        var seq = ++kbsSeqRef.current
        if (fresh) invalidateReadCache()
        if (!background) { setLoading(true); setError('') }
        return api('/knowledgeBases?type=all' + (fresh ? '&fresh=1' : '')).then(function (r) {
          if (seq !== kbsSeqRef.current) return
          if (!r.ok) {
            if (r.needRebind) {
              setStatus({ bound: false }); setShowBind(true)
              panelBootCache.status = null
              panelBootCache.kbs = []
              panelBootCache.updatedAt = null
              panelBootCache.view = null
            }
            if (!background) setError(r.message)
            return
          }
          var list = r.knowledgeBases || []
          var now = new Date()
          setKbs(list); setUpdatedAt(now)
          panelBootCache.kbs = list
          panelBootCache.updatedAt = now
        }).catch(function (e) { if (seq === kbsSeqRef.current && !background) setError(msg(e)) })
          .then(function () { if (seq === kbsSeqRef.current && !background) setLoading(false) })
      }
    
      var forgetPrefetch = function () {
        if (prefetchTimerRef.current) { clearTimeout(prefetchTimerRef.current); prefetchTimerRef.current = null }
      }
      /** 预热预览引擎：只在即将用到它时有意义，失败不影响任何真实操作 */
      var warmViewer = function (item) {
        if (!item || item.isFolder || OPEN_URL_TYPES[item.mediaType] || item.mediaType === 9) return
        ensureViewer().catch(function () {})
      }
      /** 发一个读请求并把结果放进缓存；调用方不需要关心结果，失败时下次点击会自然重试 */
      var prefetchItem = function (item, kb) {
        if (!item || !item.mediaId) return
        if (item.isFolder) {
          if (kb) getMediaPage(kb.id, item.mediaId, false).catch(function () {})
          return
        }
        warmViewer(item)
        getMediaContent(item.mediaId).then(function (r) {
          if (r && r.ok && r.url) return ensureViewer()
        }).catch(function () {})
      }
      var prefetchKb = function (kb) {
        if (kb) getMediaPage(kb.id, '', false).catch(function () {})
      }
      var schedulePrefetch = function (fn, delay) {
        forgetPrefetch()
        prefetchTimerRef.current = setTimeout(function () {
          prefetchTimerRef.current = null
          fn()
        }, delay == null ? 60 : delay)
      }
      /** 列表出现后，按阅读顺序预热前 3 个非文件夹文件；鼠标悬停的项目会立即加入同一队列合并 */
      var warmList = function (list) {
        if (warmTimerRef.current) { clearTimeout(warmTimerRef.current); warmTimerRef.current = null }
        var targets = (list || []).filter(function (it) {
          return it && it.mediaId && !it.isFolder && !OPEN_URL_TYPES[it.mediaType]
        }).slice(0, 3)
        if (!targets.length) return
        warmTimerRef.current = setTimeout(function () {
          warmTimerRef.current = null
          targets.forEach(function (it) { prefetchItem(it) })
        }, 160)
      }
      React.useEffect(function () {
        return function () {
          if (prefetchTimerRef.current) clearTimeout(prefetchTimerRef.current)
          if (warmTimerRef.current) clearTimeout(warmTimerRef.current)
        }
      }, [])
    
      var loadMedia = function (kb, folderId, fresh, opts) {
        if (!kb) return
        var background = !!(opts && (opts.keepPreview || opts.background))
        var fid = folderId || ''
        var targetKey = kb.id + '\u0000' + fid
        var seq = ++listSeqRef.current
        if (fresh) invalidateReadCache()
        if (!background) {
          previewSeqRef.current++
          setPreview(null)
          setLoading(true)
          // 换到另一个库/目录：点下的同一拍就换成骨架，旧目录的列表不再僵在屏幕上
          if (listKeyRef.current !== targetKey) setItems([])
          setError('')
        }
        return getMediaPage(kb.id, fid, !!fresh).then(function (r) {
          if (seq !== listSeqRef.current) return
          if (!r || !r.ok) { if (!background) setError((r && r.message) || '列表加载失败'); return }
          var nextItems = r.items || []
          var nextPath = r.currentPath || []
          var now = new Date()
          listKeyRef.current = targetKey
          setItems(nextItems); setPath(nextPath); setUpdatedAt(now)
          panelBootCache.view = {
            kbId: kb.id, kb: kb, folderId: fid, path: nextPath, items: nextItems, updatedAt: now,
          }
          warmList(nextItems)
        }).catch(function (e) {
          if (seq === listSeqRef.current && !background) setError(msg(e))
        }).then(function () {
          if (seq === listSeqRef.current && !background) setLoading(false)
        })
      }
    
      React.useEffect(function () { refreshStatus() }, [])
      React.useEffect(function () {
        if (!(status && status.bound)) return
        // 重开面板时先用模块里的上次视图立刻显示，再在后台刷新，不回到转圈首屏。
        var v = panelBootCache.view
        var fid = path.length > 1 ? (path[path.length - 1].folderId || '') : ''
        if (v && curKb && v.kbId === curKb.id && String(v.folderId || '') === String(fid)) {
          loadMedia(curKb, fid, false, { background: true })
        }
        loadKbs(false, { background: kbs.length > 0 })
      }, [status && status.bound])
    
      /** 重新验证授权：给用户「点一下就知道还好不好用」的确定感 */
      var onVerify = function () {
        if (verifying) return
        setVerifying(true); setError('')
        return api('/verify', { method: 'POST' }).then(function (r) {
          if (r && r.ok) {
            setStatus(function (s) { return s ? Object.assign({}, s, { lastValidatedAt: r.lastValidatedAt }) : s })
            toast('授权正常')
            return
          }
          // 验证失败分两种：凭证真失效（要重新绑定），还是网络抖动（可以再试）
          if (r && r.error === 'auth') {
            setStatus(function (s) { return s ? Object.assign({}, s, { bound: false }) : s })
            setShowBind(true)
            setError((r && r.message) || '授权已失效，请重新绑定')
          } else {
            setError((r && r.message) || '验证没成功，稍后再试一次')
          }
        }).catch(function (e) { setError(msg(e)) })
          .then(function () { setVerifying(false) })
      }
    
      /**
       * 上传文件到当前知识库。
       * 产品上的三条硬规矩：
       *   1. 每个文件都单独回显状态（排队/上传中/成功/失败+原因），不能只给一个转圈
       *   2. 重名不静默覆盖（ima 本来也不支持覆盖），问一句再决定
       *   3. 传完自动刷新列表，用户立刻看得到结果
       */
      var doUpload = function (fileList) {
        if (!curKb) { toast('先选一个知识库'); return }
        var files = Array.prototype.slice.call(fileList || [])
        if (!files.length) return
    
        var jobs = files.map(function (f, idx) {
          return { id: String(Date.now()) + '-' + idx, name: f.name, size: f.size, state: 'reading', message: '' }
        })
        setUploads(function (prev) { return jobs.concat(prev).slice(0, 20) })
    
        var update = function (name, patch) {
          setUploads(function (prev) {
            return prev.map(function (u) { return u.name === name ? Object.assign({}, u, patch) : u })
          })
        }
    
        // 逐个读成 base64，再一次性提交（避免并发把宿主压垮）
        Promise.all(files.map(function (f) {
          return new Promise(function (resolve) {
            var fr = new FileReader()
            fr.onload = function () {
              var s = String(fr.result || '')
              var b64 = s.indexOf(',') >= 0 ? s.slice(s.indexOf(',') + 1) : s
              update(f.name, { state: 'uploading' })
              resolve({ name: f.name, data: b64 })
            }
            fr.onerror = function () {
              update(f.name, { state: 'failed', message: '读不到这个文件' })
              resolve(null)
            }
            fr.readAsDataURL(f)
          })
        })).then(function (loaded) {
          var payload = loaded.filter(Boolean)
          if (!payload.length) return
          return api('/upload?kb=' + encodeURIComponent(curKb.id) + '&folder=' + encodeURIComponent(curFolder || ''), {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ files: payload }),
          }).then(function (r) {
            var list = (r && r.results) || []
            list.forEach(function (x) {
              if (x.ok) update(x.name, { state: 'done', message: '已上传' })
              else if (x.error === 'duplicate') update(x.name, { state: 'dup', message: x.message })
              else update(x.name, { state: 'failed', message: x.message || '上传失败' })
            })
            // 有重名的，问用户要不要改名重传
            var dups = list.filter(function (x) { return x.error === 'duplicate' })
            dups.forEach(function (d) {
              var yes = window.confirm('知识库里已有同名文件「' + d.name + '」。\n\nima 不支持覆盖。\n确定 = 加时间戳后重新上传；取消 = 跳过这个文件。')
              if (!yes) return
              update(d.name, { state: 'uploading', message: '改名重传中…' })
              api('/upload?kb=' + encodeURIComponent(curKb.id) + '&folder=' + encodeURIComponent(curFolder || ''), {
                method: 'POST',
                headers: { 'content-type': 'application/json' },
                body: JSON.stringify({ files: payload.filter(function (p) { return p.name === d.name }), renameOnDuplicate: true }),
              }).then(function (r2) {
                var x2 = (r2 && r2.results && r2.results[0]) || {}
                if (x2.ok) update(d.name, { state: 'done', message: '已改名为 ' + x2.title })
                else update(d.name, { state: 'failed', message: x2.message || '重传失败' })
              }).catch(function (e) { update(d.name, { state: 'failed', message: msg(e) }) })
            })
            // 有成功的就刷新列表，让用户立刻看到文件
            if (list.some(function (x) { return x.ok })) {
              searchCacheRef.current.clear()
              invalidateReadCache()
              setTimeout(function () { loadMedia(curKb, curFolder) }, 600)
            }
          }).catch(function (e) {
            payload.forEach(function (p) { update(p.name, { state: 'failed', message: msg(e) }) })
          })
        })
      }
    
      /** 搜索：走宿主半的内容搜索，命中哪个知识库就记下来，点进去能跳到对应库 */
      var runSearch = function (q) {
        var kw = String(q || '').trim()
        if (!kw) { searchSeqRef.current++; setSearchResults([]); setSearchKb(''); setSearching(false); return }
        var seq = ++searchSeqRef.current
        if (searchAbortRef.current) { try { searchAbortRef.current.abort() } catch (e) {} searchAbortRef.current = null }
        var hit = searchCacheRef.current.get(kw)
        if (hit && Date.now() - hit.at < 15000) {
          setSearchResults(hit.list); setSearchKb(''); setError(''); setSearching(false)
          return Promise.resolve(hit.list)
        }
        var ctrl = typeof AbortController === 'function' ? new AbortController() : null
        searchAbortRef.current = ctrl
        setSearching(true); setError('')
        return api('/search?q=' + encodeURIComponent(kw) + '&limit=30', ctrl ? { signal: ctrl.signal } : undefined).then(function (r) {
          if (seq !== searchSeqRef.current) return
          if (!r || !r.ok) { setError((r && r.message) || '搜索没成功，稍后再试'); setSearchResults([]); return }
          var list = (r.results || []).map(function (x) {
            return {
              mediaId: x.mediaId,
              title: x.title,
              mediaType: x.typeCode != null ? x.typeCode : x.mediaType,
              typeLabel: x.type || x.typeLabel || '',
              kbId: x.knowledgeBaseId || x.kbId || '',
              kbName: x.knowledgeBase || x.kbName || '',
              highlight: x.highlight || '',
            }
          })
          searchCacheRef.current.set(kw, { at: Date.now(), list: list })
          while (searchCacheRef.current.size > 30) {
            searchCacheRef.current.delete(searchCacheRef.current.keys().next().value)
          }
          setSearchResults(list)
        }).catch(function (e) {
          if (seq !== searchSeqRef.current || (e && (e.name === 'AbortError' || e.code === 20))) return
          setError(msg(e))
        }).then(function () {
          if (seq === searchSeqRef.current) {
            setSearching(false)
            if (searchAbortRef.current === ctrl) searchAbortRef.current = null
          }
        })
      }
    
      // 输入防抖：仍然在停下来 300ms 后发请求；换词时旧请求立刻中止，迟到结果不覆盖新词。
      React.useEffect(function () {
        if (!query.trim()) {
          searchSeqRef.current++
          if (searchAbortRef.current) { try { searchAbortRef.current.abort() } catch (e) {} searchAbortRef.current = null }
          setSearchResults([]); setSearchKb(''); setSearching(false)
          return
        }
        var t = setTimeout(function () { runSearch(query) }, 300)
        return function () {
          clearTimeout(t)
          searchSeqRef.current++
          if (searchAbortRef.current) { try { searchAbortRef.current.abort() } catch (e) {} searchAbortRef.current = null }
        }
      }, [query])
    
      /**
       * 从搜索结果打开一条：别的知识库里的文件要先切库再进预览，
       * 否则预览拿到的 mediaId 和当前列表对不上，用户会以为「点了没反应」。
       */
      var openSearchHit = function (hit) {
        var targetKb = null
        if (hit.kbId && (!curKb || curKb.id !== hit.kbId)) {
          targetKb = kbs.filter(function (k) { return k.id === hit.kbId })[0] || { id: hit.kbId, name: hit.kbName }
          setCurKb(targetKb)
        }
        var item = {
          mediaId: hit.mediaId,
          title: hit.title,
          mediaType: hit.mediaType,
          typeLabel: hit.typeLabel,
          isFolder: false,
        }
        // 先进预览，再把列表补上，保证「返回列表」有内容可回
        if (targetKb) loadMedia(targetKb, '')
        onItemClick(item, query)
      }
      var closePreview = function () {
        previewSeqRef.current++
        setPreview(null)
      }
    
      // ── 快捷键：Ctrl/Cmd+K 聚焦搜索，Esc 退出搜索/预览 ──
      React.useEffect(function () {
        var onKey = function (e) {
          var mod = e.ctrlKey || e.metaKey
          if (mod && (e.key === 'k' || e.key === 'K')) {
            e.preventDefault()
            if (searchRef.current) { searchRef.current.focus(); searchRef.current.select() }
            return
          }
          if (e.key === 'Escape') {
            var tag = (document.activeElement && document.activeElement.tagName) || ''
            if (query) {
              // 先清搜索（最轻的一步），再试关预览
              setQuery('')
              if (tag === 'INPUT') document.activeElement.blur()
              return
            }
            if (preview) { closePreview(); return }
          }
        }
        window.addEventListener('keydown', onKey)
        return function () { window.removeEventListener('keydown', onKey) }
      }, [query, preview])
    
      // 预览打开、且有关键词时，把第一处命中滚到视野内
      React.useEffect(function () {
        if (preview || !query) return
        var t = setTimeout(function () {
          var box = preRef.current
          if (!box) return
          var first = box.querySelector('.dsh-ima-hit')
          if (first && first.scrollIntoView) first.scrollIntoView({ block: 'center', behavior: 'smooth' })
        }, 120)
        return function () { clearTimeout(t) }
      }, [preview, query])
    
      // 授权浮窗：点外部关闭
      // ⚠️ 所有 useEffect 必须写在组件顶部、任何 return 之前。
      //    写成"条件渲染之后的 useEffect"会导致 Hook 数量随渲染变化 → React error #310。
      React.useEffect(function () {
        if (!authOpen) return
        var onDoc = function (e) {
          var box = rootRef.current && rootRef.current.querySelector('.dsh-ima-authpop')
          var btn = rootRef.current && rootRef.current.querySelector('.dsh-ima-authbtn')
          if ((box && box.contains(e.target)) || (btn && btn.contains(e.target))) return
          setAuthOpen(false)
        }
        document.addEventListener('mousedown', onDoc)
        return function () { document.removeEventListener('mousedown', onDoc) }
      }, [authOpen])
    
      var onBind = function (clientId, apiKey) {
        setError('')
        return api('/bind', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ clientId: clientId, apiKey: apiKey }),
        }).then(function (r) {
          if (r.ok) {
            setShowBind(false)
            searchCacheRef.current.clear()
            invalidateReadCache()
            panelBootCache.view = null
            panelBootCache.kbs = []
            panelBootCache.updatedAt = null
            return refreshStatus().then(function () { return loadKbs() }).then(function () { return true })
          }
          setError(r.message)
          return false
        }).catch(function (e) { setError(msg(e)); return false })
      }
    
      var onUnbind = function () {
        if (!confirmUnbind) {
          setConfirmUnbind(true)
          setTimeout(function () { setConfirmUnbind(false) }, 4000)
          return
        }
        setConfirmUnbind(false)
        setError('')
        searchCacheRef.current.clear()
        invalidateReadCache()
        listSeqRef.current++; previewSeqRef.current++
        return api('/unbind', { method: 'POST' }).then(function (r) {
          if (!r || !r.ok) { setError((r && r.message) || '解绑失败，请重试'); return }
          toast('已解绑')
          return refreshStatus()
        }).then(function () {
          setKbs([]); setCurKb(null); setItems([]); setPath([]); setPreview(null)
        }).catch(function (e) { setError(msg(e)) })
      }
    
      /** 网页 / 微信文章：不进详情页，直接在新窗口打开原始链接 */
      var openOriginal = function (item) {
        setLoading(true); setError('')
        return getMediaContent(item.mediaId).then(function (r) {
          if (r.ok && r.url) {
            try { window.open(r.url, '_blank', 'noopener') } catch (e) {}
            return
          }
          setError((r && r.message) || '没能取到这个网页的原始链接')
        }).catch(function (e) { setError(msg(e)) })
          .then(function () { setLoading(false) })
      }
    
      var onItemClick = function (item, hitText) {
        if (item.isFolder) { loadMedia(curKb, item.mediaId); return }
        // 这两类本质是链接，给个详情页反而多一层，直接跳原站更合理
        if (OPEN_URL_TYPES[item.mediaType]) { openOriginal(item); return }
        var seq = ++previewSeqRef.current
        setLoading(true); setError(''); setRawMode(false)
        setPreviewRevealed(false)
        // 点下的同一拍就进入预览骨架；正文在途时给明确反馈，列表不再像点了没反应
        setPreview({
          mediaId: item.mediaId,
          title: item.title || '加载中…',
          mediaType: item.mediaType,
          url: '', content: '', noteId: '', bytes: 0, truncated: false,
          reason: '', binary: false, hitText: hitText || '', pending: true,
        })
        return getMediaContent(item.mediaId).then(function (r) {
          if (seq !== previewSeqRef.current) return
          if (!r || !r.ok) { setPreview(null); setError((r && r.message) || '打开失败'); return }
          setPreview({
            mediaId: item.mediaId,
            title: item.title,
            mediaType: r.mediaType,
            url: r.url || '',
            content: r.content || '',
            noteId: r.noteId || '',
            bytes: r.bytes,
            truncated: r.truncated,
            reason: r.reason,
            binary: !!r.binary,
            // 从搜索命中进来的，记住关键词，正文里高亮 + 自动滚到第一处
            hitText: hitText || '',
          })
          // 此时正文已在手（或刚回来），但画面先让给骨架：本帧提交完，下一帧再挂 ViewerBox。
          // 这样点击事件本身不再承担 Markdown / ViewerBox 的大块同步工作。
          var reveal = function () {
            if (seq === previewSeqRef.current) setPreviewRevealed(true)
          }
          try {
            requestAnimationFrame(function () { setTimeout(reveal, 0) })
          } catch (e) { setTimeout(reveal, 16) }
        }).catch(function (e) {
          if (seq !== previewSeqRef.current) return
          setPreview(null); setError(msg(e))
        }).then(function () {
          if (seq === previewSeqRef.current) setLoading(false)
        })
      }
    
      var goCrumb = function (idx) {
        var p = path[idx]
        loadMedia(curKb, p && p.folderId ? p.folderId : '')
      }
      var refText = function (item) {
        return '请读取我 ima 知识库中的文件：' + item.title + '（media_id: ' + item.mediaId + '）'
      }
    
      var toggleSec = function (key) {
        var n = {}
        for (var k in secOpen) n[k] = secOpen[k]
        n[key] = !n[key]
        setSecOpen(n)
      }
      /** 左侧分组：对齐 ima 自己的「个人知识库 / 共享知识库」折叠分组 */
      var renderSection = function (key, title, list) {
        if (!list.length) return null
        var open = secOpen[key] !== false
        return h('div', { key: key, className: 'dsh-ima-kbsec' },
          h('div', {
            className: 'dsh-ima-kbsec-h',
            onClick: function () { toggleSec(key) },
          },
            h('span', { className: 'dsh-ima-chev' + (open ? '' : ' dsh-ima-chev-off') }, h(ChevGlyph)),
            h('span', { className: 'dsh-ima-kbsec-t' }, title),
            h('span', { className: 'dsh-ima-spacer' }),
            h('button', {
              className: 'dsh-ima-kbsec-add',
              title: '在 ima 里新建知识库（打开 ima 网页版）',
              onClick: function (e) {
                e.stopPropagation()
                try { window.open('https://ima.qq.com', '_blank', 'noopener') } catch (err) {}
              },
            }, '+'),
          ),
          open ? list.map(function (kb) {
            return h('div', {
              key: kb.id,
              className: 'dsh-ima-kb' + (curKb && curKb.id === kb.id ? ' dsh-ima-kb-on' : ''),
              title: (kb.description ? kb.description + '\n' : '') + (kb.contentCount || 0) + ' 个内容',
              onMouseEnter: function () { schedulePrefetch(function () { prefetchKb(kb) }) },
              onMouseLeave: forgetPrefetch,
              onPointerDown: function () { forgetPrefetch(); prefetchKb(kb) },
              onClick: function () { setCurKb(kb); loadMedia(kb, '') },
            },
              h(KbIcon, { size: 18 }),
              h('span', { className: 'dsh-ima-kb-name' }, kb.name),
            )
          }) : null,
        )
      }
    
      // ── 未绑定 ──
      if (!status) {
        // 首次打开时授权状态还没回来，先给一个明确的加载画面，不闪一下「尚未绑定」。
        return h('div', { className: 'dsh-ima-root' },
          h('div', { className: 'dsh-ima-head' }, h('span', { className: 'dsh-ima-title' }, '我的 ima 知识库')),
          h('div', { className: 'dsh-ima-body' },
            h('div', { className: 'dsh-ima-center' },
              h('div', { className: 'dsh-ima-empty' },
                h('span', { className: 'dsh-ima-spin' }),
                h('div', { className: 'dsh-ima-note', style: { marginTop: '10px' } }, '正在连接 ima…'),
              ),
            ),
          ),
        )
      }
      if (!status.bound) {
        return h('div', { className: 'dsh-ima-root' },
          h('div', { className: 'dsh-ima-head' }, h('span', { className: 'dsh-ima-title' }, '我的 ima 知识库')),
          h('div', { className: 'dsh-ima-body' },
            h('div', { className: 'dsh-ima-center' },
              showBind
                ? h(BindDialog, {
                    onBind: onBind,
                    error: error,
                    active: panelActive,
                    onCancel: function () { setShowBind(false); setError('') },
                    onBound: function () { setShowBind(false); setError(''); searchCacheRef.current.clear(); invalidateReadCache(); refreshStatus().then(function () { return loadKbs() }) },
                  })
                : h('div', { className: 'dsh-ima-empty' },
                    h('div', { style: { marginBottom: '8px' } }, '尚未绑定 ima 账号'),
                    h('div', { className: 'dsh-ima-note', style: { marginBottom: '16px' } }, '绑定后即可浏览知识库，并让 agent 直接调用其中的文件'),
                    h('button', { className: 'dsh-ima-btn dsh-ima-btn-p', onClick: function () { setShowBind(true) } }, '立即绑定'),
                  ),
            ),
          ),
        )
      }
    
      var curFolder = path.length > 1 ? path[path.length - 1].folderId : ''
    
      /**
       * 排序后的列表。
       * 注意：ima 的 OpenAPI 目前不返回任何时间字段，所以【不做按时间排序】，
       * 也不显示假的「最近更新」—— 只提供名称 / 类型两种真实可排序的维度。
       * 文件夹永远排在最前，这是所有文件管理器的共识，不符合会让人找不到东西。
       */
      var sortedItems = (function () {
        var arr = items.slice()
        arr.sort(function (a, b) {
          if (!!a.isFolder !== !!b.isFolder) return a.isFolder ? -1 : 1
          if (sortBy === 'type') {
            var ta = String(a.typeLabel || '')
            var tb = String(b.typeLabel || '')
            if (ta !== tb) return ta < tb ? -1 : 1
          }
          return String(a.title || '').localeCompare(String(b.title || ''), 'zh-CN')
        })
        return arr
      })()
    
      // ── 预览区 ──
      var previewBody = null
      // 搜索框有内容时主区域显示搜索结果，预览不展示；此时别为隐藏的预览做整套重排和 Markdown 渲染。
      var searchActive = !!query.trim()
      // 正文是否是「被 ima 展平过的笔记」：接口只回一个 content 字符串，
      // 段落边界在 ima 那侧就没了，这里按锚点尽力还原（详见 beautifyNoteText 的注释）
      var isFlatText = !!(preview && previewRevealed && !searchActive && !preview.url && preview.content)
      var prettyText = ''
      if (isFlatText) prettyText = beautifyNoteText(preview.content, preview.title)
      var textChanged = isFlatText && prettyText !== String(preview.content)
      var prettyTextForHit = isFlatText ? prettyText : ''
    
      if (preview && !searchActive) {
        // 注意：不能再判断 window.__DSH_IMA_VIEWER__ 是否已加载 ——
        // 引擎现在是按需加载的，首屏一定还不在。交给 ViewerBox 自己去拉。
        if (preview.pending || !previewRevealed) {
          previewBody = h('div', { className: 'dsh-ima-pvskel', role: 'status', 'aria-live': 'polite' },
            h('div', { className: 'dsh-ima-pvhead' },
              h('span', { className: 'dsh-ima-spin' }),
              h('span', null, '正在打开…'),
            ),
            [48, 92, 84, 96, 73, 88, 56].map(function (w, i) {
              return h('div', { key: i, className: 'dsh-ima-pvbar', style: { width: w + '%' } })
            }),
          )
        } else if (preview.url) {
          // 有直链就让预览引擎处理（COS 带 ACAO:*，浏览器可直接取）
          // ⚠️ 必须传带扩展名的文件名：ima 的标题常常没有扩展名，
          //    引擎认不出格式就会显示"不支持预览"（播客/录音就是栽在这）
          // 非二进制、未截断的正文接口已经一起返回；直接把它交给预览引擎，
          // 不再从 COS 下载同一份内容。完整文件/二进制仍走原直链。
          var inlineContent = (!preview.binary && !preview.truncated && preview.content) ? preview.content : ''
          previewBody = h(ViewerBox, {
            key: 'viewer-' + (preview.mediaId || preview.title),
            source: preview.url,
            content: inlineContent,
            fileName: fileNameFor(preview.title, preview.url, preview.mediaType),
            onError: function () { /* 引擎自己会显示错误态 */ },
          })
        } else if (preview.content) {
          previewBody = h('div', { style: { display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 } },
            // 高亮词：优先用搜索命中时带进来的关键词，否则用当前搜索框
            h('div', { className: 'dsh-ima-pre', ref: preRef },
              (function () {
                HIT_TEXT = (preview.hitText || query || '').trim()
                try { return renderMarkdown(rawMode ? preview.content : prettyText) }
                finally { HIT_TEXT = '' }
              })(),
              textChanged
                ? h('div', { className: 'dsh-ima-rawhint' },
                    rawMode
                      ? '↑ 这是 ima 接口返回的原文（未做任何处理）。'
                      : '↑ 段落是按标点、序号、「发言人 + 时间戳」等可见锚点还原的，仅供阅读。',
                    'ima 的笔记接口只返回一段已展平的纯文本，原始段落结构在 ima 服务端就丢失了，'
                    + '插件无法无损还原，原文一个字都没有改动。',
                  )
                : null,
            ),
          )
        } else {
          previewBody = h('div', { className: 'dsh-ima-note', style: { marginTop: '12px' } },
            preview.reason || '这个文件没有办法内联预览，点右上角下载原文件。')
        }
      }
    
      // ── 授权状态：收进右上角一个图标，点开才浮窗 ──────────
      // 设计原则：状态好的时候不该占用视线。所以常驻的只有一个小图标（绿点正常/黄点该看看），
      //          具体「多久前验证过」和「重新验证」放进浮窗，用户想看才看。
      //          ima 接口不返回过期时间，浮窗里只说「已验证」，绝不说「有效期至 X」。
      var authInfo = (function () {
        if (!status || !status.bound) return null
        var validated = status.lastValidatedAt ? new Date(status.lastValidatedAt) : null
        var ageMs = validated ? (Date.now() - validated.getTime()) : Infinity
        var ageMin = Math.floor(ageMs / 60000)
        var ageTxt = !validated ? '还没验证过'
          : ageMin < 1 ? '刚刚验证过'
            : ageMin < 60 ? ageMin + ' 分钟前验证过'
              : Math.floor(ageMin / 60) < 24 ? Math.floor(ageMin / 60) + ' 小时前验证过'
                : Math.floor(ageMin / 1440) + ' 天前验证过'
        return {
          ageTxt: ageTxt,
          stale: ageMs > 7 * 86400000,   // 超过 7 天没验证 → 黄点
        }
      })()
    
      // 点浮窗外部关闭
      // ⚠️ 这个 useEffect 必须留在组件顶部、所有早退（if (!status.bound) return）之前。
      //    之前它写在第 1394 行那个早退之后，导致「未绑定 → 绑定成功」时 Hook 数量从 N 变 N+1，
      //    React 直接抛 error #310（Rendered more hooks than during the previous render）。
    
      var authPopover = authOpen && authInfo
        ? h('div', { className: 'dsh-ima-authpop' },
            h('div', { className: 'dsh-ima-authpop-row' },
              h('span', { className: 'dsh-ima-dot' + (authInfo.stale ? ' dsh-ima-dot-warn' : '') }),
              h('span', { style: { fontWeight: 500 } }, '授权正常'),
            ),
            h('div', { className: 'dsh-ima-authpop-note' }, authInfo.ageTxt),
            h('div', { className: 'dsh-ima-authpop-note' },
              'ima 不提供有效期信息，这里只报最近一次验证成功的时间。'),
            authInfo.stale
              ? h('div', { className: 'dsh-ima-authpop-warn' }, '较久没验证了，建议点下面确认一次。')
              : null,
            h('div', { style: { display: 'flex', gap: '8px', marginTop: '10px' } },
              h('button', {
                className: 'dsh-ima-btn',
                disabled: verifying,
                onClick: onVerify,
              }, verifying ? '验证中…' : '重新验证'),
            ),
          )
        : null
    
      // ── 搜索框 ──
      var searchBar = h('div', { className: 'dsh-ima-search' },
        h(DshIcon, { name: 'search-outline', size: 14 }),
        h('input', {
          ref: searchRef,
          value: query,
          placeholder: curKb ? '在全部知识库里搜内容…' : '搜索全部知识库里的内容…',
          onChange: function (e) { setQuery(e.target.value) },
          onKeyDown: function (e) {
            if (e.key === 'Escape') { setQuery(''); e.currentTarget.blur() }
          },
          'aria-label': '搜索知识库内容',
        }),
        query
          ? h('button', { className: 'dsh-ima-ibtn', style: { width: '20px', height: '20px' }, title: '清空搜索', onClick: function () { setQuery(''); if (searchRef.current) searchRef.current.focus() } }, h(DshIcon, { name: 'close-outline', size: 12 }))
          : h('span', { className: 'dsh-ima-kbd' }, 'Ctrl K'),
      )
    
      // ── 搜索结果区 ──
      var searchArea = (function () {
        if (!searchActive) return null
        if (searching) {
          return h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column' } },
            searchBar,
            h('div', { className: 'dsh-ima-emptybox' },
              h('div', { className: 'dsh-ima-empty-t' }, '正在搜索…'),
              h('div', { className: 'dsh-ima-empty-d' }, '在 ' + (kbs.length || '全部') + ' 个知识库里检索正文，通常一两秒'),
            ),
          )
        }
        if (!searchResults.length) {
          return h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column' } },
            searchBar,
            h('div', { className: 'dsh-ima-emptybox' },
              h('div', { className: 'dsh-ima-empty-ico' }, h(DshIcon, { name: 'search-outline', size: 28 })),
              h('div', { className: 'dsh-ima-empty-t' }, '没搜到「' + query.trim() + '」'),
              h('div', { className: 'dsh-ima-empty-d' },
                '换个更短的关键词试试，比如只搜人名或一个词。ima 只开放了已收藏内容的搜索，订阅类知识库搜不到。'),
              h('button', { className: 'dsh-ima-btn', onClick: function () { setQuery('') } }, '清空搜索'),
            ),
          )
        }
        return h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 } },
          searchBar,
          h('div', { className: 'dsh-ima-crumb' },
            h('span', null, '搜到 ' + searchResults.length + ' 条'),
            h('span', { className: 'dsh-ima-spacer' }),
            h('button', { className: 'dsh-ima-btn', onClick: function () { setQuery('') } }, '退出搜索'),
          ),
          // 先按知识库分组，回答「我要的东西在哪个库」——这是用户最想先知道的事
          (function () {
            var groups = {}
            searchResults.forEach(function (r) {
              var k = r.kbName || '未知知识库'
              if (!groups[k]) groups[k] = []
              groups[k].push(r)
            })
            return Object.keys(groups).map(function (kname) {
              return h('div', { key: 'g-' + kname, style: { marginBottom: '10px' } },
                h('div', { style: { fontSize: '.88em', color: 'var(--dsw-alias-label-tertiary,#999)', padding: '4px 0 6px' } },
                  kname + ' · ' + groups[kname].length + ' 条'),
                groups[kname].map(function (hit) {
                  return h('div', {
                    key: hit.mediaId,
                    className: 'dsh-ima-item',
                    title: '点击打开并定位到命中处',
                    onClick: function () { openSearchHit(hit) },
                  },
                    h(FileTypeIcon, { title: hit.title, type: hit.mediaType, size: 18 }),
                    h('span', { className: 'dsh-ima-item-t' }, hit.title),
                    h('span', { className: 'dsh-ima-stamp' }, hit.typeLabel || ''),
                  )
                }),
              )
            })
          })(),
        )
      })()
    
      return h('div', {
        className: 'dsh-ima-root',
        ref: rootRef,
        // 拖拽上传：落在整个面板上都能接，但必须选了知识库才允许
        onDragOver: function (e) {
          if (!curKb) return
          if (!e.dataTransfer || Array.prototype.indexOf.call(e.dataTransfer.types || [], 'Files') < 0) return
          e.preventDefault()
          if (!dragOver) setDragOver(true)
        },
        onDragLeave: function (e) {
          // 只有真的离开面板才收起，避免掠过子元素时闪烁
          if (rootRef.current && rootRef.current.contains(e.relatedTarget)) return
          setDragOver(false)
        },
        onDrop: function (e) {
          if (!curKb) return
          e.preventDefault()
          setDragOver(false)
          if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) doUpload(e.dataTransfer.files)
        },
        style: { position: 'relative' },
      },
        h('div', { className: 'dsh-ima-drop' + (dragOver ? ' dsh-ima-drop-on' : '') }, '松手即可上传到「' + (curKb ? curKb.name : '') + '」'),
        h('div', { className: 'dsh-ima-head' },
          h('span', { className: 'dsh-ima-title' }, '我的 ima 知识库'),
          h('span', { className: 'dsh-ima-badge' }, '已绑定 ima 知识库'),
          h('span', { className: 'dsh-ima-spacer' }),
          updatedAt ? h('span', { className: 'dsh-ima-stamp', title: 'ima 不支持增量同步，这里显示上次从 ima 获取数据的时间' }, '更新于 ' + fmtTime(updatedAt)) : null,
          // 授权状态：一个小图标，点开看详情
          authInfo
            ? h('div', { className: 'dsh-ima-authwrap' },
                h('button', {
                  className: 'dsh-ima-authbtn' + (authOpen ? ' dsh-ima-authbtn-on' : ''),
                  title: '授权状态：' + authInfo.ageTxt + '（点击查看）',
                  'aria-label': '授权状态',
                  onClick: function () { setAuthOpen(!authOpen) },
                },
                  h('span', { className: 'dsh-ima-dot' + (authInfo.stale ? ' dsh-ima-dot-warn' : '') }),
                  h(DshIcon, { name: 'shield-outline', size: 15 }),
                ),
                authPopover,
              )
            : null,
          h('button', { className: 'dsh-ima-ibtn', onClick: function () { searchCacheRef.current.clear(); loadKbs(true) }, title: '重新获取知识库列表' }, h(RefreshIcon)),
          h('button', { className: 'dsh-ima-btn dsh-ima-btn-d', onClick: onUnbind }, confirmUnbind ? '再点一次确认' : '解绑'),
        ),
        // 错误：有背景条 + 图标 + 下一步，不再是一行裸红字
        error
          ? h('div', { className: 'dsh-ima-alert', role: 'alert' },
              h(DshIcon, { name: 'warning-outline', size: 15 }),
              h('div', { className: 'dsh-ima-alert-body' },
                h('div', null, error),
                h('div', { className: 'dsh-ima-alert-actions' },
                  h('button', {
                    className: 'dsh-ima-btn',
                    onClick: function () { setError(''); if (curKb) loadMedia(curKb, curFolder, true); else loadKbs(true) },
                  }, '重试'),
                  h('button', { className: 'dsh-ima-btn', onClick: function () { setError('') } }, '知道了'),
                ),
              ),
            )
          : null,
        // 刷新中：顶部一条 2px 不确定进度条，比转圈更能表达"在动"
        loading && items.length > 0 ? h('div', { className: 'dsh-ima-prog' }) : null,
        h('div', { className: 'dsh-ima-body' },
          h('div', { className: 'dsh-ima-kbs' },
            kbs.length === 0 && !loading
              ? h('div', { className: 'dsh-ima-emptybox', style: { padding: '20px 8px' } },
                  h('div', { className: 'dsh-ima-empty-t' }, loading ? '加载中…' : '还没有知识库'),
                  h('div', { className: 'dsh-ima-empty-d' }, '去 ima 建一个，回来点右上角刷新'),
                  h('button', {
                    className: 'dsh-ima-btn dsh-ima-btn-p',
                    style: { marginTop: '8px' },
                    onClick: function () { try { window.open('https://ima.qq.com', '_blank', 'noopener') } catch (e) {} },
                  }, '去 ima 新建'),
                )
              : null,
            renderSection('mine', '个人知识库', kbs.filter(function (k) { return k.baseType !== '共享知识库' })),
            renderSection('shared', '共享知识库', kbs.filter(function (k) { return k.baseType === '共享知识库' })),
          ),
          h('div', { className: 'dsh-ima-main' },
            searchArea ? searchArea
              : !curKb
                ? h('div', { style: { display: 'flex', flexDirection: 'column', flex: 1 } },
                    searchBar,
                    h('div', { className: 'dsh-ima-emptybox' },
                      h('div', { className: 'dsh-ima-empty-ico' }, h(DshIcon, { name: 'database-outline', size: 30 })),
                      h('div', { className: 'dsh-ima-empty-t' }, '选一个知识库开始浏览'),
                      h('div', { className: 'dsh-ima-empty-d' }, '左侧点任意一个库；不知道东西在哪个库，就在上面搜一句。'),
                    ),
                  )
                : [
                    h('div', { key: 'crumb', className: 'dsh-ima-crumb' },
                      h('a', { onClick: function () { goCrumb(0) } }, curKb.name),
                      path.slice(1).map(function (p, i) {
                        return h('span', { key: p.folderId || i, style: { flexShrink: 0 } }, ' / ',
                          h('a', { onClick: function () { goCrumb(i + 1) } }, p.name))
                      }),
                      h('span', { className: 'dsh-ima-spacer' }),
                      // 上传：点按钮选文件，或者直接把文件拖到面板里
                      h('div', { className: 'dsh-ima-up' },
                        h('input', {
                          ref: fileRef,
                          type: 'file',
                          multiple: true,
                          style: { display: 'none' },
                          onChange: function (e) { doUpload(e.target.files); e.target.value = '' },
                        }),
                        h('button', {
                          className: 'dsh-ima-btn dsh-ima-btn-p',
                          title: '上传本机文件到这个知识库，也可以直接把文件拖进面板',
                          onClick: function () { if (fileRef.current) fileRef.current.click() },
                        }, h(DshIcon, { name: 'plus-outline', size: 14 }), '上传'),
                      ),
                      // 排序：只给真实的两个维度（ima 不返回时间，就不做「最近更新」）
                      h('div', { className: 'dsh-ima-sort' },
                        h('button', {
                          className: 'dsh-ima-sortbtn' + (sortBy === 'name' ? ' dsh-ima-sortbtn-on' : ''),
                          title: '按名称排序（文件夹始终在最前）',
                          onClick: function () { setSortBy('name') },
                        }, '名称'),
                        h('button', {
                          className: 'dsh-ima-sortbtn' + (sortBy === 'type' ? ' dsh-ima-sortbtn-on' : ''),
                          title: '按文件类型排序（PDF / Word / 图片…）',
                          onClick: function () { setSortBy('type') },
                        }, '类型'),
                      ),
                      h('button', { className: 'dsh-ima-ibtn', onClick: function () { loadMedia(curKb, curFolder, true) }, title: '重新获取文件列表' }, h(RefreshIcon, { size: 14 })),
                    ),
                    h('div', { key: 'sb' }, searchBar),
                    // 上传进度：每个文件一行，成功/失败/重名都说清楚
                    uploads.length
                      ? h('div', { className: 'dsh-ima-uplist dsh-ima-pane-in' },
                          uploads.slice(0, 5).map(function (u, i) {
                            var busy = u.state === 'uploading' || u.state === 'reading'
                            return h('div', {
                              // key 用稳定的 id：同名文件重传时不会整行重挂载、动画被重置
                              key: u.id || (u.name + i),
                              className: 'dsh-ima-uprow' +
                                (u.state === 'done' ? ' dsh-ima-uprow-ok' : '') +
                                (u.state === 'failed' ? ' dsh-ima-uprow-bad' : '') +
                                (busy ? ' dsh-ima-uprow-busy' : ''),
                            },
                              busy
                                ? h('span', { className: 'dsh-ima-spin' })
                                : h(DshIcon, {
                                    name: u.state === 'done' ? 'check-circle-outline'
                                      : u.state === 'failed' ? 'warning-outline'
                                        : 'info-outline',
                                    size: 14,
                                  }),
                              h('span', { className: 'dsh-ima-uprow-name' }, u.name),
                              h('span', { className: 'dsh-ima-stamp' },
                                u.state === 'reading' ? '准备中…'
                                  : u.state === 'uploading' ? '上传中…'
                                    : u.state === 'dup' ? '重名'
                                      : u.message || ''),
                            )
                          }),
                          uploads.length > 5 ? h('div', { className: 'dsh-ima-stamp' }, '…还有 ' + (uploads.length - 5) + ' 个更早的记录') : null,
                          h('button', {
                            className: 'dsh-ima-link',
                            style: { alignSelf: 'flex-end' },
                            onClick: function () { setUploads([]) },
                          }, '清空记录'),
                        )
                      : null,
                    preview
                      ? h('div', { key: 'pv-' + (preview.mediaId || preview.title), className: 'dsh-ima-pane-in', style: { display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 } },
                          h('div', { className: 'dsh-ima-crumb' },
                            h('button', { className: 'dsh-ima-btn', onClick: closePreview, title: '返回列表（Esc）' }, '返回列表'),
                            h('span', { style: { flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontWeight: 500, minWidth: 0 } }, preview.title),
                            // 只有「确实重排过」才给对照开关，没事不加按钮
                            textChanged
                              ? h('button', {
                                  className: 'dsh-ima-btn',
                                  title: '在「尽力还原的排版」和「ima 返回的原始文本」之间切换，便于核对',
                                  onClick: function () { setRawMode(!rawMode) },
                                }, rawMode ? '恢复排版' : '看原文')
                              : null,
                            preview.url ? h('a', { className: 'dsh-ima-btn', href: preview.url, target: '_blank', rel: 'noreferrer' }, '下载') : null,
                            h('button', { className: 'dsh-ima-btn', onClick: function () { copyText(preview.title) } }, '复制名称'),
                            // 主操作放最后、用主色实心，最显眼
                            h('button', {
                              className: 'dsh-ima-btn dsh-ima-btn-p',
                              title: '把它交给对话里的 agent 读取',
                              onClick: function () { sendToConversation('请读取我 ima 知识库中的文件：' + preview.title) },
                            }, h(QuoteGlyph), '引用到对话'),
                          ),
                          previewBody,
                          preview.truncated ? h('div', { className: 'dsh-ima-stamp', style: { marginTop: '8px' } }, '（内容过长，已截断）') : null,
                        )
                      : loading && items.length === 0
                        // 首次加载：骨架屏（与真实行同高，加载完不跳动）
                        ? h('div', { key: 'l' },
                            [0, 1, 2, 3, 4, 5].map(function (n) {
                              return h('div', { key: n, className: 'dsh-ima-skel' },
                                h('div', { className: 'dsh-ima-skel-ico' }),
                                h('div', { className: 'dsh-ima-skel-bar', style: { maxWidth: (120 + (n * 37) % 160) + 'px' } }),
                              )
                            }),
                          )
                        : items.length === 0
                          ? h('div', { key: 'e', className: 'dsh-ima-emptybox' },
                              h('div', { className: 'dsh-ima-empty-ico' }, h(DshIcon, { name: 'folder-open-outline', size: 30 })),
                              h('div', { className: 'dsh-ima-empty-t' }, '这个目录还没有内容'),
                              h('div', { className: 'dsh-ima-empty-d' }, '去 ima 里往这个知识库上传文件，回来点右上角刷新即可。'),
                              h('div', { style: { display: 'flex', gap: '8px', marginTop: '10px' } },
                                h('button', {
                                  className: 'dsh-ima-btn dsh-ima-btn-p',
                                  onClick: function () { try { window.open('https://ima.qq.com', '_blank', 'noopener') } catch (e) {} },
                                }, '去 ima 上传'),
                                h('button', { className: 'dsh-ima-btn', onClick: function () { loadMedia(curKb, curFolder, true) } }, '刷新'),
                              ),
                            )
                          : sortedItems.map(function (it, idx) {
                          var isLink = !it.isFolder && !!OPEN_URL_TYPES[it.mediaType]
                          return h('div', {
                            key: it.mediaId,
                            className: 'dsh-ima-item',
                            // 进场级联：只让前 10 项排队出现，后面的直接显示，避免长列表显得慢
                            style: { '--i': Math.min(idx, 10) },
                            role: 'button',
                            tabIndex: 0,
                            title: (isLink ? '在新窗口打开原链接' : '点击预览') + ' · ' + (it.typeLabel || ''),
                            onClick: function () { onItemClick(it) },
                            onMouseEnter: function () { schedulePrefetch(function () { prefetchItem(it, curKb) }) },
                            onMouseLeave: forgetPrefetch,
                            onPointerDown: function () { forgetPrefetch(); prefetchItem(it, curKb) },
                            onKeyDown: function (e) {
                              if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onItemClick(it) }
                            },
                          },
                            it.isFolder ? h(MacFolderIcon, { size: 20 }) : h(FileTypeIcon, { title: it.title, type: it.mediaType, size: 22 }),
                            h('span', { className: 'dsh-ima-item-t' }, it.title),
                            // 最后更新时间：ima 的 OpenAPI 目前（2026-10-16）不返回任何时间字段，
                            // 这里只在拿得到的时候显示，拿不到就留空，绝不造假数据
                            it.updateTime ? h('span', { className: 'dsh-ima-item-y' }, fmtDate(it.updateTime)) : null,
                            it.isFolder
                              ? null
                              : h('span', { className: 'dsh-ima-act' },
                                  isLink
                                    ? h('button', {
                                        className: 'dsh-ima-actbtn dsh-ima-actbtn-p',
                                        title: '在新窗口打开原始链接',
                                        onClick: function (e) { e.stopPropagation(); openOriginal(it) },
                                      }, h(ExternalGlyph), '打开原文')
                                    : h('button', {
                                        className: 'dsh-ima-actbtn dsh-ima-actbtn-p',
                                        title: '把它交给对话里的 agent 读取',
                                        onClick: function (e) { e.stopPropagation(); sendToConversation(refText(it)) },
                                      }, h(QuoteGlyph), '引用到对话'),
                                  h('button', {
                                    className: 'dsh-ima-actbtn',
                                    title: '复制文件名',
                                    onClick: function (e) { e.stopPropagation(); copyText(it.title) },
                                  }, h(CopyGlyph), '复制名称'),
                                ),
                          )
                        }),
                ],
            ),
          ),
        )
    }
    
    /**
     * 把任意异常翻译成用户能看懂的一句话（浏览器半版本）。
     * 规则与宿主半 lib/user-error.js 保持一致：
     *   有中文且不含技术特征 → 直接用；命中已知类型 → 给该类型的动作；否则给兜底。
     * 技术细节（原始 message、错误码）绝不显示在界面上。
     */
    function errText(e, action) {
      var raw = String((e && e.message) || e || '')
      var code = (e && e.code) || ''
    
      // 已经是我们写好的中文提示
      var isHuman = /[\u4e00-\u9fff]/.test(raw) &&
        !/Error:|at \w+\.|undefined is not|Unexpected|JSON|stack|ENOENT|ECONN/i.test(raw)
      if (isHuman && raw.length <= 200) return raw
    
      var HINTS = [
        [/ENOTFOUND|EAI_AGAIN|getaddrinfo|network|fetch failed/i, '网络连不上。检查一下网络，然后重试。'],
        [/ECONNREFUSED/i, '连接被拒绝了。请重试；一直不行就重启一下 DSH。'],
        [/ETIMEDOUT|timeout|timed out/i, '等太久了没响应。检查网络后重试。'],
        [/ECONNRESET|socket hang up/i, '连接中断了。重试一次通常就好。'],
        [/auth|授权|凭证|token/i, 'ima 授权有问题，请重新绑定。'],
        [/permission|权限|220030/i, '这个内容 ima 不开放读取，换一个试试。'],
        [/not found|404/i, '找不到对应的内容，可能已经被移走了。'],
      ]
      for (var i = 0; i < HINTS.length; i++) {
        if (HINTS[i][0].test(raw) || (code && HINTS[i][0].test(String(code)))) return HINTS[i][1]
      }
      return (action || '操作') + '没成功。稍后再试一次；一直不行就重启一下 DSH。'
    }
    
    // ── 绑定弹窗 ─────────────────────────────────────────────
    /**
     * 把自动绑定的失败原因翻译成「人话 + 下一步」。
     *
     * 之前直接把底层 message 甩到界面上，用户看到的是
     *   Unexpected token 'o', "not found" is not valid JSON
     * 这种天书 —— 真实原因是调试端口被别的程序占着，跟 JSON 完全无关。
     * 失败时用户唯一关心的是「我现在该做什么」，所以每一类都给动作。
     */
    function friendlyAcquireError(code, raw) {
      var r = String(raw || '')
      // 端口被别的程序占用：这类继续重试也不会好，必须给替代路径
      if (code === 'portbusy' || /port.*被别的程序|not valid JSON|unexpected token/i.test(r)) {
        return '自动绑定失败：浏览器调试端口被别的程序占用了。\n办法：关掉多余的浏览器窗口后重试，或直接点下面的「手动填写」用备用方式绑定。'
      }
      // 浏览器没起来 / 找不到
      if (code === 'nodevtools' || code === 'nobrowser' || /调试端口没开|没能开启调试端口/i.test(r)) {
        return '自动绑定失败：没能启动浏览器。\n办法：确认装了 Chrome 或 Edge；若被安全软件拦了，改用手动填写。'
      }
      // 页面没开出来
      if (code === 'nopage' || /没能打开 ima 页面/i.test(r)) {
        return '自动绑定失败：浏览器开出来了，但没进到 ima 页面。\n办法：在弹出窗口里手动打开 ima.qq.com 登录，或改用手动填写。'
      }
      // 超时（用户可能没登录）
      if (code === 'timeout' || /超时|没有完成登录/i.test(r)) {
        return '这次没等到你登录，已取消。\n办法：再点一次「一键绑定」，在弹出的窗口里完成登录。'
      }
      // 兜底：保留原文，但补一句该怎么办
      return (r || '授权没完成') + '\n办法：可以重试一次，或改用手动填写。'
    }
    
    function parseCreds(text) {
      var s = String(text || '')
      if (!s.trim()) return {}
      var out = {}
      var cid = (s.match(/client[_\s-]?id["'\s:=]+([0-9a-fA-F]{32})/i) || [])[1] ||
                (s.match(/\b([0-9a-fA-F]{32})\b/) || [])[1]
      if (cid) out.clientId = cid
      var k = (s.match(/api[_\s-]?key["'\s:=]+([A-Za-z0-9+/=_-]{40,200})/i) || [])[1]
      if (!k) {
        var cands = (s.match(/[A-Za-z0-9+/=_-]{50,200}/g) || []).filter(function (c) { return c !== cid })
        cands.sort(function (a, b) { return b.length - a.length })
        if (cands.length) k = cands[0]
      }
      if (k) out.apiKey = k
      return out
    }
    
    function BindDialog(props) {
      // 默认直接进「粘贴绑定」页 —— 实测「一键绑定」在多数环境走不通
      // （浏览器调试端口被占、剪贴板读不到），与其让用户先撞墙再退回，
      // 不如一开始就给能走通的那条路。idle 页只作为"本机已有凭证"的快捷入口保留。
      var ms = React.useState('manual'); var mode = ms[0], setMode = ms[1]
      var ss = React.useState(''); var stepText = ss[0], setStepText = ss[1]
      var er = React.useState(''); var errMsg = er[0], setErrMsg = er[1]
      // 记录失败类型：决定要不要额外给一个"改用手动"的按钮
      var fk = React.useState(''); var failKind = fk[0], setFailKind = fk[1]
      // 整段粘贴的原文（保留在框里，让用户能看到自己粘了什么）
      var pr = React.useState(''); var pasteRaw = pr[0], setPasteRaw = pr[1]
      // 高级项：自动拆不出来时才展开手填
      var adv = React.useState(false); var showAdvanced = adv[0], setShowAdvanced = adv[1]
      var cs = React.useState(''); var clientId = cs[0], setClientId = cs[1]
      var ks = React.useState(''); var apiKey = ks[0], setApiKey = ks[1]
      var ls = React.useState(null); var local = ls[0], setLocal = ls[1]
      var bs = React.useState(false); var busy = bs[0], setBusy = bs[1]
    
      // 进来看一眼本机有没有现成凭证（有就直接收编，最省事）
      // 顺带确认宿主半是不是新版：旧版没有 acquire 接口，点了会白跑一趟
      var hs = React.useState(false); var hostStale = hs[0], setHostStale = hs[1]
      React.useEffect(function () {
        api('/status').then(function (s) {
          if (s && s.caps && s.caps.indexOf('acquire') === -1) setHostStale(true)
        }).catch(function () {})
        api('/detectLocal').then(function (r) {
          if (r && r.available && !r.alreadyBound) setLocal(r)
        }).catch(function () {})
      }, [])
    
      var finish = function () { props.onBound && props.onBound() }
    
      var adopt = function () {
        setBusy(true); setErrMsg('')
        api('/adoptLocal', { method: 'POST' }).then(function (r) {
          if (r && r.ok) { finish(); return }
          // 本机没现成凭证（或它失效了）→ 才去开浏览器自动授权
          setLocal(null)
          startAcquire()
        }).catch(function (e) {
          // 前端这一层也要兜住：网络层异常（请求根本没发出去）会说人话
          setErrMsg(errText(e, '自动绑定'))
          setMode('idle')
        })
          .then(function () { setBusy(false) })
      }
    
      /** 主路径：起浏览器自动取凭证 */
      var startAcquire = function () {
        setMode('acquiring'); setErrMsg(''); setStepText('正在打开浏览器…')
        api('/acquire', { method: 'POST' }).then(function (r) {
          if (r && r.ok) return
          // 宿主半没这个接口 → 多半是插件更新后 DSH 还没重启
          if (r && r.error === 'unknown_action') {
            setMode('pagewait')
            setErrMsg('检测到插件更新后 DSH 还没重启，本次先用备用方式。重启 DSH 后即可自动打开浏览器。')
            openImaPage()
            return
          }
          if (r && r.error === 'nobrowser') {
            setMode('pagewait')
            setErrMsg((r && r.message) || '这台电脑没装 Chrome/Edge，先用备用方式。')
            openImaPage()
            return
          }
          setMode('idle')
          setErrMsg((r && r.message) || '自动授权没能启动')
        }).catch(function (e) {
          // 请求本身失败也降级
          setMode('pagewait')
          setErrMsg('连不上本地服务，改用备用方式。')
          openImaPage()
        })
      }
    
      var openImaPage = function () {
        try { window.open('https://ima.qq.com/agent-interface', '_blank', 'noopener') } catch (e) {}
      }
    
      // 主按钮：永远先问后端「有没有现成凭证能用」。
      // 不看前端缓存的那个 local 状态 —— 否则用户点太快（detectLocal 还没回来）
      // 就会跳过收编、直接去开浏览器，白等一趟。
      var primary = function () {
        adopt()
      }
    
      // 授权中：轮询进度，成功就自动收工
      React.useEffect(function () {
        if (mode !== 'acquiring') return
        var stopped = false
        var timer = setInterval(function () {
          api('/acquireStatus').then(function (r) {
            if (stopped || !r) return
            if (r.message) setStepText(r.message)
            if (r.state === 'ok') { stopped = true; clearInterval(timer); finish() }
            else if (r.state === 'error') {
              stopped = true; clearInterval(timer)
              setMode('idle')
              setFailKind(r.code || '')
              setErrMsg(friendlyAcquireError(r.code, r.message))
            }
          }).catch(function () {})
        }, 1500)
        return function () { stopped = true; clearInterval(timer) }
      }, [mode])
    
      // ── 授权中 ──
      if (mode === 'acquiring') {
        return h('div', { className: 'dsh-ima-dlg' },
          h('h3', null, '正在打开浏览器…'),
          h('div', { className: 'dsh-ima-note', style: { marginTop: '10px' } },
            '我们会单独开一个浏览器窗口打开 ima 授权页。第一次打开可能要十几秒，请稍等。'),
    
          h('div', { className: 'dsh-ima-step' },
            h('span', { className: 'dsh-ima-stepno' }, '1'),
            h('div', null, '在弹出的窗口里登录 ima'),
          ),
          h('div', { className: 'dsh-ima-step' },
            h('span', { className: 'dsh-ima-stepno' }, '2'),
            h('div', null, '登完什么都不用做 —— 这里会自动绑定，并把那个窗口关掉'),
          ),
    
          h('div', { className: 'dsh-ima-waitbar', style: { marginTop: '18px' } },
            h('span', { className: 'dsh-ima-spin' }),
            h('span', null, stepText || '准备中…'),
          ),
    
          errMsg ? h('div', { className: 'dsh-ima-alert', style: { margin: '10px 0 0' }, role: 'alert' }, h(DshIcon, { name: 'warning-outline', size: 15 }), h('div', { className: 'dsh-ima-alert-body' }, errMsg)) : null,
    
          h('div', { className: 'dsh-ima-acts' },
            h('button', { className: 'dsh-ima-btn', onClick: props.onCancel }, '取消'),
            h('button', { className: 'dsh-ima-link', onClick: function () { setMode('manual') } }, '改用自己填'),
          ),
        )
      }
    
      // 备用方式：默认浏览器打开 ima 页面，用户复制，这里自动识别并绑定
      var credRef = React.useRef({ clientId: '', apiKey: '' })
      credRef.current = { clientId: clientId, apiKey: apiKey }
      var afs = React.useState(false); var autoFailed = afs[0], setAutoFailed = afs[1]
      var triedRef = React.useRef('')
    
      var tryClipboard = function () {
        if (busy || autoFailed) return
        try {
          if (!navigator.clipboard || !navigator.clipboard.readText) return
          navigator.clipboard.readText().then(function (text) {
            var r = parseCreds(text)
            if (!r.clientId && !r.apiKey) return
            var cur = credRef.current
            var c = r.clientId || cur.clientId
            var k = r.apiKey || cur.apiKey
            if (r.clientId) setClientId(r.clientId)
            if (r.apiKey) setApiKey(r.apiKey)
            if (!c || !k) return
            var sig = c + '|' + k
            if (triedRef.current === sig) return
            triedRef.current = sig
            setBusy(true)
            props.onBind(c, k).then(function (ok) {
              if (ok) { finish(); return }
              setAutoFailed(true)
              setErrMsg('识别到的凭证没通过验证。点「改用自己填」检查，或重新打开 ima 页面复制一次。')
            }).catch(function () {}).then(function () { setBusy(false) })
          }, function () { /* 没焦点/没授权，静默 */ })
        } catch (e) {}
      }
    
      React.useEffect(function () {
        if (mode !== 'pagewait' || autoFailed) return
        var onFocus = function () { tryClipboard() }
        window.addEventListener('focus', onFocus)
        var timer = setInterval(function () { if (document.hasFocus()) tryClipboard() }, 1500)
        tryClipboard()
        return function () {
          window.removeEventListener('focus', onFocus)
          clearInterval(timer)
        }
      }, [mode, autoFailed, busy])
    
      // ── 备用方式：自己去 ima 页面复制，回来自动识别 ──
      if (mode === 'pagewait') {
        return h('div', { className: 'dsh-ima-dlg' },
          h('h3', null, '绑定 ima 账号'),
          h('div', { className: 'dsh-ima-note', style: { marginTop: '10px' } },
            '已在浏览器打开 ima 授权页。'),
    
          h('div', { className: 'dsh-ima-step' },
            h('span', { className: 'dsh-ima-stepno' }, '1'),
            h('div', null, '在 ima 页面登录'),
          ),
          h('div', { className: 'dsh-ima-step' },
            h('span', { className: 'dsh-ima-stepno' }, '2'),
            h('div', null,
              h('div', null, '点第 1 步那个「一键复制」按钮'),
              h('div', { style: { color: 'var(--dsw-alias-label-tertiary,#999)', fontSize: '.88em', marginTop: '2px' } },
                '（API Key 不在页面上显示，就在这段复制出来的文字里）'),
            ),
          ),
          h('div', { className: 'dsh-ima-step' },
            h('span', { className: 'dsh-ima-stepno' }, '3'),
            h('div', null, '切回这里 —— 会自动识别并绑好，不用粘贴'),
          ),
    
          (clientId || apiKey)
            ? h('div', { className: 'dsh-ima-filled' },
                h('div', null, 'Client ID：' + (clientId ? clientId.slice(0, 4) + '****' + clientId.slice(-4) : '待识别')),
                h('div', null, 'API Key：' + (apiKey ? '已识别（' + apiKey.length + ' 位）' : '待识别')),
              )
            : null,
    
          busy ? h('div', { className: 'dsh-ima-waitbar' }, h('span', { className: 'dsh-ima-spin' }), '正在验证凭证…') : null,
          errMsg ? h('div', { className: 'dsh-ima-alert', style: { margin: '10px 0 0', fontSize: '.9em' }, role: 'alert' }, h(DshIcon, { name: 'warning-outline', size: 15 }), h('div', { className: 'dsh-ima-alert-body' }, errMsg)) : null,
    
          h('div', { className: 'dsh-ima-acts' },
            h('button', { className: 'dsh-ima-btn', onClick: props.onCancel }, '取消'),
            h('button', { className: 'dsh-ima-btn', onClick: openImaPage }, '重开 ima 页面'),
            h('button', { className: 'dsh-ima-link', onClick: function () { setMode('manual') } }, '改用自己填'),
          ),
        )
      }
    
      // ── 手动填写（最后兜底，但必须自己讲清楚每一步） ──
      if (mode === 'manual') {
        var submit = function () {
          setBusy(true); setErrMsg('')
          props.onBind(clientId, apiKey).then(function (ok) {
            if (ok) finish()
            else setErrMsg('这两串码没通过 ima 的验证。\n办法：回 ima 页面重新点「一键复制」，把复制到的整段文字直接粘到上面的框里 —— 不要只挑其中一部分。')
          }).catch(function () {}).then(function () { setBusy(false) })
        }
        /**
         * 从剪贴板取：优先"整段粘贴自动拆"，拆不出来再把原文放进大框让用户看清。
         */
        var fromClip = function () {
          setErrMsg('')
          try {
            navigator.clipboard.readText().then(function (t) {
              if (!t || !t.trim()) { setErrMsg('剪贴板是空的。请先在 ima 页面点「一键复制」。'); return }
              setPasteRaw(t)
              var r = parseCreds(t)
              if (r.clientId) setClientId(r.clientId)
              if (r.apiKey) setApiKey(r.apiKey)
              if (r.clientId && r.apiKey) setErrMsg('')
              else if (!r.clientId && !r.apiKey) setErrMsg('剪贴板里的文字里没认出凭证。可以把它整段粘到下面的框里试试，或确认复制的是「一键复制」那一项。')
              else setErrMsg('只认出其中一串，另一串可能没复制全。建议整段粘到下面的框里。')
            }, function () {
              setErrMsg('浏览器不允许读剪贴板（这很常见）。请在 ima 页面点「一键复制」，然后到这里按 Ctrl+V 粘到下面的框里。')
            })
          } catch (e) { setErrMsg('这个环境读不到剪贴板。请在下面手动粘贴。') }
        }
    
        /** 用户把整段文字粘进大框：自动拆出两个值 */
        var onPasteAll = function (text) {
          setPasteRaw(text)
          setErrMsg('')
          var r = parseCreds(text)
          if (r.clientId) setClientId(r.clientId)
          if (r.apiKey) setApiKey(r.apiKey)
          if (r.clientId && r.apiKey) {
            setErrMsg('')
          } else if (r.clientId || r.apiKey) {
            setErrMsg('只认出其中一串。请确认整段都粘进来了（包括 Client ID 和 API Key 两行）。')
          }
        }
    
        var ready = clientId.trim() && apiKey.trim()
    
        return h('div', { className: 'dsh-ima-dlg' },
          h('h3', null, '绑定 ima 账号'),
          h('div', { className: 'dsh-ima-note', style: { marginTop: '10px' } },
            '一共两步：打开 ima 页面复制，回来粘一次就好。'),
    
          // ── 步骤 1 ──
          h('div', { className: 'dsh-ima-step' },
            h('span', { className: 'dsh-ima-stepno' }, '1'),
            h('div', { style: { flex: 1, minWidth: 0 } },
              h('div', null, '打开 ima 授权页，登录'),
              h('div', { className: 'dsh-ima-note', style: { marginTop: '4px', fontSize: '.94em' } },
                '在页面第 1 步点「一键复制」—— Client ID 和 API Key 会一起复制出来。'),
              h('div', { style: { display: 'flex', gap: '8px', marginTop: '8px' } },
                h('button', { className: 'dsh-ima-btn', onClick: openImaPage }, '打开 ima 页面'),
              ),
            ),
          ),
    
          // ── 步骤 2 ──
          h('div', { className: 'dsh-ima-step' },
            h('span', { className: 'dsh-ima-stepno' }, '2'),
            h('div', { style: { flex: 1, minWidth: 0 } },
              h('div', null, '把复制到的内容粘到下面'),
              h('textarea', {
                className: 'dsh-ima-paste',
                value: pasteRaw,
                placeholder: '在这里按 Ctrl+V 粘贴。整段粘进来就行，会自动拆出 Client ID 和 API Key。',
                spellCheck: false,
                rows: 3,
                onChange: function (e) { onPasteAll(e.target.value) },
              }),
              h('div', { style: { display: 'flex', gap: '8px', marginTop: '8px' } },
                h('button', { className: 'dsh-ima-btn', onClick: fromClip }, '从剪贴板读取'),
              ),
            ),
          ),
    
          // ── 识别结果：只读展示，让用户确认 ──
          (clientId || apiKey)
            ? h('div', { className: 'dsh-ima-filled', style: { marginTop: '14px' } },
                h('div', null,
                  h('span', { style: { color: clientId ? 'var(--dsw-alias-state-success-primary,#1a9e6a)' : 'var(--dsw-alias-label-tertiary,#999)' } },
                    clientId ? '✓' : '○'),
                  ' Client ID：' + (clientId ? clientId.slice(0, 6) + '…' + clientId.slice(-4) + '（' + clientId.length + ' 位）' : '未识别')),
                h('div', { style: { marginTop: '4px' } },
                  h('span', { style: { color: apiKey ? 'var(--dsw-alias-state-success-primary,#1a9e6a)' : 'var(--dsw-alias-label-tertiary,#999)' } },
                    apiKey ? '✓' : '○'),
                  ' API Key：' + (apiKey ? '已识别（' + apiKey.length + ' 位）' : '未识别')),
              )
            : null,
    
          // ── 折叠的高级项：个别情况下自动拆不出来，允许手填 ──
          h('div', { style: { marginTop: '10px' } },
            h('button', {
              className: 'dsh-ima-link',
              onClick: function () { setShowAdvanced(!showAdvanced) },
            }, showAdvanced ? '收起手动填写' : '识别不出来？分开手动填'),
            showAdvanced
              ? h('div', { style: { marginTop: '10px' } },
                  h('div', { className: 'dsh-ima-f' },
                    h('label', null, 'Client ID ', h('span', { style: { fontWeight: 400 } }, '— 32 位')),
                    h('input', {
                      value: clientId,
                      onChange: function (e) { setClientId(e.target.value.trim()) },
                      placeholder: 'a1b2c3d4e5f6789012345678abcd1234',
                      spellCheck: false,
                      autoComplete: 'off',
                    }),
                  ),
                  h('div', { className: 'dsh-ima-f' },
                    h('label', null, 'API Key ', h('span', { style: { fontWeight: 400 } }, '— 约 76 位，以 == 结尾')),
                    h('input', {
                      value: apiKey,
                      onChange: function (e) { setApiKey(e.target.value.trim()) },
                      placeholder: '粘贴 API Key',
                      type: 'password',
                      spellCheck: false,
                      autoComplete: 'off',
                    }),
                  ),
                )
              : null,
          ),
    
          errMsg
            ? h('div', { className: 'dsh-ima-alert', style: { margin: '12px 0 0' }, role: 'alert' },
                h(DshIcon, { name: 'warning-outline', size: 15 }),
                h('div', { className: 'dsh-ima-alert-body' },
                  String(errMsg).split('\n').map(function (line, i) {
                    return h('div', { key: i, style: i === 0 ? null : { marginTop: '6px', fontSize: '.94em' } }, line)
                  }),
                ),
              )
            : null,
    
          h('div', { className: 'dsh-ima-acts' },
            h('button', { className: 'dsh-ima-btn', onClick: props.onCancel }, '取消'),
            h('button', {
              className: 'dsh-ima-btn dsh-ima-btn-p' + (ready ? '' : ' dsh-ima-btn-dim'),
              disabled: busy || !ready,
              title: ready ? '' : '还没识别到完整的凭证',
              onClick: submit,
            }, busy ? '验证中…' : (ready ? '绑定' : '先粘贴凭证')),
          ),
        )
      }
    
      // ── 起点：一个大按钮 ──
      return h('div', { className: 'dsh-ima-dlg' },
        h('h3', null, '绑定 ima 账号'),
        h('div', { className: 'dsh-ima-note', style: { marginTop: '10px' } },
          local && local.available
            ? '检测到这台电脑上已经有 ima 凭证，点一下就绑好。'
            : '点下面的按钮就开始，接下来只需要登录 ima —— 不用复制粘贴。'),
    
        hostStale
          ? h('div', { className: 'dsh-ima-tip2', style: { color: 'var(--dsw-alias-state-warn-primary,#b26a00)' } },
              '提示：插件更新过但 DSH 还没重启，自动打开浏览器可能用不了。重启 DSH 后即可。')
          : null,
    
        h('button', {
          className: 'dsh-ima-btn dsh-ima-btn-p dsh-ima-big',
          disabled: busy,
          onClick: primary,
        }, busy ? '处理中…' : '一键绑定 ima 账号'),
    
        errMsg
          ? h('div', { className: 'dsh-ima-alert', style: { margin: '10px 0 0' }, role: 'alert' },
              h(DshIcon, { name: 'warning-outline', size: 15 }),
              h('div', { className: 'dsh-ima-alert-body' },
                // 错误文案可能带换行（第一行说明，第二行"办法"），按行渲染
                String(errMsg).split('\n').map(function (line, i) {
                  return h('div', {
                    key: i,
                    style: i === 0 ? null : { marginTop: '6px', fontSize: '.94em' },
                  }, line)
                }),
                // 自动方式失败时，主行动就是"换条路走"，所以把按钮放在错误框里
                failKind
                  ? h('div', { className: 'dsh-ima-alert-actions' },
                      h('button', {
                        className: 'dsh-ima-btn dsh-ima-btn-p',
                        onClick: function () { setErrMsg(''); setFailKind(''); setMode('manual') },
                      }, '改用手动填写'),
                      h('button', {
                        className: 'dsh-ima-btn',
                        onClick: function () { setErrMsg(''); setFailKind('') },
                      }, '知道了'),
                    )
                  : null,
              ),
            )
          : null,
    
        h('div', { className: 'dsh-ima-acts' },
          h('button', { className: 'dsh-ima-btn', onClick: props.onCancel }, '取消'),
          // 手动填是最后兜底，做成文字链接，别让新用户第一眼就被引到难路上
          h('button', {
            className: 'dsh-ima-link',
            onClick: function () { setMode('manual') },
          }, '都试过了还是不行？'),
        ),
      )
    }
    
    // ── 插件入口 ─────────────────────────────────────────────
    var inject = ['slots']
    var applied = false
    
    function apply(ctx) {
      if (applied) {
        console.log('[local-ima] apply 已执行过，跳过重复注册')
        return
      }
      applied = true
      injectCss()
      console.log('[local-ima] 浏览器半初始化（预览引擎按需加载，首次预览时才拉）')
    
      ctx.slots.inject('sidebar.panellist', function () {
        return ctx.slots.register({
          name: 'sidebar.panellist',
          id: PANEL_ID,
          order: 0,
          label: '我的 ima 知识库',
        }, PanelGlyph)
      })
    
      ctx.slots.inject('main', function () {
        return ctx.slots.register({
          name: 'main',
          key: PANEL_ID,
        }, function ImaPageGuarded(props) {
          return h(PanelBoundary, null, h(ImaPage, props))
        })
      })
    
      console.log('[local-ima] UI 注册完成：sidebar.panellist + main[' + PANEL_ID + ']')
      ctx.effect(function () { return function () { console.log('[local-ima] 浏览器半卸载') } })
    }
    
    exports.apply = apply
    exports.inject = inject


    return module.exports
  },
})
