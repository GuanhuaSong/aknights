// pages/export/export.js
import { loadRecords } from '../../utils/storage';
import { exportToExcel } from '../../utils/excelExporter';

Page({
  data: {
    recordCount: 0
  },

  onLoad() {
    const count = loadRecords().length;
    this.setData({ recordCount: count });
  },

  exportJSON() {
    const records = loadRecords();
    if (records.length === 0) {
      wx.showToast({ title: '无记录可导出', icon: 'none' });
      return;
    }
    const jsonStr = JSON.stringify(records, null, 2);
    wx.setClipboardData({
      data: jsonStr,
      success: () => {
        wx.showToast({ title: 'JSON已复制到剪贴板' });
      }
    });
  },

  exportExcel() {
    const records = loadRecords();
    if (records.length === 0) {
      wx.showToast({ title: '无记录可导出', icon: 'none' });
      return;
    }
    exportToExcel(records);
  }
});