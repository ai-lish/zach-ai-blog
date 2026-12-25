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
    { part: 3, title: '海島', topic: '上不了岸，怎樣量島的高和遠', cover: undefined },
  ],
};
