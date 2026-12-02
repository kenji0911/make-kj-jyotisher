/* 講義資料：一個章節一個檔案，格式即講義 JSON。新增章節＝新增檔案並在 index.html 加一行 <script>。 */
window.CHAPTERS=(window.CHAPTERS||[]).concat([
{
  "chapterId": "bhava-10",
  "chapterTitle": "講義二（第十章）：Bhava 宮位與十二宮",
  "notes": [
    {
      "id": "bhava-concept",
      "title": "宮位 Bhava 核心概念與影響方式",
      "points": [
        "Bhava 意為「表達、分別」，古典印度占星採等宮制（每宮 30°）。",
        "判斷任何宮位必看三要素：對應星座、宮主星（飛宮）、宮位徵象星（Karaka）。",
        "行星影響宮位的 4 種管道：宮主星、宮位徵象星、宮內星、映射（Aspect）該宮的行星。",
        "北印度盤特色：宮位順序固定、星座用數字代替、上升決定第一宮，突出三方宮（1/5/9）與四正宮（1/4/7/10）。"
      ]
    },
    {
      "id": "purushartha",
      "title": "四人生目標（Purushartha）與宮位分類",
      "points": [
        "Dharma（法｜1、5、9 宮）：規範道德、吉祥宮位，最重要的人生意義。",
        "Artha（財｜2、6、10 宮）：比較實際，有目的的行動與物質成就。",
        "Kama（樂｜3、7、11 宮）：熱情、情感關係、藝術與感官愉悅。",
        "Moksha（解脫｜4、8、12 宮）：精神上的超越與放下（手寫心法：4 宮像居士、8 宮半世半俗）。"
      ]
    },
    {
      "id": "house-types",
      "title": "角宮、凶宮與成長宮規則",
      "points": [
        "Kendra 角宮（1、4、7、10）：又稱毗濕奴聖殿（Vishnu Sthana），支撐全盤；天然吉星主宰角宮會轉為功能凶星。",
        "Dusthana 凶宮（6、8、12）：凶星落入凶宮反而表現好，吉星落入凶宮會受損。",
        "Upachaya 成長宮（3、6、10、11）：隨年齡經驗越走越強，適合凶星進駐；11 宮主星屬功能凶星。"
      ]
    },
    {
      "id": "handwritten-highlights",
      "title": "手寫筆記私房重點（個人神祇／生死／財富）",
      "points": [
        "第一宮 Lagna 為「接觸點」，嬰兒出生呼吸當下才算；全盤解析皆須回頭參考一宮。",
        "二宮看繼承財富與家族，自己賺錢看十宮（事業、志業）；二宮亦代表「婚姻的死亡」（因 2 宮是 7 宮的第 8 宮）。",
        "五宮 Putra Bhava 是「咒語宮」與 Purva Punya（前世善行）；個人守護神祇（Ishta Devata）只看五宮內行星，無星則看五宮主。",
        "九宮 Dharma Bhava 除靈性外，手寫補充：高等教育、國家、父親（徵象星：木星、太陽）。"
      ]
    }
  ],
  "examTable": {
    "id": "bhava12",
    "label": "十二宮 Bhava 總表",
    "columns": [
      "宮位",
      "梵文名稱",
      "主要性質",
      "徵象星 (Karaka)"
    ],
    "rows": [
      {
        "house": "第 1 宮",
        "sanskrit": "Thanu Bhava",
        "nature": "自己、身體、壽命",
        "karaka": "太陽"
      },
      {
        "house": "第 2 宮",
        "sanskrit": "Dhana Bhava",
        "nature": "財富、家庭、語言",
        "karaka": "木星"
      },
      {
        "house": "第 3 宮",
        "sanskrit": "Bhratru Bhava",
        "nature": "兄弟姊妹、勇氣、溝通",
        "karaka": "火星"
      },
      {
        "house": "第 4 宮",
        "sanskrit": "Matri Bhava",
        "nature": "母親、家庭、不動產",
        "karaka": "月亮"
      },
      {
        "house": "第 5 宮",
        "sanskrit": "Putra Bhava",
        "nature": "孩子、創造力、咒語、前世善行",
        "karaka": "木星"
      },
      {
        "house": "第 6 宮",
        "sanskrit": "Ari Bhava",
        "nature": "敵人、障礙、疾病、服務",
        "karaka": "土星、火星"
      },
      {
        "house": "第 7 宮",
        "sanskrit": "Jaya Bhava",
        "nature": "配偶、婚姻、伴侶",
        "karaka": "金星"
      },
      {
        "house": "第 8 宮",
        "sanskrit": "Ayu Bhava",
        "nature": "年齡、壽命、呼吸、驟變",
        "karaka": "土星"
      },
      {
        "house": "第 9 宮",
        "sanskrit": "Dharma Bhava",
        "nature": "靈性、高等教育、國家、父親",
        "karaka": "木星、太陽"
      },
      {
        "house": "第 10 宮",
        "sanskrit": "Karma Bhava",
        "nature": "行動、工作、事業、志業",
        "karaka": "水星"
      },
      {
        "house": "第 11 宮",
        "sanskrit": "Labha Bhava",
        "nature": "利益、收益、願望實現",
        "karaka": "木星"
      },
      {
        "house": "第 12 宮",
        "sanskrit": "Vyaya Bhava",
        "nature": "花費、失去、睡眠、解脫、出國",
        "karaka": "土星、計都、羅喉"
      }
    ]
  },
  "questions": [
    {
      "wkey": "bhava:sanskrit:1",
      "cat": "宮位梵文",
      "text": "第一宮「Thanu Bhava」中的 Thanu 意為何意？",
      "ansDisp": "身體",
      "accept": [
        "身體"
      ],
      "pool": [
        "身體",
        "財富",
        "兄弟",
        "靈性"
      ],
      "rule": "Thanu 意為身體，Lagna 意為接觸點，合起來代表靈魂與地球接觸的肉身與人生起點。",
      "mn": "Thanu＝身體（第一宮管頭腦、骨骼與整體體質）。"
    },
    {
      "wkey": "bhava:karaka:4",
      "cat": "宮位徵象星",
      "text": "第四宮 Matri Bhava（母親）的徵象星（Karaka）是哪顆行星？",
      "ansDisp": "月亮",
      "accept": [
        "月亮",
        "moon",
        "mo",
        "chandra",
        "月"
      ],
      "pool": [
        "月亮",
        "太陽",
        "金星",
        "木星"
      ],
      "rule": "Matri 意為母親，月亮代表母性、情感與滋養，故為第四宮徵象星。",
      "mn": "Matri＝媽媽＝月亮。"
    },
    {
      "wkey": "bhava:karaka:6",
      "cat": "宮位徵象星",
      "text": "第六宮 Ari Bhava（敵人、障礙）的徵象星（Karaka）是？",
      "ansDisp": "土星、火星",
      "accept": [
        "土星火星",
        "火星土星"
      ],
      "pool": [
        "土星、火星",
        "太陽、火星",
        "土星、羅喉",
        "木星、水星"
      ],
      "rule": "第六宮代表疾病、競爭與障礙，由兩大天然凶星土星與火星共同擔任徵象星。",
      "mn": "六宮管敵人與病痛，兩大凶星「土、火」鎮守。"
    },
    {
      "wkey": "bhava:karaka:10",
      "cat": "宮位徵象星",
      "text": "第十宮 Karma Bhava（行動、工作、事業）的主要徵象星（Karaka）是？",
      "ansDisp": "水星",
      "accept": [
        "水星",
        "mercury",
        "me",
        "budha",
        "水"
      ],
      "pool": [
        "水星",
        "太陽",
        "土星",
        "火星"
      ],
      "rule": "依講義第十章總表，第十宮 Karma Bhava 的徵象星為水星（代表行動、溝通與世俗事務運作）。",
      "mn": "10 宮工作行動看「水星」腦力與執行。"
    },
    {
      "wkey": "bhava:purushartha:dharma",
      "cat": "四人生目標",
      "text": "四人生目標中，代表「Dharma（法、規範道德）」的吉祥三方宮位是哪三個宮？",
      "ansDisp": "1、5、9 宮",
      "accept": [
        "159",
        "159宮"
      ],
      "pool": [
        "1、5、9 宮",
        "2、6、10 宮",
        "3、7、11 宮",
        "4、8、12 宮"
      ],
      "rule": "1、5、9 宮為 Dharma（法）宮，代表倫理、美德與天賦；2/6/10 為 Artha（財）；3/7/11 為 Kama（樂）；4/8/12 為 Moksha（解脫）。",
      "mn": "從 1 宮起算每加 4 宮一組：1-5-9 法、2-6-10 財、3-7-11 樂、4-8-12 解脫。"
    },
    {
      "wkey": "bhava:kendra",
      "cat": "宮位分類",
      "text": "1、4、7、10 宮稱為角宮（Kendra），在印度占星中被稱為什麼聖殿？",
      "ansDisp": "毗濕奴聖殿（Vishnu Sthana）",
      "accept": [
        "毗濕奴聖殿",
        "vishnusthana"
      ],
      "pool": [
        "毗濕奴聖殿（Vishnu Sthana）",
        "濕婆聖殿",
        "梵天聖殿",
        "因陀羅聖殿"
      ],
      "rule": "毗濕奴是維持與保護之神，1、4、7、10 角宮如同桌子的四隻腳，維持整個出生盤的結構。",
      "mn": "維持者＝毗濕奴＝支撐命盤的四角宮。"
    },
    {
      "wkey": "bhava:dusthana",
      "cat": "宮位規則",
      "text": "關於凶宮（Dusthana Bhava：6、8、12 宮）的行星運作規則，下列何者正確？",
      "ansDisp": "凶星落入凶宮反而給予正面影響",
      "accept": [],
      "mcOnly": true,
      "pool": [
        "凶星落入凶宮反而給予正面影響",
        "吉星落入凶宮會讓該宮變得大吉",
        "凶宮主星落入任何宮位都是功能吉星",
        "6、8、12 宮又稱為成長宮"
      ],
      "rule": "位在 6、8、12 凶宮中的吉星，其所主掌的宮位狀態會受負面影響；凶星落入凶宮則被限制凶性，反而發揮正面作用。",
      "mn": "以毒攻毒：凶星進凶宮反吉，吉星進凶宮受損。"
    },
    {
      "wkey": "bhava:upachaya",
      "cat": "宮位分類",
      "text": "隨人生經驗累積而越走越強的「成長宮（Upachaya Bhava）」包含哪四個宮位？",
      "ansDisp": "3、6、10、11 宮",
      "accept": [
        "361011",
        "361011宮"
      ],
      "pool": [
        "3、6、10、11 宮",
        "1、4、7、10 宮",
        "6、8、12 宮",
        "2、5、9、11 宮"
      ],
      "rule": "3、6、10、11 宮為成長宮，凶星在這些宮位能被滋養而發展良好，且 10、11 宮內的行星都很強大。",
      "mn": "成長宮口訣：3、6、10、11 越老越強。"
    },
    {
      "wkey": "bhava:handwritten:5",
      "cat": "手寫筆記重點",
      "text": "根據文天鉅老師課堂強調，尋找「個人守護神祇（Ishta Devata）」應該看哪一個宮位？",
      "ansDisp": "第 5 宮（5 宮內行星，無星則看 5 宮主）",
      "accept": [
        "5宮",
        "第五宮"
      ],
      "pool": [
        "第 5 宮（5 宮內行星，無星則看 5 宮主）",
        "第 1 宮（上升星座主星）",
        "第 9 宮（宗教與靈性宮）",
        "第 12 宮（解脫宮）"
      ],
      "rule": "手寫重點：「個人的神祇，只有五宮的星才是個人神」。先看位於第 5 宮的行星；若無行星，則看第 5 宮的宮主星。",
      "mn": "5 宮＝咒語宮＋前世善行（Purva Punya），個人神只認 5 宮！"
    },
    {
      "wkey": "bhava:handwritten:2",
      "cat": "手寫筆記重點",
      "text": "為什麼第二宮（Dhana Bhava）在表徵中會出現「婚姻的死亡」？",
      "ansDisp": "因為第 2 宮是第 7 宮（婚姻）的第 8 宮",
      "accept": [],
      "mcOnly": true,
      "pool": [
        "因為第 2 宮是第 7 宮（婚姻）的第 8 宮",
        "因為第 2 宮由土星掌管",
        "因為第 2 宮屬於解脫宮",
        "因為第 2 宮代表第 12 宮的損失"
      ],
      "rule": "從第 7 宮（配偶宮）順數 8 個宮位即為第 2 宮，第 8 宮代表結束與驟變，因此第 2 宮也是婚姻的死亡（同時 2、7 宮主皆為 Maraka 死亡殺手行星）。",
      "mn": "宮位轉宮法：7 宮的第 8 宮＝2 宮。"
    }
  ],
  "bankLabel": "講義二：宮位"
}
]);
