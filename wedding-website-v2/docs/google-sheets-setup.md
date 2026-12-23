# Kết nối Form Lời chúc & Xác nhận tham dự (RSVP)

Mặc định (khi `formEndpoint` trong `src/weddingData.ts` đang để trống), form sẽ dùng chia sẻ nhanh trên điện thoại hoặc hiện khung kèm nút **Sao chép nội dung**.

Để lưu tự động toàn bộ hồi đáp và lời chúc về **Google Sheets** (miễn phí, không cần server) hoặc **Formspree**, làm theo 1 trong 2 cách dưới đây:

---

## Cách 1: Google Sheets (Apps Script) — Khuyên dùng

1. Tạo một bảng tính Google Sheets mới, đặt tiêu đề 6 cột ở dòng 1:
   `Thời gian | Loại | Khách từ link | Tên người gửi | Tham dự | Lời chúc / Lời nhắn`
2. Trên thanh menu chọn **Tiện ích mở rộng (Extensions) → Apps Script**.
3. Xóa code mẫu, dán đoạn mã sau vào rồi bấm **Lưu**:

```javascript
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var p = e.parameter || {};
  sheet.appendRow([
    p.submittedAt || new Date().toLocaleString('vi-VN'),
    p.type || '',
    p.guestFromLink || '',
    p.name || '',
    p.attendance || '',
    p.wish || ''
  ]);
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

4. Bấm **Triển khai (Deploy) → Tùy chọn triển khai mới (New deployment)**:
   - Loại: **Ứng dụng web (Web app)**
   - Thực thi dưới tên: **Tôi (Me)**
   - Ai có quyền truy cập: **Bất kỳ ai (Anyone)**
5. Bấm **Triển khai**, cấp quyền khi Google hỏi, rồi sao chép **URL ứng dụng web** (`https://script.google.com/macros/s/.../exec`).
6. Mở `src/weddingData.ts`, dán URL vào trường `formEndpoint`:
   ```ts
   formEndpoint: 'https://script.google.com/macros/s/YOUR_DEPLOY_ID/exec',
   ```

---

## Cách 2: Formspree (Nhanh trong 30 giây)

1. Đăng ký miễn phí tại [formspree.io](https://formspree.io/), tạo 1 form mới để lấy endpoint dạng `https://formspree.io/f/xxxxxxxx`.
2. Dán URL đó vào `formEndpoint` trong `src/weddingData.ts`.
