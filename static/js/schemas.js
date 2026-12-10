/**
 * @class Block
 * @property {string} name - 區塊名稱
 * @property {string} href - 鏈結網址
 * @property {string} img - 圖片路徑
 * @property {?string} darkImg - 深色模式專用圖
 */
class Block {
    /**
     * @param {string} name
     * @param {string} href
     * @param {string} img
     * @param {?string} [darkImg]
     */
    constructor(name, href, img, darkImg = img) {
        this.name = name;
        this.href = href;
        this.img = img;
        this.darkImg = darkImg || img
    }
}

/**
 * @class Card
 * @property {string} name - 區塊名稱
 * @property {string} img - 圖片路徑
 * @property {string} context - 文字說明
 * @property {string} href - 鏈結網址
 * @property {string} is_display - 是否顯示
 */
class Card {
    /**
     * @param {string} name
     * @param {string} img
     * @param {string} context
     * @param {string} href
     * @param {boolean} is_display
     */
    constructor(name, img, context, href, is_display) {
        this.name = name;
        this.img = img;
        this.context = context;
        this.href = href;
        this.is_display = is_display;
    }


}

export { Block, Card };

