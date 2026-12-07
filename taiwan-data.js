/* ===================================================
   Taiwan Cities, Districts, Address Parser & MRT/Landmarks
   =================================================== */

const TAIWAN_DISTRICTS = {
  '台北市': ['中正區', '大同區', '中山區', '松山區', '大安區', '萬華區', '信義區', '士林區', '北投區', '內湖區', '南港區', '文山區'],
  '新北市': ['板橋區', '三重區', '中和區', '永和區', '新莊區', '新店區', '土城區', '蘆洲區', '樹林區', '汐止區', '鶯歌區', '三峽區', '淡水區', '瑞芳區', '五股區', '泰山區', '林口區', '深坑區', '石碇區', '坪林區', '三芝區', '石門區', '八里區', '平溪區', '雙溪區', '貢寮區', '金山區', '萬里區', '烏來區'],
  '基隆市': ['仁愛區', '信義區', '中正區', '中山區', '安樂區', '暖暖區', '七堵區'],
  '桃園市': ['桃園區', '中壢區', '平鎮區', '八德區', '楊梅區', '蘆竹區', '大溪區', '龍潭區', '龜山區', '大園區', '觀音區', '新屋區', '復興區'],
  '新竹市': ['東區', '北區', '香山區'],
  '新竹縣': ['竹北市', '竹東鎮', '新埔鎮', '關西鎮', '湖口鄉', '新豐鄉', '芎林鄉', '橫山鄉', '北埔鄉', '寶山鄉', '峨眉鄉', '尖石鄉', '五峰鄉'],
  '苗栗縣': ['苗栗市', '頭份市', '竹南鎮', '後龍鎮', '通霄鎮', '苑裡鎮', '卓蘭鎮', '造橋鄉', '西湖鄉', '頭屋鄉', '公館鄉', '銅鑼鄉', '三義鄉', '大湖鄉', '獅潭鄉', '三灣鄉', '南庄鄉', '泰安鄉'],
  '台中市': ['中區', '東區', '南區', '西區', '北區', '北屯區', '西屯區', '南屯區', '太平區', '大里區', '霧峰區', '烏日區', '豐原區', '后里區', '石岡區', '東勢區', '和平區', '新社區', '潭子區', '大雅區', '神岡區', '大肚區', '沙鹿區', '龍井區', '梧棲區', '清水區', '大甲區', '外埔區', '大安區'],
  '彰化縣': ['彰化市', '員林市', '和美鎮', '鹿港鎮', '溪湖鎮', '二林鎮', '田中鎮', '北斗鎮', '花壇鄉', '芬園鄉', '大村鄉', '永靖鄉', '伸港鄉', '線西鄉', '福興鄉', '秀水鄉', '埔心鄉', '埔鹽鄉', '大城鄉', '芳苑鄉', '竹塘鄉', '社頭鄉', '二水鄉', '田尾鄉', '埤頭鄉', '溪州鄉'],
  '南投縣': ['南投市', '埔里鎮', '草屯鎮', '竹山鎮', '集集鎮', '名間鄉', '鹿谷鄉', '中寮鄉', '魚池鄉', '國姓鄉', '水里鄉', '信義鄉', '仁愛鄉'],
  '雲林縣': ['斗六市', '斗南鎮', '虎尾鎮', '西螺鎮', '土庫鎮', '北港鎮', '古坑鄉', '大埤鄉', '莿桐鄉', '林內鄉', '二崙鄉', '崙背鄉', '麥寮鄉', '東勢鄉', '褒忠鄉', '台西鄉', '元長鄉', '四湖鄉', '口湖鄉', '水林鄉'],
  '嘉義市': ['東區', '西區'],
  '嘉義縣': ['太保市', '朴子市', '布袋鎮', '大林鎮', '民雄鄉', '溪口鄉', '新港鄉', '六腳鄉', '東石鄉', '義竹鄉', '鹿草鄉', '水上鄉', '中埔鄉', '竹崎鄉', '梅山鄉', '番路鄉', '大埔鄉', '阿里山鄉'],
  '台南市': ['中西區', '東區', '南區', '北區', '安平區', '安南區', '永康區', '歸仁區', '新化區', '左鎮區', '玉井區', '楠西區', '南化區', '仁德區', '關廟區', '龍崎區', '官田區', '麻豆區', '佳里區', '西港區', '七股區', '將軍區', '學甲區', '北門區', '新營區', '後壁區', '白河區', '東山區', '六甲區', '下營區', '柳營區', '鹽水區', '善化區', '大內區', '山上區', '新市區', '安定區'],
  '高雄市': ['楠梓區', '左營區', '鼓山區', '三民區', '鹽埕區', '前金區', '新興區', '苓雅區', '前鎮區', '旗津區', '小港區', '鳳山區', '林園區', '大寮區', '大樹區', '大社區', '仁武區', '鳥松區', '岡山區', '橋頭區', '燕巢區', '田寮區', '阿蓮區', '路竹區', '湖內區', '茄萣區', '永安區', '彌陀區', '梓官區', '旗山區', '美濃區', '六龜區', '甲仙區', '杉林區', '內門區', '茂林區', '桃源區', '那瑪夏區'],
  '屏東縣': ['屏東市', '潮州鎮', '東港鎮', '恆春鎮', '萬丹鄉', '長治鄉', '麟洛鄉', '九如鄉', '里港鄉', '鹽埔鄉', '高樹鄉', '萬巒鄉', '內埔鄉', '竹田鄉', '新埤鄉', '枋寮鄉', '新園鄉', '崁頂鄉', '林邊鄉', '南州鄉', '佳冬鄉', '琉球鄉', '車城鄉', '滿州鄉', '枋山鄉', '三地門鄉', '霧台鄉', '瑪家鄉', '泰武鄉', '來義鄉', '春日鄉', '獅子鄉', '牡丹鄉'],
  '宜蘭縣': ['宜蘭市', '羅東鎮', '蘇澳鎮', '頭城鎮', '礁溪鄉', '壯圍鄉', '員山鄉', '冬山鄉', '五結鄉', '三星鄉', '大同鄉', '南澳鄉'],
  '花蓮縣': ['花蓮市', '鳳林鎮', '玉里鎮', '新城鄉', '吉安鄉', '壽豐鄉', '光復鄉', '豐濱鄉', '瑞穗鄉', '富里鄉', '秀林鄉', '萬榮鄉', '卓溪鄉'],
  '台東縣': ['台東市', '成功鎮', '關山鎮', '卑南鄉', '大武鄉', '太麻里鄉', '東河鄉', '長濱鄉', '鹿野鄉', '池上鄉', '綠島鄉', '延平鄉', '海端鄉', '達仁鄉', '金峰鄉', '蘭嶼鄉'],
  '澎湖縣': ['馬公市', '湖西鄉', '白沙鄉', '西嶼鄉', '望安鄉', '七美鄉'],
  '金門縣': ['金城鎮', '金湖鎮', '金沙鎮', '金寧鄉', '烈嶼鄉', '烏坵鄉'],
  '連江縣': ['南竿鄉', '北竿鄉', '莒光鄉', '東引鄉']
};

const LANDMARK_GROUPS = [
  {
    group: '🔵 捷運板南線（藍線）',
    options: [
      '捷運台北車站', '捷運西門', '捷運善導寺', '捷運忠孝新生', '捷運忠孝復興',
      '捷運忠孝敦化', '捷運國父紀念館', '捷運市政府', '捷運永春', '捷運後山埤',
      '捷運南港展覽館', '捷運江子翠', '捷運新埔', '捷運板橋', '捷運府中', '捷運亞東醫院'
    ]
  },
  {
    group: '🔴 捷運淡水信義線（紅線）',
    options: [
      '捷運淡水', '捷運北投', '捷運石牌', '捷運芝山', '捷運士林', '捷運劍潭',
      '捷運圓山', '捷運民權西路', '捷運雙連', '捷運中山', '捷運中正紀念堂',
      '捷運東門', '捷運大安森林公園', '捷運大安', '捷運信義安和', '捷運台北101/世貿', '捷運象山'
    ]
  },
  {
    group: '🟢 捷運松山新店線（綠線）',
    options: [
      '捷運松山', '捷運南京三民', '捷運台北小巨蛋', '捷運南京復興', '捷運松江南京',
      '捷運北門', '捷運古亭', '捷運台電大樓', '捷運公館', '捷運景美', '捷運大坪林', '捷運新店'
    ]
  },
  {
    group: '🟠 捷運中和新蘆線（橘線）',
    options: [
      '捷運大橋頭', '捷運中山國小', '捷運行天宮', '捷運頂溪', '捷運永安市場',
      '捷運景安', '捷運南勢角', '捷運三重', '捷運菜寮', '捷運新莊', '捷運輔大', '捷運蘆洲'
    ]
  },
  {
    group: '🟤 捷運文湖線（棕線）',
    options: [
      '捷運大直', '捷運劍南路', '捷運西湖', '捷運港墘', '捷運內湖',
      '捷運中山國中', '捷運科技大樓', '捷運六張犁', '捷運萬芳醫院', '捷運木柵', '捷運動物園'
    ]
  },
  {
    group: '📍 熱門商圈與地標',
    options: [
      '中山商圈 / 赤峰街', '大稻埕商圈 / 迪化街', '北車地下街Y區', '大安森林公園',
      '天文館 / 科教館', '東區商圈', '信義計畫區', '華山文創園區',
      '松菸文創園區', '富錦街 / 民生社區', '永康街', '師大商圈', '公館商圈',
      '西門町', '天母商圈', '陽明山', '內湖科學園區', '大直美麗華',
      '新板特區', '淡水商圈 / 老街', '林口三井 Outlet', '九份 / 瑞芳',
      '桃園高鐵 / 青埔', '新竹巨城', '台中勤美誠品', '台中逢甲', '台南中西區', '高雄駁二 / 鹽埕'
    ]
  }
];

// Build reverse map for unique districts (prioritizing 台北市 / 新北市 when shared names like 中山區/大安區 appear without city)
const DISTRICT_TO_CITY_PRIORITY = {};
Object.keys(TAIWAN_DISTRICTS).forEach(city => {
  TAIWAN_DISTRICTS[city].forEach(dist => {
    if (!DISTRICT_TO_CITY_PRIORITY[dist]) {
      DISTRICT_TO_CITY_PRIORITY[dist] = city;
    }
  });
});

/**
 * Parse a Taiwan address string into { city, district }.
 * Examples:
 * - "106台北市大安區忠孝東路四段181巷" -> { city: "台北市", district: "大安區" }
 * - "臺北市信義區松壽路11號" -> { city: "台北市", district: "信義區" }
 * - "台灣新北市板橋區文化路一段" -> { city: "新北市", district: "板橋區" }
 * - "大安區永康街10號" -> { city: "台北市", district: "大安區" }
 * - "台北中山" -> { city: "台北市", district: "中山區" }
 */
function parseTaiwanAddress(raw) {
  if (!raw || typeof raw !== 'string') return { city: '', district: '' };

  let text = raw
    .trim()
    .replace(/臺/g, '台')
    .replace(/^(中華民國|台灣省|台灣|Taiwan)\s*/i, '')
    .replace(/^\d{3,6}\s*/, '')
    .replace(/[\s,，]+/g, '');

  if (!text) return { city: '', district: '' };

  const cities = Object.keys(TAIWAN_DISTRICTS);
  let foundCity = '';
  let remainder = text;

  // 1. Exact city match (e.g. 台北市, 新北市, 台中市...)
  for (const city of cities) {
    const idx = text.indexOf(city);
    if (idx !== -1) {
      foundCity = city;
      remainder = text.slice(idx + city.length);
      break;
    }
  }

  // 2. Shorthand city match without 市/縣 (e.g. "台北大安", "新北板橋", "台中西區")
  if (!foundCity) {
    for (const city of cities) {
      const shortName = city.slice(0, -1); // e.g. 台北, 新北, 台中
      if (text.startsWith(shortName)) {
        foundCity = city;
        remainder = text.slice(shortName.length);
        break;
      }
    }
  }

  let foundDistrict = '';

  // 3. Match district within foundCity
  if (foundCity) {
    const distList = TAIWAN_DISTRICTS[foundCity] || [];
    for (const dist of distList) {
      if (remainder.includes(dist)) {
        foundDistrict = dist;
        break;
      }
    }
    // Shorthand district without 區/鄉/鎮/市 (e.g. "台北中山" -> "中山區", "台北大安" -> "大安區")
    if (!foundDistrict) {
      for (const dist of distList) {
        const shortDist = dist.slice(0, -1);
        if (shortDist.length >= 2 && remainder.startsWith(shortDist)) {
          foundDistrict = dist;
          break;
        }
      }
    }
    // Generic fallback regex if someone writes a valid suffix
    if (!foundDistrict) {
      const m = remainder.match(/^([\u4e00-\u9fa5]{1,3}[區鄉鎮市])/);
      if (m) foundDistrict = m[1];
    }
  } else {
    // 4. No city written — try matching any district directly (e.g. "大安區永康街" or "板橋區文化路")
    const m = text.match(/([\u4e00-\u9fa5]{1,3}[區鄉鎮市])/);
    if (m && DISTRICT_TO_CITY_PRIORITY[m[1]]) {
      foundDistrict = m[1];
      foundCity = DISTRICT_TO_CITY_PRIORITY[foundDistrict];
    } else {
      // Check known district full names anywhere in text
      for (const dist of Object.keys(DISTRICT_TO_CITY_PRIORITY)) {
        if (text.includes(dist)) {
          foundDistrict = dist;
          foundCity = DISTRICT_TO_CITY_PRIORITY[dist];
          break;
        }
      }
    }
  }

  return { city: foundCity, district: foundDistrict };
}

const EXPERIENCE_IDEAS = [
  // 🎨 靜態・慢節奏
  { name: '特殊影廳 / 特色戲院看電影', style: 'static', vibe: '光點華山、誠品電影院或露天電影', reservation: 'yes', dateFriendly: 'yes', price: '$300–500' },
  { name: '大安森林公園 / 河濱草地野餐', style: 'static', vibe: '買好咖啡甜點鋪野餐墊放空聊天', reservation: 'no', dateFriendly: 'yes', price: '$200–400' },
  { name: '看美術館 / 沉浸式特展', style: 'static', vibe: '北美館、當代藝術館、松菸或華山特展', reservation: 'depends', dateFriendly: 'yes', price: '$100–450' },
  { name: '手作金工戒指 / 銀飾體驗', style: 'static', vibe: '親手敲打完成專屬飾品，很有紀念感', reservation: 'yes', dateFriendly: 'yes', price: '$1,500–2,500' },
  { name: '手拉坏陶藝體驗', style: 'static', vibe: '做一個自己的馬克杯或小盤子', reservation: 'yes', dateFriendly: 'yes', price: '$800–1,400' },
  { name: 'Tufting 手作地毯槍', style: 'static', vibe: '紓壓又有趣，完成品可以帶回家擺', reservation: 'yes', dateFriendly: 'yes', price: '$1,600–2,500' },
  { name: '手作調香 / 香氛蠟燭', style: 'static', vibe: '調一瓶代表自己味道的香水或蠟燭', reservation: 'yes', dateFriendly: 'yes', price: '$900–1,800' },
  { name: 'Live House 聽獨立樂團演出', style: 'static', vibe: 'Legacy、The Wall、女巫店感受現場音浪', reservation: 'yes', dateFriendly: 'yes', price: '$500–1,200' },
  { name: '爵士酒吧小酌聽現場演奏', style: 'static', vibe: '下班或週末晚上微醺聽 Jazz', reservation: 'yes', dateFriendly: 'yes', price: '$500–900' },
  { name: '現場脫口秀 / 喜劇俱樂部', style: 'static', vibe: '卡米地或現場喜劇演出，輕鬆大笑一晚', reservation: 'yes', dateFriendly: 'yes', price: '$400–800' },
  { name: '逛週末特色市集 / 二手市集', style: 'static', vibe: '四四南村、華山、天母或大稻埕市集挖寶', reservation: 'no', dateFriendly: 'yes', price: '免費入場' },
  { name: '北投 / 烏來 / 礁溪泡溫泉', style: 'static', vibe: '秋冬泡湯徹底充電，順便吃在地小吃', reservation: 'depends', dateFriendly: 'yes', price: '$500–1,500' },
  { name: '貓空泡茶看台北夜景', style: 'static', vibe: '搭纜車上山吹風泡茶聊天', reservation: 'depends', dateFriendly: 'yes', price: '$300–600' },
  { name: '密室逃脫 / 劇本殺', style: 'static', vibe: '跟朋友一起動腦解謎，互動感拉滿', reservation: 'yes', dateFriendly: 'depends', price: '$600–900' },
  { name: '底片相機 / 復古拍貼城市散步', style: 'static', vibe: '帶一台傻瓜底片機隨手紀錄生活瞬間', reservation: 'no', dateFriendly: 'yes', price: '$300–600' },

  // ⚡ 動態・戶外與刺激
  { name: '參加一場戶外 / 山裡音樂節', style: 'active', vibe: '大港開唱、浪人祭、浮現祭或森林音樂節', reservation: 'yes', dateFriendly: 'yes', price: '$1,500–3,500' },
  { name: '卡丁車 / 大鵬灣賽車體驗', style: 'active', vibe: '體驗貼地過彎的速度感與腎上腺素', reservation: 'depends', dateFriendly: 'depends', price: '$500–2,000' },
  { name: '室內抱石攀岩新手體驗', style: 'active', vibe: '最近超夯的運動，新手也能很快上手', reservation: 'depends', dateFriendly: 'yes', price: '$350–550' },
  { name: 'SUP 立槳看日出 / 獨木舟', style: 'active', vibe: '清晨在海上看日出，畫面跟記憶都超猛', reservation: 'yes', dateFriendly: 'yes', price: '$1,200–2,000' },
  { name: '東北角 / 宜蘭烏石港新手衝浪課', style: 'active', vibe: '夏天必解鎖一次站在浪板上的感覺', reservation: 'yes', dateFriendly: 'depends', price: '$1,200–1,800' },
  { name: '懶人露營 Glamping', style: 'active', vibe: '免搭帳篷就能在山裡烤肉、生火看星星', reservation: 'yes', dateFriendly: 'yes', price: '$2,500–5,000' },
  { name: '河濱單車騎行（大稻埕 → 淡水）', style: 'active', vibe: '租 UBike 沿著河濱吹風騎到淡水吃小吃', reservation: 'no', dateFriendly: 'yes', price: '$100–300' },
  { name: '輕健行步道（茶壺山 / 象山 / 抹茶山）', style: 'active', vibe: '流點汗換一整片山海大景，超有成就感', reservation: 'no', dateFriendly: 'depends', price: '免費' },
  { name: '合歡山看銀河 / 陽明山擎天崗放空', style: 'active', vibe: '遠離城市光害看滿天星空或大草原', reservation: 'no', dateFriendly: 'yes', price: '交通自理' },
  { name: '室內射箭場 / 飛鏢吧 / 保齡球', style: 'active', vibe: '雨天也能玩的小比賽，輕鬆炒熱氣氛', reservation: 'depends', dateFriendly: 'yes', price: '$250–500' },
  { name: '小巨蛋冰宮滑冰 / 室內滑雪機', style: 'active', vibe: '平常少見的動態體驗，新鮮感滿分', reservation: 'depends', dateFriendly: 'yes', price: '$300–1,200' },
  { name: '兩天一夜搭火車隨性小旅行', style: 'active', vibe: '挑個週末去台南、花蓮、宜蘭或台中純粹吃喝放空', reservation: 'yes', dateFriendly: 'yes', price: '$3,000–6,000' }
];

window.TAIWAN_DATA = {
  TAIWAN_DISTRICTS,
  LANDMARK_GROUPS,
  EXPERIENCE_IDEAS,
  parseTaiwanAddress
};
