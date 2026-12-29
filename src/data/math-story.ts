/**
 * 《敢問其術》各集。出版新一集時：
 * 1. 文章 frontmatter 用 category: math-story，並填 seriesPart；
 * 2. 只在這裏列出已出版及正在準備的集數，未定稿的不列；
 * 3. 出版時填 cover，首頁「最新連載」會用這張圖。
 */
export const MATH_STORY = {
  title: '敢問其術',
  total: 9,
  episodes: [
    { part: 1, title: '三是哪裏來的', topic: '割圓術與圓周率', cover: 'ep01/s4.webp' },
    { part: 2, title: '望山', topic: '不上山，怎樣量山高', cover: 'ep02/s3.webp' },
    { part: 3, title: '兩個都沒有說謊', topic: '上不了岸，怎樣量島有多遠', cover: 'ep03/s5.webp' },
    { part: 4, title: '第七個人', topic: '一時多了錢，一時欠了錢，怎樣查出人數', cover: 'ep04/s3.webp' },
    { part: 5, title: '名冊', topic: '人數有多有少，怎樣分才公平', cover: 'ep05/s3.webp' },
  ],
  /** 時代小年表：專欄頁使用。current 是故事發生的一年。 */
  era: [
    { year: 208, event: '赤壁之戰，曹操的船隊被火攻' },
    { year: 220, event: '曹丕稱帝，魏國成立' },
    { year: 263, event: '劉徽為《九章算術》作注，故事就在這一年', current: true },
    { year: 280, event: '吳國滅亡，三國時代結束' },
  ],
};
