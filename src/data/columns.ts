import type { CollectionEntry } from 'astro:content';
import { AI_WORKFLOW_SERIES } from './ai-workflow-timeline';
import { MATH_STORY } from './math-story';

/**
 * 專欄資料集中在這裏；首頁卡片、導覽列及文章頁都由此讀取。
 * 新增專欄：在 COLUMNS 加一項。以 category 分類的專欄，另須在 content.config.ts 的 category 加入相同 id。
 * 有預定集數的專欄填 total 及 unit，首頁會顯示進度。
 */
type Post = CollectionEntry<'posts'>;

export interface Column {
  id: string;
  name: string;
  kind: string;
  audience: string;
  description: string;
  /** 專欄頁路徑（不含 base）；沒有專欄頁時，首頁卡片連到最新一篇。 */
  path?: string;
  total?: number;
  unit: string;
  /** 暫停的專欄不在首頁顯示；專欄頁及文章保留，重開時刪去此項。 */
  paused?: boolean;
  matches: (post: Post) => boolean;
}

export const COLUMNS: Column[] = [
  {
    id: 'ai-workflow',
    name: AI_WORKFLOW_SERIES.title,
    kind: 'AI 協作系列',
    audience: '教育同工',
    description: '由一個 AI 到一隊 AI，記下分工、審閱和出錯的經過。',
    total: AI_WORKFLOW_SERIES.episodes.length,
    unit: '講',
    matches: ({ data }) => data.series === AI_WORKFLOW_SERIES.id,
  },
  {
    id: 'math-story',
    name: MATH_STORY.title,
    kind: '歷史數學小說',
    audience: '中學生',
    description: '中二學生余問回到三國，跟着劉徽找答案：圓周率怎樣算，爬不上的山和到不了的島又怎樣量。',
    path: 'math-story/',
    total: MATH_STORY.total,
    unit: '集',
    matches: ({ data }) => data.category === 'math-story',
  },
  {
    id: 'material-design',
    name: '教材設計記錄',
    kind: '教學筆記',
    audience: '教育同工',
    description: '由學習目標到修訂，記下教材為甚麼這樣設計。',
    path: 'material-design/',
    unit: '篇',
    matches: ({ data }) => data.category === 'material-design',
  },
  {
    id: 'econ-math',
    name: '經濟學數學實作體驗',
    kind: '實作筆記',
    audience: '對金融數學有興趣的讀者',
    description: '把經濟學和金融數學的概念用在影片和模擬實驗。',
    path: 'econ-math/',
    unit: '篇',
    paused: true,
    matches: ({ data }) => data.category === 'econ-math',
  },
];

export const columnOf = (post: Post) => COLUMNS.find((column) => column.matches(post));
