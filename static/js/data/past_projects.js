import {Card} from '../schemas.js';


const PastProjects = [
    new Card(
        "TW Ranking",
        "https://img93.pixhost.to/images/853/445466418_omyriog.png",
        "TW Ranking由國立臺灣大學圖書資訊學系 黃ＯＯ教授主持。始於2018年，與臺灣大學計量理論與應用中心合作發表，期望透過客觀量化分析的方式，針對臺灣之大專院校，設計一套多數學校現階段經努力即可達成的適切指標。",
        "http://twranking.lis.ntu.edu.tw/about/",
        false
    ),
    new Card(
        "NTU Ranking",
        "https://img93.pixhost.to/images/853/445466438_ruksw3t.png",
        "The \"Performance Ranking of Scientific Papers for World Universities\" is released by National Taiwan University, and is also known as NTU Ranking. NTU Ranking provides overall ranking, rankings by six fields, and rankings by 24 selected subjects.",
        "http://nturanking.csti.tw/",
        false
    ),
    new Card(
        "NTU Innovation Ranking",
        "https://img93.pixhost.to/images/853/445466450_yhyww6k.png",
        "由國立臺灣大學科研計量研究中心(Center for Science and Technology Informetrics, CSTI) 陳ＯＯ教授主持，透過易讀的指標、資料視覺化，讓閱覽者能快速、全面地了解各國與企業的專利創新表現。本研究蒐集美國專利資料局(USPTO)所提供的公開資料，進行量化的研究分析，透過此研究呈現各國與企業在專利領域的創新表現，以及主導專利表現的國家及企業，提供各界較為客觀的參考依據。",
        "http://140.112.180.163:8002/",
        false
    ),
    new Card(
        "科研計量研究中心",
        "https://img93.pixhost.to/images/853/445466399_38ulz7o.png",
        `<ul>
                    <li>協助國立臺灣大學科研計量研究中心，整合中心相關資源與事蹟另如研究計畫、學術活動、研究成果。</li>
                    <li>使用Python與Django MVC 搭配前端語言進行設計與建置。</li>
                </ul>`,
        "http://www.csti.tw/",
        false
    ),
    new Card(
        "T醫院-精神居家醫療照護系統",
        "https://img93.pixhost.to/images/854/445468998_snipaste_2024-02-12_18-06-10.jpg",
        `<ul>
                    <li>協助彙整聯合醫院精神科訪視紙本填寫表單，整合為網頁化、電子化管理。</li>
                    <li>使用PHP、MySql、與前端網站語言進行功能開發，包含輸入、表格、拖曳式個案資料配對等功能。</li>
                    <li>礙於商業機密，不提供網站連結，僅提供部分截圖。</li>
                </ul>`,
        null,
        false
    ),
    new Card(
        "K工廠-CPS System",
        "https://img93.pixhost.to/images/854/445468999_snipaste_2024-02-12_18-07-08.jpg",
        `<ul>
                    <li>協助該工廠廠區與該企業資訊部整合機台與工單資料，並梳理資料流(包含資料取得、資料儲存與資料統計顯示)，並提供單一整合型資訊看板，供企業決策層與企業使用者進行查看。</li>
                    <li>使用PHP、MySql、與前端網站語言進行功能開發，整合視覺化套件與表格套件提供互動式查詢。</li>
                    <li>礙於商業機密，不提供網站連結，僅提供部分截圖。</li>
                </ul>`,
        null,
        false
    ),
    new Card(
        "S傳統產業ERP整合系統",
        "https://img93.pixhost.to/images/853/445466449_vke4xlp.png",
        `<ul>
                    <li>協助該傳統展業建立ERP管理系統，並配合既有的API、資料庫來建置如管理方帳號管理、派單作業、庫存管理、歷史統計等功能；客戶端提供子帳號管理、訂單歷程與銷帳查詢。</li>
                    <li>使用C# MVC建立網站後端，並搭配前端語言進行實作。</li>
                    <li>礙於商業機密，不提供網站連結，僅提供部分截圖。</li>
                </ul>`,
        null,
        false
    ),
    new Card(
        "H機構-住宅資訊系統",
        "https://img93.pixhost.to/images/853/445466408_fjtshd4.png",
        `<ul>
                    <li>依照H機構建置需求，以前後分離方式且以微服務提供API，支援前後台端功能實作，包含住宅基本資料、基地現況、未來建物模擬圖、基地現場CCTV、會議文件等管理功能。</li>
                    <li>使用django rest framework 作為API框架。</li>
                    <li>礙於商業機密，不提供網站連結，僅提供部分截圖。</li>
                </ul>`,
        null,
        true
    ),
    new Card(
        "H機構-都更資訊系統",
        "https://img93.pixhost.to/images/853/445466411_hd4e50v.png",
        `<ul>
                    <li>依照H機構建置需求，以前後分離方式且以微服務提供API，支援前後台端功能實作，包含最新進度、進度流程、基礎資料、內容規劃、施工監控、圖片文件等管理功能。</li>
                    <li>使用django rest framework 作為API框架。</li>
                    <li>礙於商業機密，不提供網站連結，僅提供部分截圖。</li>
                </ul>`,
        null,
        true
    ),
    new Card(
        "H機構-住宅&都更戰情資訊系統維護案",
        "https://img3.pixhost.to/images/6561/787898256_fakeimg-cnbattle.png",
        `<ul>
                    <li>依照H機構新增/維護需求，進行API功能調整/優化。</li>
                    <li>維護既有K8S部署架構與資源消耗檢查</li>
                    <li>礙於商業機密，不提供網站連結，僅提供部分截圖。</li>
                </ul>`,
        null,
        true
    ),
    new Card(
        "A投顧公司-投資理財機器人2.0 API 服務",
        "https://img1.pixhost.to/images/11446/681195209_01.png",
        `<ul>
                <li>基於原有投資理財機器人 1.0 API 需求，進行重構/再設計後，變為 2.0 API，為日後容器化做好準備。</li>
                <li>使用 Fastapi 作為 API 框架。</li>
                <li>礙於商業機密，不提供網站連結，亦不提供部分截圖。</li>
                </ul>`,
        null,
        true
    ),
    new Card(
        "A投顧公司-理財挑戰賽 API 服務",
        "https://img1.pixhost.to/images/11446/681195207_00.png",
        `<ul>
                <li>使用 Fastapi 作為 API 框架，實施完全 async 運作</li>
                <li>基於 Polars LazyFrame 進行記憶體惰性計算。</li>
                <li>礙於商業機密，不提供網站連結，亦不提供部分截圖。</li>
                </ul>`,
        null,
        true
    )
]

export default PastProjects;