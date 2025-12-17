// pages/gallery/gallery.js
import { loadRecords } from '../../utils/storage';
import { OPERATORS } from '../../utils/gachaData';

Page({
  data: {
    operators: [],
    ownedSet: new Set(),
    filterRarity: 'all', // 'all', 5, 6
    filterClass: 'all' ,  // 'all', '狙击', '术师', ...
    allClasses: ['all', '先锋', '近卫', '重装', '狙击', '术师', '医疗', '辅助', '特种']
  },

  onLoad() {
    this.loadGalleryData();
  },

  loadGalleryData() {
    const records = loadRecords();
    const ownedNames = new Set(records.map(r => r.operator));
    
    // 获取所有职业类型（去重）
    const classes = [...new Set(Object.values(OPERATORS).map(op => op.class))].sort();
    const allClasses = ['all', ...classes];

    // 构建展示列表
    const operators = Object.values(OPERATORS).map(op => ({
      ...op,
      owned: ownedNames.has(op.name)
    }));

    this.setData({
      operators,
      ownedSet: ownedNames,
      allClasses
    });
    this.applyFilters();
  },

  applyFilters() {
    const { operators, filterRarity, filterClass } = this.data;
    let filtered = operators;

    if (filterRarity !== 'all') {
      filtered = filtered.filter(op => op.rarity === parseInt(filterRarity));
    }
    if (filterClass !== 'all') {
      filtered = filtered.filter(op => op.class === filterClass);
    }

    this.setData({ filteredOperators: filtered });
  },

  onRarityFilterChange(e) {
    this.setData({ filterRarity: e.detail.value }, this.applyFilters);
  },

  onClassFilterChange(e) {
    this.setData({ filterClass: e.detail.value }, this.applyFilters);
  }
});