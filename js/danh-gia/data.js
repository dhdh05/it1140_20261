// Thống kê lỗi hay gặp từng buổi thực hành, gộp từ bảng điểm 4 lớp (chỉ số đếm, không có thông tin cá nhân, lớp được đánh số 1–4).
// Sinh tự động bằng danh_gia.py từ bảng điểm; dùng phản hồi của lần chấm đầu.
window.DANH_GIA = {
 "cap_nhat": "02/12/2026",
 "loai": [
  {
   "id": "img",
   "ten": "Căn chỉnh hình ảnh trong báo cáo chưa khoa học",
   "tip": "Ảnh chụp cùng cỡ, căn giữa, có chú thích; không để ảnh tràn lề hay lệch trang."
  },
  {
   "id": "hf",
   "ten": "Header/footer sai yêu cầu",
   "tip": "Header ghi đúng mẫu, footer có số trang; kiểm tra lại trên file .pdf sau khi xuất."
  },
  {
   "id": "nosys",
   "ten": "Thiếu ảnh chạy trên hệ thống hoặc trên IDE",
   "tip": "Mỗi bài cần đủ 2 ảnh: chạy trên IDE (Thonny) và chạy trên hệ thống chấm."
  },
  {
   "id": "pre",
   "ten": "Ảnh hệ thống chỉ bấm Only precheck, không bấm Chọn",
   "tip": "Trên hệ thống phải bấm Chọn (nộp chấm), không chỉ bấm Only precheck."
  },
  {
   "id": "half",
   "ten": "Thiếu file .pdf hoặc .zip (chỉ được nửa điểm)",
   "tip": "Nộp đủ 2 file: báo cáo .pdf nằm ngoài, ngang hàng với thư mục .zip."
  },
  {
   "id": "fmt",
   "ten": "Để .docx thay vì .pdf bên ngoài .zip",
   "tip": "Bên ngoài .zip là file .pdf, không phải .docx."
  },
  {
   "id": "name",
   "ten": "Đặt tên file code / thư mục .zip sai",
   "tip": "Dùng công cụ tạo tên file ở tab Nộp báo cáo cho cả file code và thư mục .zip."
  },
  {
   "id": "debai",
   "ten": "Bài tự luyện không ghi đề bài",
   "tip": "Bài tự luyện phải chép lại đề bài trước phần giải."
  },
  {
   "id": "thieubt",
   "ten": "Thiếu bài tập trên lớp",
   "tip": "Làm đủ các bài trên lớp trước, bài tự luyện chỉ là phần cộng thêm."
  },
  {
   "id": "link",
   "ten": "Nộp link thay vì nộp file",
   "tip": "Nộp file lên Assignment, không dán link Drive/OneDrive."
  },
  {
   "id": "mucluc",
   "ten": "Chưa cập nhật mục lục",
   "tip": "Cập nhật mục lục (Update table) trước khi xuất .pdf."
  }
 ],
 "bth": {
  "BTH01": {
   "1": {
    "si_so": 37,
    "da_nop": 33,
    "tb": 8.67,
    "dat": 24,
    "muon": 5,
    "cong": 13,
    "loi": {
     "img": 1,
     "hf": 8,
     "nosys": 0,
     "pre": 5,
     "half": 3,
     "fmt": 0,
     "name": 1,
     "debai": 1,
     "thieubt": 0,
     "link": 0,
     "mucluc": 0
    },
    "hist": [
     0,
     2,
     7,
     10,
     14
    ]
   },
   "2": {
    "si_so": 37,
    "da_nop": 30,
    "tb": 7.28,
    "dat": 10,
    "muon": 8,
    "cong": 6,
    "loi": {
     "img": 6,
     "hf": 5,
     "nosys": 1,
     "pre": 1,
     "half": 7,
     "fmt": 4,
     "name": 7,
     "debai": 1,
     "thieubt": 0,
     "link": 2,
     "mucluc": 0
    },
    "hist": [
     3,
     6,
     11,
     7,
     3
    ]
   },
   "3": {
    "si_so": 36,
    "da_nop": 27,
    "tb": 7.35,
    "dat": 11,
    "muon": 11,
    "cong": 12,
    "loi": {
     "img": 2,
     "hf": 6,
     "nosys": 7,
     "pre": 3,
     "half": 4,
     "fmt": 1,
     "name": 1,
     "debai": 5,
     "thieubt": 0,
     "link": 0,
     "mucluc": 0
    },
    "hist": [
     0,
     12,
     4,
     9,
     2
    ]
   },
   "4": {
    "si_so": 37,
    "da_nop": 29,
    "tb": 7.53,
    "dat": 13,
    "muon": 10,
    "cong": 10,
    "loi": {
     "img": 1,
     "hf": 2,
     "nosys": 2,
     "pre": 0,
     "half": 7,
     "fmt": 0,
     "name": 4,
     "debai": 5,
     "thieubt": 0,
     "link": 2,
     "mucluc": 0
    },
    "hist": [
     1,
     8,
     7,
     10,
     3
    ]
   }
  },
  "BTH02": {
   "1": {
    "si_so": 37,
    "da_nop": 34,
    "tb": 8.2,
    "dat": 20,
    "muon": 2,
    "cong": 28,
    "loi": {
     "img": 22,
     "hf": 3,
     "nosys": 5,
     "pre": 1,
     "half": 0,
     "fmt": 3,
     "name": 5,
     "debai": 4,
     "thieubt": 9,
     "link": 0,
     "mucluc": 5
    },
    "hist": [
     1,
     5,
     8,
     5,
     15
    ]
   },
   "2": {
    "si_so": 37,
    "da_nop": 31,
    "tb": 7.11,
    "dat": 10,
    "muon": 1,
    "cong": 20,
    "loi": {
     "img": 27,
     "hf": 4,
     "nosys": 13,
     "pre": 0,
     "half": 1,
     "fmt": 2,
     "name": 3,
     "debai": 6,
     "thieubt": 17,
     "link": 2,
     "mucluc": 6
    },
    "hist": [
     2,
     13,
     6,
     7,
     3
    ]
   },
   "3": {
    "si_so": 36,
    "da_nop": 32,
    "tb": 7.47,
    "dat": 12,
    "muon": 2,
    "cong": 16,
    "loi": {
     "img": 23,
     "hf": 5,
     "nosys": 1,
     "pre": 0,
     "half": 5,
     "fmt": 2,
     "name": 4,
     "debai": 3,
     "thieubt": 2,
     "link": 0,
     "mucluc": 9
    },
    "hist": [
     2,
     9,
     9,
     7,
     5
    ]
   },
   "4": {
    "si_so": 37,
    "da_nop": 29,
    "tb": 7.5,
    "dat": 13,
    "muon": 0,
    "cong": 21,
    "loi": {
     "img": 26,
     "hf": 7,
     "nosys": 4,
     "pre": 0,
     "half": 4,
     "fmt": 4,
     "name": 3,
     "debai": 10,
     "thieubt": 3,
     "link": 0,
     "mucluc": 6
    },
    "hist": [
     4,
     4,
     8,
     8,
     5
    ]
   }
  }
 }
};
