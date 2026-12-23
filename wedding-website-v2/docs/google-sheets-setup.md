# Kết nối Form Lời chúc & Xác nhận tham dự (RSVP)

Mặc định (khi `formEndpoint` trong `src/weddingData.ts` đang để trống), form sẽ dùng chia sẻ nhanh trên điện thoại hoặc hiện khung kèm nút **Sao chép nội dung**.

Để lưu tự động toàn bộ hồi đáp và lời chúc về **Google Sheets** (miễn phí, không cần server) hoặc **Formspree**, làm theo 1 trong 2 cách dưới đây:

---

## Cách 1: Google Sheets (Apps Script) — Khuyên dùng

1. Tạo một bảng tính Google Sheets mới:
   - Dòng 1: Thanh tổng hợp (`Tổng phản hồi` | `=COUNTA(A3:A)` | `Sẽ tham dự` | `=COUNTIF(E3:E, "Sẽ tham dự")` | `Xin phép vắng` | `=COUNTIF(E3:E, "Xin phép vắng")`).
   - Dòng 2: Tiêu đề 7 cột:
     `Thời gian | Loại | Khách từ link | Tên người gửi | Tham dự | Lời chúc / Lời nhắn | Mã định danh`
2. Trên thanh menu chọn **Tiện ích mở rộng (Extensions) → Apps Script**.
3. Xóa code mẫu, dán đoạn mã sau vào rồi bấm **Lưu**:

```javascript
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var p = e.parameter || {};
    var submittedAt = p.submittedAt || new Date().toLocaleString('vi-VN');
    var type = (p.type || '').trim();
    var guestFromLink = (p.guestFromLink || '').trim();
    var name = (p.name || '').trim();
    var attendance = (p.attendance || '').trim();
    var wish = (p.wish || '').trim();
    var guestKey = (p.guestKey || '').trim();

    if (type === 'RSVP' && guestKey) {
      var values = sheet.getDataRange().getValues();
      for (var i = 2; i < values.length; i++) {
        if (String(values[i][1]).trim() === 'RSVP' && String(values[i][6]).trim() === guestKey) {
          var finalWish = wish || String(values[i][5] || '');
          sheet.getRange(i + 1, 1, 1, 7).setValues([[
            submittedAt,
            type,
            guestFromLink,
            name,
            attendance,
            finalWish,
            guestKey
          ]]);
          return ContentService
            .createTextOutput(JSON.stringify({ ok: true, updated: true }))
            .setMimeType(ContentService.MimeType.JSON);
        }
      }
    }

    sheet.appendRow([
      submittedAt,
      type,
      guestFromLink,
      name,
      attendance,
      wish,
      guestKey
    ]);
    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, updated: false }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
```

4. Bấm **Triển khai (Deploy) → Tùy chọn triển khai mới (New deployment)** (hoặc **Quản lý triển khai → Chỉnh sửa → Phiên bản mới** để giữ nguyên URL cũ):
   - Loại: **Ứng dụng web (Web app)**
   - Thực thi dưới tên: **Tôi (Me)**
   - Ai có quyền truy cập: **Bất kỳ ai (Anyone)**
5. Sao chép **URL ứng dụng web** (`https://script.google.com/macros/s/.../exec`) và dán vào `formEndpoint` trong `src/weddingData.ts`.

---

## Cách 2: Formspree (Nhanh trong 30 giây)

1. Đăng ký miễn phí tại [formspree.io](https://formspree.io/), tạo 1 form mới để lấy endpoint dạng `https://formspree.io/f/xxxxxxxx`.
2. Dán URL đó vào `formEndpoint` trong `src/weddingData.ts`.
