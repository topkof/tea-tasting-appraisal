export const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
export const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
export const STORAGE_QUOTA = 10 * 1024 * 1024;
export const MAX_RECORDS = 100;
export const AI_SERVICE_TIMEOUT = 30000;

export const TEA_CATEGORIES = {
  green: '绿茶',
  black: '红茶',
  oolong: '乌龙茶',
  white: '白茶',
  yellow: '黄茶',
  dark: '黑茶',
  scented: '花茶',
} as const;

export const QUALITY_GRADES = {
  special: '特级',
  first: '一级',
  second: '二级',
  third: '三级',
  regular: '普通',
} as const;

export const BREWING_GUIDES: Record<string, any> = {
  龙井: {
    temperature: 85,
    time: 120,
    ratio: '1:50',
    steps: [
      { order: 1, description: '将茶杯预热' },
      { order: 2, description: '放入3-5克龙井茶叶' },
      { order: 3, description: '注入85℃热水至七分满' },
      { order: 4, description: '静置1-2分钟' },
      { order: 5, description: '即可饮用' },
    ],
    tips: [
      '水温不宜过高，以免破坏茶叶中的维生素C',
      '建议使用透明玻璃杯，便于观察茶叶舒展',
      '第一泡建议在30秒后倒掉，称为洗茶',
    ],
    tools: ['玻璃杯', '水温计', '茶叶罐'],
  },
  普洱: {
    temperature: 100,
    time: 180,
    ratio: '1:20',
    steps: [
      { order: 1, description: '用热水烫洗茶具' },
      { order: 2, description: '放入5-8克普洱茶饼' },
      { order: 3, description: '注入100℃沸水' },
      { order: 4, description: '快速倒掉第一泡（洗茶）' },
      { order: 5, description: '再次注入沸水，静置2-3分钟' },
      { order: 6, description: '即可饮用' },
    ],
    tips: [
      '普洱茶适合多次冲泡，每次可适当延长冲泡时间',
      '水温必须达到100℃',
      '紫砂壶是冲泡普洱茶的最佳器具',
    ],
    tools: ['紫砂壶', '沸水', '茶盘'],
  },
};
