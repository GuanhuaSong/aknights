// pages/analysis/analysis.js
import { loadRecords } from '../../utils/storage';
import { POOLS } from '../../utils/gachaData';

Page({
  data: {
    total: 0,
    sixStarCount: 0,
    fiveStarCount: 0,
    sixStarRate: '0.00',
    fiveStarRate: '0.00',
    offTargetRate: '0.00',
    poolStats: []
  },

  onLoad() {
    this.analyzeData();
  },

  onShow() {
    // 每次进入页面重新分析（支持新增记录后刷新）
    this.analyzeData();
  },

  analyzeData() {
    const records = loadRecords();
    const total = records.length;

    if (total === 0) {
      this.setData({
        total: 0,
        sixStarCount: 0,
        fiveStarCount: 0,
        sixStarRate: '0.00',
        fiveStarRate: '0.00',
        offTargetRate: '0.00',
        poolStats: []
      });
      return;
    }

    const sixStars = records.filter(r => r.rarity === 6);
    const fiveStars = records.filter(r => r.rarity === 5);
    const offTargets = sixStars.filter(r => !r.isTarget);

    // 按卡池聚合
    const poolMap = {};
    records.forEach(r => {
      if (!poolMap[r.pool]) {
        poolMap[r.pool] = { total: 0, six: 0, off: 0 };
      }
      poolMap[r.pool].total++;
      if (r.rarity === 6) {
        poolMap[r.pool].six++;
        if (!r.isTarget) poolMap[r.pool].off++;
      }
    });

    const poolStats = Object.entries(poolMap).map(([key, stat]) => {
      const poolName = POOLS[key]?.name || key;
      const sixRate = (stat.six / stat.total * 100).toFixed(2);
      const offRate = stat.six > 0 ? (stat.off / stat.six * 100).toFixed(2) : '0.00';
      return {
        name: poolName,
        total: stat.total,
        sixCount: stat.six,
        sixRate: sixRate + '%',
        offRate: offRate + '%'
      };
    });

    this.setData({
      total,
      sixStarCount: sixStars.length,
      fiveStarCount: fiveStars.length,
      sixStarRate: (sixStars.length / total * 100).toFixed(2) + '%',
      fiveStarRate: (fiveStars.length / total * 100).toFixed(2) + '%',
      offTargetRate: sixStars.length > 0
        ? (offTargets.length / sixStars.length * 100).toFixed(2) + '%'
        : '0.00%',
      poolStats
    });
  },

  // 刷新数据
  onPullDownRefresh() {
    this.analyzeData();
    wx.stopPullDownRefresh();
  }
});