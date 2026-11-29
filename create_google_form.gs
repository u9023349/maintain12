/**
 * 一鍵建立「小鐵人 12/13 陽明山山訓活動」Google 報名表單
 * 使用方式：
 * 1. 前往 https://script.google.com/ 點選「新專案」
 * 2. 將本檔案全部內容貼入編輯器並儲存
 * 3. 點選上方「執行」按鈕（函式選擇 createMountainTrainingForm）
 * 4. 初次執行請依畫面授權 Google 帳號存取表單權限
 * 5. 執行完成後，下方「執行記錄」會顯示【表單填寫連結】與【表單編輯連結】
 */
function createMountainTrainingForm() {
  var form = FormApp.create('🥾 12/13 小鐵人陽明山山訓活動報名表');

  form.setDescription(
    '📅 活動資訊\n' +
    '• 活動日期：12/13（日）\n' +
    '• 集合時間：07:00 集合點名（07:20 準時開爬，建議 06:45 前停車）\n' +
    '• 集合地點：陽明山國家公園 — 冷水坑旅客服務區前廣場（1號停車場）\n' +
    '• 訓練路線：兩段式約 10 公里（第一圈：冷水坑⇄七星東主峰；第二圈：冷水坑⇄擎天崗環形）｜總爬升約 580 公尺\n' +
    '• 12:00 返抵冷水坑：來賓介紹、發貼紙、阿嬤的灶腳便當 ＋ 12月份小鐵人慶生會（趕時間家庭領完便當即可解散）\n\n' +
    '⭐ 活動費用：\n' +
    '• 有入會：100 元／人\n' +
    '• 未入會及來賓：200 元／人\n' +
    '• 加上自行訂購的便當費用（招牌雙拼 $125、雞腿飯 $110、排骨飯 $100、蛋奶素 $110）\n' +
    '※ 請自行加總交給小掌櫃！\n\n' +
    '🌧️ 小鐵人是防水的！原則上風雨無阻不取消活動，請備妥保暖防風衣物與兩截式雨衣。'
  );
  form.setCollectEmail(false);
  form.setConfirmationMessage('感謝報名 12/13 陽明山山訓！請記得加總活動費與便當費交給小掌櫃，活動前一晚請留意 LINE 群組行前提醒。');

  // 1. 家庭名稱／主要聯絡人
  form.addTextItem()
    .setTitle('1. 家庭名稱／主要聯絡人暱稱（例如：芒果家）')
    .setRequired(true);

  // 2. 聯絡電話
  form.addTextItem()
    .setTitle('2. 聯絡人手機號碼（當日緊急聯繫用）')
    .setRequired(true);

  // 3. 參加人員明細
  form.addParagraphTextItem()
    .setTitle('3. 參加人員名單與身分（請列出每位參加者暱稱，並註明大人/小孩、有入會/未入會/來賓）')
    .setHelpText('範例：\n1. 小明（小孩／有入會）\n2. 爸爸（大人／有入會）\n3. 朋友小華（來賓／未入會）')
    .setRequired(true);

  // 4. 參加總人數
  var numChoices = ['0', '1', '2', '3', '4', '5', '6', '7', '8'];
  form.addListItem()
    .setTitle('4. 本次參加總人數')
    .setChoiceValues(['1', '2', '3', '4', '5', '6', '7', '8'])
    .setRequired(true);

  // 5. 費用人數統計
  form.addListItem()
    .setTitle('5. 有入會人數（100 元／人）')
    .setChoiceValues(numChoices)
    .setRequired(true);

  form.addListItem()
    .setTitle('6. 未入會及來賓人數（200 元／人）')
    .setChoiceValues(numChoices)
    .setRequired(true);

  // 6. 便當訂購（阿嬤的灶腳）
  form.addSectionHeaderItem()
    .setTitle('🍱 便當訂購（阿嬤的灶腳 — 北投區自強街123號）')
    .setHelpText('若不訂購便當，以下數量請選 0。');

  form.addListItem()
    .setTitle('7. 招牌雙拼（$125／份）數量')
    .setChoiceValues(numChoices)
    .setRequired(true);

  form.addListItem()
    .setTitle('8. 雞腿飯（$110／份）數量')
    .setChoiceValues(numChoices)
    .setRequired(true);

  form.addListItem()
    .setTitle('9. 排骨飯（$100／份）數量')
    .setChoiceValues(numChoices)
    .setRequired(true);

  form.addListItem()
    .setTitle('10. 蛋奶素（$110／份）數量')
    .setChoiceValues(numChoices)
    .setRequired(true);

  // 7. 慶生與備註
  form.addTextItem()
    .setTitle('11. 12月份小鐵人壽星暱稱（無則免填）')
    .setRequired(false);

  form.addCheckboxItem()
    .setTitle('12. 活動安全與保險確認')
    .setChoiceValues([
      '我已了解當日 07:00 報到時須簽署活動保險，並會為孩子準備保暖防風衣物、兩截式雨衣與足夠飲水'
    ])
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle('13. 其他備註（例如：僅走第一圈、需特別關照事項、飲食禁忌等）')
    .setRequired(false);

  Logger.log('✅ Google 表單建立完成！');
  Logger.log('🔗 填寫連結（貼給大家報名用）：' + form.getPublishedUrl());
  Logger.log('✏️ 編輯連結（後台查看回覆用）：' + form.getEditUrl());
}
