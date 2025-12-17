// utils/storage.js

function loadRecords() {
  return new Promise((resolve, reject) => {
    wx.getStorage({
      key: 'gachaRecords',
      success(res) {
        resolve(JSON.parse(res.data));
      },
      fail() {
        resolve([]); // 如果没有记录，则返回空数组
      }
    });
  });
}

function saveRecord(record) {
  return loadRecords().then(records => {
    records.push(record);
    wx.setStorage({
      key: 'gachaRecords',
      data: JSON.stringify(records),
      success() {
        console.log('Record saved successfully');
      },
      fail(error) {
        console.error('Failed to save record:', error);
      }
    });
  });
}

export { loadRecords, saveRecord };