/**
 * 12/13 陽明山山訓 8 字型路線互動地圖（Leaflet + OpenStreetMap）
 */
(function () {
    var el = document.getElementById('trail-map');
    if (!el || typeof L === 'undefined') return;

    var map = L.map('trail-map').setView([25.1678, 121.5665], 15);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 18,
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    // 第一圈：冷水坑 -> 夢幻湖 -> 七星東峰 -> 七星主峰（去回）
    var loop1 = [
        [25.1666, 121.5637], // 冷水坑遊客服務區
        [25.1662, 121.5618], // 冷水坑登山口階梯
        [25.1667, 121.5597], // 夢幻湖觀景台
        [25.1680, 121.5588], // 教育廣播電台叉路
        [25.1694, 121.5582], // 七星公園叉路
        [25.1705, 121.5578], // 七星山東峰
        [25.1706, 121.5556], // 東主峰鞍部
        [25.1708, 121.5535]  // 七星山主峰
    ];

    // 第二圈：冷水坑 -> 菁山吊橋 -> 冷擎步道 -> 擎天崗環形步道 -> 回冷水坑
    var loop2 = [
        [25.1666, 121.5637], // 冷水坑遊客服務區
        [25.1670, 121.5656], // 菁山吊橋
        [25.1668, 121.5680], // 冷水坑生態池/冷擎步道
        [25.1669, 121.5702], // 冷擎步道中段
        [25.1673, 121.5744], // 擎天崗遊客服務站
        [25.1684, 121.5768], // 擎天崗環形北段（中央步道）
        [25.1675, 121.5792], // 環形東北轉折
        [25.1645, 121.5785], // 竹篙山叉路一帶
        [25.1636, 121.5755], // 環形南段草原
        [25.1656, 121.5742], // 接回擎天崗服務站
        [25.1673, 121.5744]
    ];

    L.polyline(loop1, {
        color: '#2980b9',
        weight: 5,
        opacity: 0.9
    }).addTo(map).bindPopup('<b>第一圈：冷水坑 ⇄ 七星東峰 ⇄ 七星主峰</b><br>來回約 4.2–4.6 km｜爬升約 380–450 m');

    L.polyline(loop2, {
        color: '#e67e22',
        weight: 5,
        opacity: 0.9,
        dashArray: '8, 6'
    }).addTo(map).bindPopup('<b>第二圈：冷水坑 ⇄ 冷擎步道 ⇄ 擎天崗環形</b><br>來回＋環形約 5.5–5.8 km｜爬升約 150–180 m');

    var waypoints = [
        { lat: 25.1666, lon: 121.5637, title: '🅿️ 冷水坑旅客服務區（起終點）', desc: '海拔 745m｜07:00 報到、09:50 中場休息、12:00 領便當解散' },
        { lat: 25.1667, lon: 121.5597, title: '💧 夢幻湖觀景台', desc: '海拔 870m｜第一圈關鍵叉路集結點' },
        { lat: 25.1705, lon: 121.5578, title: '⛰️ 七星山東峰', desc: '海拔 1,107m｜風大注意防風保暖' },
        { lat: 25.1708, lon: 121.5535, title: '🚩 七星山主峰（折返點）', desc: '海拔 1,120m｜台北市最高峰，09:10 折返控管' },
        { lat: 25.1670, lon: 121.5656, title: '🌉 菁山吊橋', desc: '海拔 730m｜第二圈冷擎步道起點' },
        { lat: 25.1673, lon: 121.5744, title: '🌿 擎天崗遊客服務站', desc: '海拔 770m｜設有廁所、飲水機，進入環形步道' },
        { lat: 25.1645, lon: 121.5785, title: '🐂 擎天崗環形步道', desc: '海拔 785m｜遇到野化水牛請保持 20 公尺以上距離' }
    ];

    waypoints.forEach(function (w) {
        L.marker([w.lat, w.lon]).addTo(map)
            .bindPopup('<b>' + w.title + '</b><br>' + w.desc);
    });

    var bounds = L.latLngBounds(loop1.concat(loop2));
    map.fitBounds(bounds, { padding: [24, 24] });
})();
