import Skills from "./data/skills.js"
import PastProjects from "./data/past_projects.js";
import SideProjects from "./data/side_projects.js"
import WorkingWithAI from "./data/working_with_ai.js"


const cardFormat = (Card) => {
    let a_tags_html = '';
    if (Card.href !== null) {
        if (Object.prototype.toString.call(Card.href) === "[object Array]") {
            a_tags_html = Card.href.map((href, index) => {
                if (typeof href === "string") {
                    return `<a target="_blank" href="${href}" class="btn btn-myO">Web Link ${index}</a>`;
                } else if (typeof href === "object") {
                    let thisClass = "btn btn-myO";
                    if (Object.hasOwn(href, "isDisabled") && href.isDisabled === true) {
                        thisClass = thisClass + " disabled";
                    }
                    return `<a target="_blank" href="${href.value}" class="${thisClass}">${href.key}</a>`;
                }
            }).join('');
        } else if (typeof Card.href === "string") {
            a_tags_html = `<a target="_blank" href="${Card.href}" class="btn btn-myO">Web Link</a>`;
        }
    }

    // 1. 建立最外層的 col 容器
    const colDiv = document.createElement('div');
    colDiv.className = "col";

    // 2. 建立 card 內部結構的 HTML 字串（先不包含圖片）
    colDiv.innerHTML = `
        <div class="card h-100">
            <div class="card-img-container"></div> <!-- 放置圖片的佔位容器 -->
            <div class="card-body d-flex flex-column justify-content-between">
                <h5 class="card-title">${Card.name}</h5>
                <p class="card-text">${Card.context}</p>
                <div class="mt-3">
                    ${a_tags_html}
                </div>
            </div>
        </div>
    `;

    // 3. 取得 imgTag 產生的 DOM 元素（或 DocumentFragment）
    const imgElement = imgTag(Card.img, Card.name, "card-img-top");

    // 4. 將圖片 DOM 塞進剛剛預留的容器中
    const imgContainer = colDiv.querySelector('.card-img-container');
    imgContainer.replaceWith(imgElement); // 或者用 imgContainer.appendChild(imgElement)

    return colDiv; // 最終回傳的是 DOM 元素，而不是字串
};


const FAKE_IMAGE_URL_ROOT = "https://fakeimg.cnbattle.com"


const imgTag = (src, alt, _class = null, loading = "lazy", darkSrc = null) => {
    // 共用的錯誤處理與 class 抽換邏輯
    const handleError = (imgElement, fallbackSrc) => {
        imgElement.addEventListener('error', function () {
            this.onerror = null; // 防止無限迴圈

            // 移除舊的 class (如果有的話)，並加上 if_on_error class
            if (_class) {
                this.className = `${_class} if_on_error`;
            } else {
                this.className = 'if_on_error';
            }

            this.src = fallbackSrc;
        });
    };

    // 1. 當有傳入 _class 時
    if (_class !== null) {
        const img = document.createElement('img');
        img.className = _class;
        img.src = src;
        img.alt = alt;
        img.loading = loading;

        handleError(img, `{FAKE_IMAGE_URL_ROOT}/1075x629/?retina=1&font_size=70&font=noto&text=we%20lost%20${alt}%20:%20(\'`);
        return img;
    }

    // 2. 當有 darkSrc 且不為 universal 或 src 時（回傳一個包裝容器或多個元素，這裡以 DOM Fragment 處理）
    if (darkSrc && darkSrc !== "universal" && darkSrc !== src) {
        const fragment = document.createDocumentFragment();
        const fallbackUrl = `{FAKE_IMAGE_URL_ROOT}/350x200/?font=noto&text=we%20lost%20${alt}%20:%20(\'`;

        // Light source 圖片
        const imgLight = document.createElement('img');
        imgLight.src = src;
        imgLight.className = "img-light-source";
        imgLight.alt = alt;
        imgLight.width = 130;
        imgLight.height = 130;
        imgLight.loading = loading;
        handleError(imgLight, fallbackUrl);

        // Dark source 圖片
        const imgDark = document.createElement('img');
        imgDark.src = darkSrc;
        imgDark.className = "img-dark-source";
        imgDark.alt = alt;
        imgDark.width = 130;
        imgDark.height = 130;
        imgDark.loading = loading;
        handleError(imgDark, fallbackUrl);

        fragment.appendChild(imgLight);
        fragment.appendChild(imgDark);
        return fragment;
    }

    // 3. 當 darkSrc === "universal"
    if (darkSrc === "universal") {
        const img = document.createElement('img');
        img.src = src;
        img.className = "img-universal";
        img.alt = alt;
        img.width = 130;
        img.height = 130;
        img.loading = loading;
        handleError(img, `{FAKE_IMAGE_URL_ROOT}/350x200/?font=noto&text=we%20lost%20${alt}%20:%20(\'`);
        return img;
    }

    // 4. 預設情況
    const imgDefault = document.createElement('img');
    imgDefault.src = src;
    imgDefault.className = "img-default-raw";
    imgDefault.alt = alt;
    imgDefault.width = 130;
    imgDefault.height = 130;
    imgDefault.loading = loading;
    handleError(imgDefault, `{FAKE_IMAGE_URL_ROOT}/350x200/?font=noto&text=we%20lost%20${alt}%20:%20(\'`);
    return imgDefault;
};

const blockFormat = (Block) => {
    // 1. 建立外層的 <a> 標籤
    const aTag = document.createElement('a');
    aTag.target = "_blank";
    aTag.href = Block.href;

    // 2. 取得 imgTag 產生的 DOM 元素（可能是單一元素或 DocumentFragment）
    const imgElement = imgTag(Block.img, Block.name, null, "lazy", Block.darkImg);

    // 3. 將圖片放入 <a> 標籤內
    aTag.appendChild(imgElement);

    return aTag; // 回傳完整的 DOM 元素
}

const appendGallery = (ele) => {
    let app = document.querySelector(`.${ele}`);
    if (!app) return;

    app.innerHTML = ""; // 清空原有內容

    // 走訪 SKILL[ele]，把每一個 blockFormat 產生的 DOM 元素加入容器
    Skills[ele].forEach(Block => {
        let blockElement = blockFormat(Block);
        app.appendChild(blockElement);
    });
}

const appendSkillRow = (topic) => {
    let display_topic = topic.replace("_", " ")
    return `
    <div class="row">
        <div class="col-12">
            <div class="card">
                <div class="card-header">
                    ${display_topic}
                </div>
                <div class="card-body">
                    <div class="skill-gallery ${topic}">
                    </div>
                </div>
            </div>
        </div>
    </div>
    `
}

const appendSkill = () => {
    let app = document.querySelector(`.skill-context`);
    let rows = Object.entries(Skills).map(([key, value]) => {
        return appendSkillRow(key)
    })
    app.innerHTML = rows.join("");

    Object.entries(Skills).map(([key, value]) => {
        return appendGallery(key)
    })

}

const appendProjects = () => {
    let app = document.querySelector(`.projects-context`);
    app.innerHTML = ""; // 清空原有內容

    // 因為 reverse會修改到原本的陣列，建議可以用複製一份的方式避免影響原陣列：[...WORKED_PROJECT].reverse()
    const reversedProjects = [...PastProjects].reverse();
    reversedProjects.forEach(card => {
        if (card.is_display) {
            let cardElement = cardFormat(card); // 取得 DOM 元素
            app.appendChild(cardElement);       // 正確加入 DOM
        }
    });
}

const appendSideProjects = () => {
    let app = document.querySelector(`.site-project-context`);
    app.innerHTML = ""; // 清空原有內容

    SideProjects.forEach(card => {
        if (card.is_display) {
            let cardElement = cardFormat(card); // 取得 DOM 元素
            app.appendChild(cardElement);       // 正確加入 DOM
        }
    });
}

const appendWorkingWithAI = () => {
    let app = document.querySelector(`.working-with-ai-context`);
    app.innerHTML = "";

    WorkingWithAI.forEach(card => {
        if (card.is_display) {
            let cardElement = cardFormat(card); // 取得 DOM 元素
            app.appendChild(cardElement);       // 正確加入 DOM
        }
    });
}

export default {appendWorkingWithAI, appendSideProjects, appendProjects, appendSkill};