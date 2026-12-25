import {Card} from '../schemas.js';



const SideProjects = [
    new Card(
        "🚶 Been Play (到處看展覽)",
        "https://img3.pixhost.to/images/8178/834074249_snipaste_2026-12-25_23-58-40.png",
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
        "🕵️ Peek Co (讓我先瞄一眼...這家公司)",
        "https://img3.pixhost.to/images/8178/834073842_snipaste_2026-12-25_23-56-57.png",
        `<ul>
                    <li>使用Python FastAPI，針對輸入的統一編號進行爬蟲</li>
                    <li>爬蟲標的包含
                        <ul>
                            <li><a href="https://findbiz.nat.gov.tw/fts/query/QueryBar/queryInit.do" target="_blank">經濟部 - 商工登記公示資料查詢</a></li>
                            <li><a href="https://www.etax.nat.gov.tw/etwmain/etw113w1/ban/query" target="_blank">財政部 - 稅籍登記資料公示查詢</a></li>
                            <li><a href="https://announcement.mol.gov.tw/" target="_blank">勞動部 - 違反勞動法令事業單位（雇主）查詢系統</a></li>
                        </ul>
                    <li>服務部署於免費、提供試用的雲端空間</li>
                </ul>`,
        [
            {key: "deployed on Render", value: "https://peekco.onrender.com/"},
            {key: "deployed on Koyeb", value: "https://effective-mattie-justiceqaq-d11bdd4e.cloud.mistral.run/"},
        ],
        true
    )
]

export default SideProjects;