/**
 * data.js
 * ------------------------------------------------------------------
 * Lớp dữ liệu KPI cho vùng Tây Nam Bộ (TNB).
 *
 * Hiện tại trả về DỮ LIỆU DEMO (giống dashboard demo).
 * Khi tích hợp thật, thay nội dung bên trong từng hàm fetch* bằng
 * truy vấn API/DB nội bộ (SME Sales API, TTS Fulfillment API, OPR API...).
 * Không cần đổi chữ ký hàm — phần composeReport.js sẽ tự chạy đúng.
 * ------------------------------------------------------------------
 */

function todayVN() {
  return new Date().toLocaleDateString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' });
}

/** Doanh thu SME + tăng trưởng */
async function fetchBusinessKPI() {
  // TODO: thay bằng gọi API SME Sales thật, ví dụ:
  // const res = await fetch(`${process.env.SME_API_URL}/revenue/daily?region=TNB`);
  return {
    date: todayVN(),
    revenueToday: 1.85,        // tỷ đồng
    revenueDeltaDayPct: 8.3,   // % so với hôm qua
    revenueMTD: 38.6,          // tỷ đồng, lũy kế tháng
    growthMoMPct: 12.4,        // % tăng trưởng tháng n so với n-1
  };
}

/** GTC TTS + Ontime + FD */
async function fetchOperationsKPI() {
  // TODO: thay bằng gọi API TTS Fulfillment thật
  return {
    gtcTTS: 18450,
    gtcDeltaDayPct: 5.1,
    ontimeGtcTTSPct: 94.2,
    ontimeTargetPct: 96,
    fdTTSPct: 3.8,
    fdWarnThresholdPct: 5,
  };
}

/** Top 10 bưu cục rớt luân chuyển TTS */
async function fetchTopDropOffices() {
  // TODO: thay bằng truy vấn dữ liệu rớt luân chuyển thật, sắp theo orders giảm dần, lấy top 10
  return {
    date: todayVN(),
    items: [
      { name: '238 Quốc Lộ 80-Kiên Lương-Kiên Giang', orders: 56, rate: 81.2 },
      { name: 'Dương Thị Cẩm Vân-Khóm 4-Đầm Dơi-Cà Mau', orders: 13, rate: 38.2 },
      { name: 'Đường Tuyến Tránh-Phú Quốc-Kiên Giang', orders: 13, rate: 100.0 },
      { name: 'Thạnh An-An Minh-Kiên Giang', orders: 10, rate: 12.2 },
      { name: '729 Đông An-Xã Tân Hiệp-Kiên Giang', orders: 10, rate: 15.4 },
      { name: '03 Lê Lợi-An Châu-An Giang', orders: 8, rate: 2.6 },
      { name: '88 Quốc Lộ 61C-Xã Tân Hòa-Hậu Giang', orders: 5, rate: 71.4 },
      { name: 'Nguyễn Trung Thành Khóm 1-U Minh-Cà Mau', orders: 5, rate: 71.4 },
      { name: '154B Mai Thị Hồng Hạnh-Rạch Giá-Kiên Giang', orders: 4, rate: 6.2 },
      { name: 'Xã Cửa Cạn-Phú Quốc-Kiên Giang', orders: 4, rate: 40.0 },
    ],
    grandTotal: { orders: 147, rate: 2.9 },
  };
}

/** Tỉ lệ %OPR TTS AM theo nhân viên */
async function fetchOprRanking() {
  // TODO: thay bằng truy vấn API OPR Tracking thật
  const items = [
    { name: 'Chế Minh Công', pct: 41.0 },
    { name: 'Lê Minh Tú', pct: 50.0 },
    { name: 'Huỳnh Khánh Duy', pct: 63.9 },
    { name: 'Nguyễn Bình Định', pct: 70.4 },
    { name: 'Lê Thanh Tiền', pct: 73.3 },
    { name: 'Nguyễn Trọng Hậu', pct: 74.7 },
    { name: 'Đoàn Hồng Thắng', pct: 78.9 },
    { name: 'Phạm Quốc Huy', pct: 80.7 },
    { name: 'Nguyễn Phi Hùng', pct: 82.6 },
    { name: 'Nguyễn Vĩnh Tường', pct: 83.4 },
    { name: 'Phan Thanh Cần', pct: 83.6 },
    { name: 'Trần Công Sạch', pct: 89.2 },
    { name: 'Đỗ Văn Nhì', pct: 96.0 },
  ];
  const threshold = 80.0;
  const good = items.filter((i) => i.pct >= threshold).length;
  const bad = items.length - good;
  const grandTotal = +(items.reduce((s, i) => s + i.pct, 0) / items.length).toFixed(1);
  return { date: '20/06/2026', items, threshold, good, bad, grandTotal };
}

/** Chuỗi số liệu cho biểu đồ xu hướng (14 ngày) + Ontime theo tỉnh */
async function fetchTrends() {
  // TODO: thay bằng truy vấn lịch sử thật (time-series API)
  return {
    revenue14d: [1.32, 1.41, 1.38, 1.55, 1.62, 1.49, 1.58, 1.71, 1.66, 1.74, 1.69, 1.80, 1.77, 1.85],
    fd14d: [4.6, 4.4, 4.5, 4.1, 4.3, 3.9, 4.0, 3.7, 3.8, 4.2, 3.6, 3.5, 3.9, 3.8],
    provinces: [
      { name: 'Cần Thơ', ontime: 97.1 },
      { name: 'Kiên Giang', ontime: 90.8 },
      { name: 'Cà Mau', ontime: 93.4 },
      { name: 'An Giang', ontime: 95.0 },
      { name: 'Hậu Giang', ontime: 96.6 },
      { name: 'Sóc Trăng', ontime: 97.8 },
      { name: 'Bạc Liêu', ontime: 94.9 },
      { name: 'Đồng Tháp', ontime: 91.7 },
      { name: 'Vĩnh Long', ontime: 96.2 },
    ],
  };
}

module.exports = {
  fetchBusinessKPI,
  fetchOperationsKPI,
  fetchTopDropOffices,
  fetchOprRanking,
  fetchTrends,
};
