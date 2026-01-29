// app.js
App({
  onLaunch() {
    // Determine the user's screen information
    const systemInfo = wx.getSystemInfoSync();
    this.globalData.systemInfo = systemInfo;
  },
  globalData: {
    userInfo: null,
    systemInfo: null
  }
})
