/*
 * إعدادات الدعوة — المكان الوحيد الذي تحتاج تعديله.
 *
 * mode:
 *   "sheet" → يرسل المتصفح الرد مباشرة إلى Google Apps Script (النسخة A)
 *   "wp"    → يرسل إلى إضافة ووردبريس (النسخة B / C) — تضبطه الإضافة تلقائياً
 * endpoint:
 *   رابط Apps Script الذي ينتهي بـ /exec  (اتركه فارغاً = وضع المعاينة، لا يُحفظ شيء)
 */
window.NAMAA_INVITE = {
  eventId: "namaa-dinner-2026",
  mode: "sheet",
  endpoint: "https://script.google.com/macros/s/AKfycbyYGSBo3F2TJPcVxnxupX6qRcvWViVoELPiSjzNpF-iZo1T99Drxob7HfDgc2gAZ0O4aA/exec",

  eventTitle: "حفل عشاء شركة نماء للاستثمار القابضة",
  eventStart: "2026-12-20T20:00:00+03:00",
  eventEnd: "2026-12-20T23:00:00+03:00",
  location: "قاعة المتنبي - فندق داماروز - دمشق",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=%D9%81%D9%86%D8%AF%D9%82%20%D8%A7%D9%84%D8%AF%D8%A7%D9%85%D8%A7%D8%B1%D9%88%D8%B2%20%D8%AF%D9%85%D8%B4%D9%82",
  whatsapp: "963987555134",

  /* الموسيقى:
   *   { type: "file", src: "assets/music.mp3" }  ← الأفضل: تعمل على iPhone وAndroid من أول لمسة
   *   { type: "youtube", id: "..." }             ← نفس موسيقى الدعوة الأصلية، لكن iPhone قد يمنع تشغيلها تلقائياً
   *   null                                       ← بدون موسيقى
   */
  music: { type: "file", src: "assets/music.mp3", volume: 55 }
};
