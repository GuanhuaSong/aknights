// pages/index/index.js
import { addRecord } from '../../utils/storage';
import { POOLS } from '../../utils/gachaData';

Page({
  data: {
    pools: Object.entries(POOLS).map(([key, val]) => ({ key, name: val.name })),
    selectedPool: '',
    selectedPoolName: '请选择卡池', // ← 用于 WXML 安全显示
    operator: '',
    rarity: 6,
    isTarget: false,
    timestamp: ''
  },

  onLoad() {
    const now = new Date();
    const localISO = now.toISOString().slice(0, 16); // "YYYY-MM-DDTHH:mm"
    this.setData({ timestamp: localISO });
  },

  onPoolChange(e) {
    const poolKey = e.detail.value;
    const pool = this.data.pools.find(p => p.key === poolKey);
    this.setData({
      selectedPool: poolKey,
      selectedPoolName: pool ? pool.name : '请选择卡池'
    });
  },

  onOperatorInput(e) {
    this.setData({ operator: e.detail.value.trim() });
  },

  onRarityChange(e) {
    this.setData({ rarity: parseInt(e.detail.value) });
  },

  onIsTargetChange(e) {
    this.setData({ isTarget: e.detail.value.includes('true') });
  },

  onTimeChange(e) {
    this.setData({ timestamp: e.detail.value });
  },

  submitForm() {
    const { selectedPool, operator, rarity, isTarget, timestamp } = this.data;

    if (!selectedPool) {
      wx.showToast({ title: '请选择卡池', icon: 'none' });
      return;
    }
    if (!operator) {
      wx.showToast({ title: '请输入干员名称', icon: 'none' });
      return;
    }

    const timeMs = new Date(timestamp).getTime();
    if (isNaN(timeMs)) {
      wx.showToast({ title: '时间格式无效', icon: 'none' });
      return;
    }

    const record = {
      pool: selectedPool,
      operator: operator,
      rarity: rarity,
      isTarget: isTarget,
      timestamp: timeMs
    };

    addRecord(record);
    wx.showToast({ title: '记录已保存', icon: 'success' });

    // 清空部分字段，保留卡池和时间
    this.setData({
      operator: '',
      rarity: 6,
      isTarget: false
    });
  },

  // 快捷填充示例（可选）
  fillExample() {
    this.setData({
      selectedPool: '2024_12_winter',
      selectedPoolName: '2024 冬活限定寻访', // 确保名称匹配你的 POOLS 数据
      operator: 'W',
      rarity: 6,
      isTarget: true
    });
  }
});