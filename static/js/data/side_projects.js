import {Card} from '../schemas.js';



const SideProjects = [
    new Card(
        "🚶 Been Play (到處看展覽)",
        "https://img93.pixhost.to/images/853/445466445_snipaste_2022-10-07_19-13-44.png",
        `<ul>
    <li><strong>自動化資料採集</strong>：使用 Python 網路爬蟲針對多個博物館、文創園區、藝廊及展覽平台進行資料抓取、清洗與結構化儲存。</li>
    <li><strong>輕量化自動更新</strong>：透過 GitHub Actions 排程定時觸發爬蟲執行。專案不使用後端資料庫，全量展覽資訊皆儲存為純 <code>.json</code> 檔案。</li>
    <li><strong>功能簡介</strong></li>
    <ul>
        <li>支援 <strong>RSS 通知訂閱</strong>（若該展覽源有提供）</li>
        <li>支援 <strong>iCalendar 標準日曆訂閱</strong>，可直接匯入 Apple 日曆或 Google 日曆等軟體（若該展覽源有提供）</li>
        <li><strong>無會員制的成就系統</strong>：不需註冊帳號，完全透過瀏覽器本地儲存你「已去過」的展覽，並支援成就資料的下載備份、上傳復原與一鍵清空功能</li>
        <li><strong>自定義關注清單</strong>：提供個人化展覽關注功能，同樣僅透過瀏覽器本地儲存，保障隱私不外洩</li>
    </ul>
</ul>`,
        [
            {
                key: "v1 Web Link (Using Lasagna code 🍝)",
                value: "https://justiceqaq.github.io/been_playing/"
            }
        ],
        true
    ),
    new Card(
        "🕵️ Let Me Have a Look This Company (讓我看看！ 這家公司！)",
        "https://img93.pixhost.to/images/853/445466443_snipaste_2022-10-07_19-12-55.png",
        `<ul>
                    <li>使用Python FastAPI，針對輸入的公司名稱/統一編號進行爬蟲</li>
                    <li>爬蟲標的包含
                        <ul>
                            <li><a href="https://announcement.mol.gov.tw/" target="_blank">違反勞動法令事業單位（雇主）查詢</a></li>
                            <li><a href="https://findbiz.nat.gov.tw/fts/query/QueryBar/queryInit.do" target="_blank">商工登記公示資料查詢服務</a></li>
                            <li><a href="https://www.etax.nat.gov.tw/etwmain/etw113w1/ban/query" target="_blank">財政部稅籍登記資料 (部分部署環境提供)</a></li>
                            <li><a href="https://www.qollie.com" target="_blank">Qollie</a></li>
                            <li><a href="https://www.goodjob.life" target="_blank">GoodJob</a></li>
                            <li><a href="https://twjobs.net" target="_blank">台灣薪資情報網</a></li>
                        </ul>
                    <li>另針對如 PTT、博弈關鍵字等 進行 Google Hacking Database GHDB 搜尋</li>
                    <li>服務部署於免費、提供試用的雲端空間</li>
                </ul>`,
        [
            {key: "deployed on Render", value: "https://let-me-have-a-look-this-company.onrender.com/"},
            {key: "deployed on Koyeb", value: "https://obliged-chantal-justice-qaq-da54a405.koyeb.app/index"},

        ],
        true
    )
]

export default SideProjects;