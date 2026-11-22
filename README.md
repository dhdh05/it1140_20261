# Thực hành IT1140 (kỳ 20261)

Trang tĩnh: nội quy lớp học, hướng dẫn nộp báo cáo thực hành, giải bài thực hành buổi 3–5, tài liệu tham khảo. Trang admin có code mẫu và công cụ tính điểm.

```
index.html        trang công khai cho sinh viên: các ô Nội quy, Nộp báo cáo, Giải bài, Đánh giá, Tham khảo
admin/index.html  trang GV/TA (không có link trên trang chính, gõ thẳng /admin/, cần mật khẩu): thêm bước 6 code mẫu + test và tab Chấm điểm
sections/         nội dung từng phần, mỗi phần một file
  noi-quy.html                 tab Nội quy lớp học
  nop-bao-cao/0-...6-...html   tab Nộp báo cáo
  giai-bai.html                tab Giải bài thực hành (khung, nội dung lấy từ js/giai-bai/bth0x.js)
  danh-gia.html                tab Đánh giá (lỗi hay gặp từng buổi, 4 lớp)
  tham-khao.html               tab Tham khảo (web, khoá học Python)
css/              giao diện, nạp theo thứ tự 01 → 07
  07-giai-bai.css     tab Giải bài, sơ đồ khối, tab Tham khảo
  08-bach-khoa.css    giao diện Bách Khoa (đầu trang đỏ, ô lớn), Giải bài kiểu Jupyter, tab Đánh giá
js/greeting.js    lời chào theo giờ + lời chúc
js/tabs.js        chuyển tab (dùng chung cho trang công khai và admin)
js/include.js     ghép các file trong sections/ vào trang
js/filename.js    công cụ tạo tên file chuẩn
js/giai-bai/app.js      hiển thị bài giải (bước 1–5; bước 6 chỉ khi có dữ liệu admin)
js/giai-bai/bth0x.js    dữ liệu công khai buổi 3, 4, 5: đề, input/output, ý tưởng, mã giả, hàm. KHÔNG có code.
js/danh-gia/data.js     số liệu tab Đánh giá (chỉ số đếm gộp, không có tên SV), sinh bằng danh_gia.py từ bảng điểm
js/danh-gia/app.js      dựng dashboard Đánh giá
img/so-do/        sơ đồ khối (SVG) từng bài
img/ket-qua/      ảnh kết quả mong đợi buổi 5
admin/            CHỈ GV/TA
  sections/cham-diem.html, css/07-cham-diem.css, js/cham-diem/*   công cụ chấm điểm
  js/giai-bai/code.enc.js     code mẫu + test case, ĐÃ MÃ HOÁ bằng mật khẩu admin
  js/gate.js, css/00-gate.css màn hình nhập mật khẩu
_headers          admin/ không cho máy tìm kiếm lưu, không cache
robots.txt        chặn máy tìm kiếm vào /admin/
```

Sửa nội dung: mở file tương ứng trong `sections/`, tìm đoạn chữ cần sửa. Thêm bước mới: tạo file trong `sections/nop-bao-cao/` rồi thêm một dòng `data-include` trong `index.html` (và `admin/index.html` nếu muốn admin cũng thấy).

Chạy thử trên máy: trang ghép nội dung bằng `fetch`, nên không mở trực tiếp file `index.html` được. Chạy `python -m http.server` trong thư mục này rồi mở http://localhost:8000 (admin: http://localhost:8000/admin/).

Bảo mật code mẫu: trang admin hỏi mật khẩu. Code mẫu chỉ được lưu ở dạng mã hoá (AES-GCM, khoá sinh từ mật khẩu bằng PBKDF2-SHA256), nên dù repo public hay ai mở thẳng file `admin/js/giai-bai/code.enc.js` cũng không đọc được nếu không có mật khẩu. Phần chấm điểm chỉ bị ẩn sau màn hình mật khẩu, không mã hoá.

Sửa mức trừ điểm: sửa cả bảng trong `sections/nop-bao-cao/5-tieu-chi-cham-diem.html` và `admin/js/cham-diem/data.js`.

Sửa bài giải: sửa trực tiếp `js/giai-bai/bth0x.js` (công khai). Code mẫu đã mã hoá nên phải sửa ở bộ công cụ sinh dữ liệu rồi chạy lại `build.py` và `encrypt_admin.py`. Sơ đồ khối là file SVG trong `img/so-do/`.

Ngày cập nhật nằm ở cuối `index.html`.

Deploy: Cloudflare Pages → Connect to Git → chọn repo này, Framework preset **None**, Build command để trống, Build output directory `/`. Mỗi lần push lên `main` sẽ tự deploy lại.
