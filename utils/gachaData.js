// utils/gachaData.js

export const OPERATORS = [
  { id: '001', name: '先锋干员A', rarity: 5, isTarget: true },
  { id: '002', name: '狙击干员B', rarity: 6, isTarget: false },
  // 更多干员...
];

export const POOLS = {
  pool001: {
    name: '标准卡池',
    operators: ['001', '002'], // 干员ID列表
    featuredSixStar: ['002'] // 高光六星干员
  },
  // 更多卡池...
};