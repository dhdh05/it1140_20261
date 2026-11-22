// Dữ liệu công khai: bước 1–5 (không có code mẫu). Sinh tự động, sửa nội dung rồi chạy lại build.
window.GIAI_BAI = window.GIAI_BAI || [];
window.GIAI_BAI.push({
 "buoi": "5",
 "ten": "Bài thực hành số 5",
 "chu_de": "Đồ họa với Python (turtle, matplotlib)",
 "bai": [
  {
   "id": "5.1",
   "ten": "Đa giác đều n cạnh",
   "chu_de": "Đồ họa – Turtle",
   "tu_luyen": false,
   "de": "Nhập số nguyên n (3 ≤ n ≤ 12) từ bàn phím. Vẽ một đa giác đều n cạnh, mỗi cạnh dài 100. Góc quay tại mỗi đỉnh là 360 chia n độ.",
   "y_tuong": [
    "Đa giác đều n cạnh: lặp n lần, mỗi lần đi thẳng 100 rồi quay một góc.",
    "Tổng các góc quay khi đi một vòng khép kín là 360°, nên mỗi đỉnh quay 360 / n độ (góc ngoài), không phải góc trong.",
    "Nhớ ép n sang int và gọi exitonclick() để cửa sổ không đóng ngay."
   ],
   "flow_notes": [
    "Vòng lặp chạy đúng n lần; mỗi lần vẽ một cạnh và quay tại một đỉnh.",
    "n = 8 quay 45° mỗi đỉnh, ra hình bát giác."
   ],
   "ma_gia": "BẮT ĐẦU\n  Nhập n (số cạnh)\n  Tạo rùa t, đặt tốc độ 5\n  LẶP n lần\n      t đi thẳng 100\n      t quay trái 360 / n độ\n  Giữ cửa sổ tới khi bấm chuột\nKẾT THÚC",
   "ham": [
    [
     "import turtle",
     "Nạp thư viện turtle (có sẵn trong Python)"
    ],
    [
     "t = turtle.Turtle()",
     "Tạo chú rùa cầm bút"
    ],
    [
     "int(input(\"Nhap so canh: \"))",
     "Nhập số cạnh"
    ],
    [
     "t.speed(5)",
     "Tốc độ vẽ vừa phải"
    ],
    [
     "t.forward(100)",
     "Đi thẳng 100 điểm ảnh"
    ],
    [
     "t.left(360 / n)",
     "Quay trái góc ngoài"
    ],
    [
     "turtle.Screen().exitonclick()",
     "Giữ cửa sổ tới khi bấm chuột"
    ]
   ],
   "input": [
    "Một số nguyên n (3 ≤ n ≤ 12) nhập từ bàn phím"
   ],
   "output": [
    "Cửa sổ turtle có đa giác đều n cạnh, cạnh dài 100"
   ],
   "ket_qua": "Với n = 8 vẽ ra hình bát giác đều; n càng lớn hình càng giống hình tròn.",
   "anh": "img/ket-qua/5-1.webp",
   "so_do": "img/so-do/5-1.svg"
  },
  {
   "id": "5.2",
   "ten": "Đồ thị gấp khúc",
   "chu_de": "Đồ họa – Matplotlib",
   "tu_luyen": false,
   "de": "Cho doanh thu 6 tháng: 10, 14, 9, 17, 20, 16 (triệu đồng). Vẽ biểu đồ đường thể hiện doanh thu theo tháng, có dấu tròn tại mỗi điểm, tiêu đề, nhãn hai trục và lưới. Lưu hình ra tệp.",
   "y_tuong": [
    "Đặt dữ liệu vào hai list cùng độ dài: thang (trục x) và doanh_thu (trục y).",
    "plt.plot(x, y, marker=\"o\") vẽ đường gấp khúc và đánh dấu tròn từng điểm.",
    "Thêm tiêu đề, nhãn trục (có đơn vị), lưới; savefig trước show."
   ],
   "flow_notes": [
    "Chương trình tuần tự, không có rẽ nhánh hay vòng lặp.",
    "savefig đứng trước show, nếu đảo lại ảnh lưu ra sẽ trắng."
   ],
   "ma_gia": "BẮT ĐẦU\n  thang ← [1, 2, 3, 4, 5, 6]\n  doanh_thu ← [10, 14, 9, 17, 20, 16]\n  Vẽ đường doanh_thu theo thang, dấu tròn tại mỗi điểm\n  Thêm tiêu đề, nhãn trục x, nhãn trục y, lưới\n  Lưu hình ra tệp b1.png\n  Hiển thị hình\nKẾT THÚC",
   "ham": [
    [
     "import matplotlib.pyplot as plt",
     "Nạp thư viện vẽ biểu đồ (cài bằng pip)"
    ],
    [
     "plt.plot(x, y, marker=\"o\")",
     "Biểu đồ đường có dấu tròn"
    ],
    [
     "plt.title / xlabel / ylabel",
     "Tiêu đề và nhãn trục"
    ],
    [
     "plt.grid(True)",
     "Bật lưới"
    ],
    [
     "plt.savefig(\"ten.png\", dpi=120)",
     "Lưu hình ra tệp (gọi trước show)"
    ],
    [
     "plt.show()",
     "Hiển thị cửa sổ biểu đồ"
    ]
   ],
   "input": [
    "Dữ liệu cho sẵn: tháng 1–6, doanh thu 10, 14, 9, 17, 20, 16 (triệu đồng)"
   ],
   "output": [
    "Biểu đồ đường có dấu tròn, tiêu đề, nhãn trục, lưới; lưu tệp ảnh"
   ],
   "ket_qua": "Đường gấp khúc đi qua 6 điểm, mỗi điểm có dấu tròn, có tiêu đề và nhãn trục.",
   "anh": "img/ket-qua/5-2.webp",
   "so_do": "img/so-do/5-2.svg"
  },
  {
   "id": "5.3",
   "ten": "Các hình cơ bản",
   "chu_de": "Đồ họa – Turtle",
   "tu_luyen": true,
   "de": "Dùng thư viện turtle vẽ ba hình trên cùng một màn hình: một hình vuông cạnh 80, một tam giác đều cạnh 80, và một hình chữ nhật 120 x 60. Ba hình đặt cạnh nhau, không chồng lên nhau.",
   "y_tuong": [
    "Mỗi hình là một vòng lặp đi thẳng và quay: vuông quay 90°, tam giác đều quay 120° (góc ngoài), chữ nhật lặp 2 lần cặp cạnh 120 và 60.",
    "Giữa hai hình: nhấc bút (penup), di chuyển tới chỗ mới (goto), hạ bút (pendown) để không vẽ đường nối.",
    "Chọn tọa độ x = 0, 150, 300 để ba hình không chồng nhau."
   ],
   "flow_notes": [
    "Ô hai viền dọc là một nhóm lệnh (vòng lặp vẽ một hình) được gom lại cho gọn.",
    "Các bước penup → goto → pendown nằm giữa các hình."
   ],
   "ma_gia": "BẮT ĐẦU\n  Tạo rùa t\n  LẶP 4 lần: đi 80, quay phải 90          (hình vuông)\n  Nhấc bút, tới (150, 0), hạ bút\n  LẶP 3 lần: đi 80, quay trái 120         (tam giác đều)\n  Nhấc bút, tới (300, 0), hạ bút\n  LẶP 2 lần: đi 120, quay 90, đi 60, quay 90   (chữ nhật)\n  Giữ cửa sổ tới khi bấm chuột\nKẾT THÚC",
   "ham": [
    [
     "import turtle",
     "Nạp thư viện turtle (có sẵn trong Python)"
    ],
    [
     "t = turtle.Turtle()",
     "Tạo chú rùa cầm bút"
    ],
    [
     "t.forward(d) / t.right(g) / t.left(g)",
     "Đi thẳng / quay phải / quay trái"
    ],
    [
     "t.penup() / t.pendown()",
     "Nhấc / hạ bút"
    ],
    [
     "t.goto(x, y)",
     "Di chuyển tới tọa độ (x, y)"
    ],
    [
     "turtle.Screen().exitonclick()",
     "Giữ cửa sổ tới khi bấm chuột"
    ]
   ],
   "input": [
    "Không có dữ liệu nhập"
   ],
   "output": [
    "Hình vuông cạnh 80, tam giác đều cạnh 80, hình chữ nhật 120 x 60, đặt rời nhau"
   ],
   "ket_qua": "Ba hình rời nhau: hình vuông, tam giác đều và hình chữ nhật.",
   "anh": "img/ket-qua/5-3.webp",
   "so_do": "img/so-do/5-3.svg"
  },
  {
   "id": "5.4",
   "ten": "Đường bậc thang",
   "chu_de": "Đồ họa – Turtle",
   "tu_luyen": true,
   "de": "Vẽ một đường bậc thang gồm 6 bậc. Mỗi bậc là một đoạn đi ngang 40 rồi một đoạn đi lên 40.",
   "y_tuong": [
    "Một bậc gồm: đi ngang 40, quay lên (trái 90), đi lên 40, quay lại hướng cũ (phải 90).",
    "Lặp nhóm 4 lệnh đó 6 lần. Sau mỗi bậc rùa lại hướng sang phải nên bậc sau nối tiếp bậc trước."
   ],
   "flow_notes": [
    "Thân vòng lặp có 2 ô: nửa ngang và nửa đứng của một bậc.",
    "Biến i đếm số bậc, dừng khi đủ 6 bậc."
   ],
   "ma_gia": "BẮT ĐẦU\n  Tạo rùa t\n  LẶP 6 lần\n      Đi thẳng 40;  quay trái 90\n      Đi thẳng 40;  quay phải 90\n  Giữ cửa sổ tới khi bấm chuột\nKẾT THÚC",
   "ham": [
    [
     "import turtle",
     "Nạp thư viện turtle (có sẵn trong Python)"
    ],
    [
     "t = turtle.Turtle()",
     "Tạo chú rùa cầm bút"
    ],
    [
     "for i in range(6)",
     "Lặp 6 lần"
    ],
    [
     "t.forward(40)",
     "Đi một đoạn 40"
    ],
    [
     "t.left(90) / t.right(90)",
     "Quay lên / quay về hướng cũ"
    ],
    [
     "turtle.Screen().exitonclick()",
     "Giữ cửa sổ tới khi bấm chuột"
    ]
   ],
   "input": [
    "Không có dữ liệu nhập"
   ],
   "output": [
    "Đường bậc thang 6 bậc, mỗi bậc ngang 40, cao 40"
   ],
   "ket_qua": "Một đường dạng bậc thang đi từ dưới lên trên bên phải, gồm 6 bậc.",
   "anh": "img/ket-qua/5-4.webp",
   "so_do": "img/so-do/5-4.svg"
  },
  {
   "id": "5.5",
   "ten": "Hình xoắn ốc vuông",
   "chu_de": "Đồ họa – Turtle",
   "tu_luyen": true,
   "de": "Vẽ một hình xoắn ốc vuông: bắt đầu từ một đoạn ngắn, sau mỗi lần quay trái 90 độ thì độ dài đoạn thẳng tăng thêm 5. Vẽ khoảng 40 đoạn.",
   "y_tuong": [
    "Giống vẽ hình vuông nhưng độ dài cạnh không cố định: dùng biến do_dai, tăng thêm 5 sau mỗi đoạn.",
    "Mỗi vòng: đi do_dai, quay trái 90, tăng do_dai. 40 vòng cho 40 đoạn.",
    "speed(0) để vẽ nhanh."
   ],
   "flow_notes": [
    "Khác hình vuông ở ô do_dai += 5 trong thân vòng lặp.",
    "Đoạn sau dài hơn đoạn trước nên đường không khép lại mà xoáy ra ngoài."
   ],
   "ma_gia": "BẮT ĐẦU\n  Tạo rùa t, tốc độ nhanh nhất\n  do_dai ← 5\n  LẶP 40 lần\n      Đi thẳng do_dai\n      Quay trái 90\n      do_dai ← do_dai + 5\n  Giữ cửa sổ tới khi bấm chuột\nKẾT THÚC",
   "ham": [
    [
     "import turtle",
     "Nạp thư viện turtle (có sẵn trong Python)"
    ],
    [
     "t = turtle.Turtle()",
     "Tạo chú rùa cầm bút"
    ],
    [
     "t.speed(0)",
     "Vẽ nhanh nhất"
    ],
    [
     "do_dai += 5",
     "Tăng độ dài sau mỗi đoạn"
    ],
    [
     "t.forward(do_dai)",
     "Đi đoạn có độ dài thay đổi"
    ],
    [
     "turtle.Screen().exitonclick()",
     "Giữ cửa sổ tới khi bấm chuột"
    ]
   ],
   "input": [
    "Không có dữ liệu nhập"
   ],
   "output": [
    "Hình xoắn ốc vuông gồm 40 đoạn, mở rộng dần ra ngoài"
   ],
   "ket_qua": "Một hình xoắn ốc vuông mở rộng dần ra ngoài.",
   "anh": "img/ket-qua/5-5.webp",
   "so_do": "img/so-do/5-5.svg"
  },
  {
   "id": "5.6",
   "ten": "Hoa văn nhiều màu",
   "chu_de": "Đồ họa – Turtle",
   "tu_luyen": true,
   "de": "Vẽ một hoa văn gồm 36 hình vuông cạnh 100, mỗi hình xoay thêm 10 độ so với hình trước. Mỗi hình vuông tô một màu lấy lần lượt từ một danh sách màu.",
   "y_tuong": [
    "Vòng lặp ngoài 36 lần, mỗi lần vẽ một hình vuông (vòng lặp trong 4 lần) rồi xoay phải 10°. 36 × 10° = 360° là đủ một vòng.",
    "Màu lấy theo chu kỳ từ danh sách: mau[i % len(mau)], phép chia lấy dư đưa chỉ số quay vòng 0..5."
   ],
   "flow_notes": [
    "Ô hai viền dọc là vòng lặp trong vẽ một hình vuông.",
    "Đổi màu trước khi vẽ, xoay 10° sau khi vẽ."
   ],
   "ma_gia": "BẮT ĐẦU\n  Tạo rùa t, tốc độ nhanh nhất\n  mau ← [red, orange, gold, green, blue, purple]\n  LẶP i từ 0 đến 35\n      Đặt màu bút mau[i mod số màu]\n      LẶP 4 lần: đi 100, quay phải 90\n      Quay phải 10\n  Giữ cửa sổ tới khi bấm chuột\nKẾT THÚC",
   "ham": [
    [
     "import turtle",
     "Nạp thư viện turtle (có sẵn trong Python)"
    ],
    [
     "t = turtle.Turtle()",
     "Tạo chú rùa cầm bút"
    ],
    [
     "t.pencolor(m)",
     "Đổi màu nét vẽ"
    ],
    [
     "i % len(mau)",
     "Chỉ số màu quay vòng"
    ],
    [
     "vòng lặp lồng nhau",
     "Ngoài: 36 hình; trong: 4 cạnh"
    ],
    [
     "t.right(10)",
     "Xoay 10° giữa hai hình"
    ],
    [
     "turtle.Screen().exitonclick()",
     "Giữ cửa sổ tới khi bấm chuột"
    ]
   ],
   "input": [
    "Không có dữ liệu nhập"
   ],
   "output": [
    "36 hình vuông cạnh 100 xoay quanh một điểm, đổi màu theo chu kỳ"
   ],
   "ket_qua": "Một hoa văn đối xứng tâm gồm nhiều hình vuông xoay quanh một điểm, đổi màu theo chu kỳ.",
   "anh": "img/ket-qua/5-6.webp",
   "so_do": "img/so-do/5-6.svg"
  },
  {
   "id": "5.7",
   "ten": "Lưới ô vuông",
   "chu_de": "Đồ họa – Turtle",
   "tu_luyen": true,
   "de": "Viết hàm o_vuong(canh) vẽ một hình vuông. Dùng hàm đó và hai vòng lặp lồng nhau để vẽ một lưới 4 x 4 gồm 16 ô vuông cạnh 50, các ô đặt sát nhau.",
   "y_tuong": [
    "Viết hàm o_vuong(canh) vẽ một hình vuông, để dùng lại 16 lần.",
    "Hai vòng lặp lồng nhau: hang 0..3, cot 0..3. Góc ô ở tọa độ (cot × 50, hang × 50), nên các ô nằm sát nhau.",
    "Trước mỗi ô: penup, goto, pendown để không vẽ đường nối."
   ],
   "flow_notes": [
    "Vòng lặp ngoài theo hàng, vòng lặp trong theo cột.",
    "Ô hai viền dọc là lời gọi hàm o_vuong(50)."
   ],
   "ma_gia": "HÀM o_vuong(canh):\n  LẶP 4 lần: đi canh, quay phải 90\n\nCHƯƠNG TRÌNH CHÍNH:\n  Tạo rùa t, tốc độ nhanh nhất\n  VỚI hang từ 0 đến 3\n      VỚI cot từ 0 đến 3\n          Nhấc bút, tới (cot × 50, hang × 50), hạ bút\n          o_vuong(50)\n  Giữ cửa sổ tới khi bấm chuột",
   "ham": [
    [
     "import turtle",
     "Nạp thư viện turtle (có sẵn trong Python)"
    ],
    [
     "t = turtle.Turtle()",
     "Tạo chú rùa cầm bút"
    ],
    [
     "def o_vuong(canh):",
     "Hàm tự viết vẽ một ô vuông"
    ],
    [
     "for hang ... for cot ...",
     "Hai vòng lặp lồng nhau"
    ],
    [
     "t.goto(cot * 50, hang * 50)",
     "Đưa rùa tới góc ô"
    ],
    [
     "t.penup() / t.pendown()",
     "Di chuyển không vẽ"
    ],
    [
     "turtle.Screen().exitonclick()",
     "Giữ cửa sổ tới khi bấm chuột"
    ]
   ],
   "input": [
    "Không có dữ liệu nhập"
   ],
   "output": [
    "Lưới 4 hàng × 4 cột gồm 16 ô vuông cạnh 50, sát nhau"
   ],
   "ket_qua": "Một lưới vuông 4 hàng 4 cột gồm 16 ô vuông bằng nhau.",
   "anh": "img/ket-qua/5-7.webp",
   "so_do": "img/so-do/5-7.svg"
  },
  {
   "id": "5.8",
   "ten": "Biểu đồ cột",
   "chu_de": "Đồ họa – Matplotlib",
   "tu_luyen": true,
   "de": "Cho điểm năm môn học: Toán 8.5, Lý 7.0, Hóa 9.0, Văn 6.5, Anh 8.0. Vẽ biểu đồ cột so sánh điểm các môn, trục tung giới hạn từ 0 đến 10, có tiêu đề và nhãn trục.",
   "y_tuong": [
    "Hai list song song: tên môn (trục x) và điểm (chiều cao cột).",
    "plt.bar vẽ cột; plt.ylim(0, 10) cố định trục tung theo thang điểm để so sánh đúng tỉ lệ."
   ],
   "flow_notes": [
    "Chương trình tuần tự: chuẩn bị dữ liệu, vẽ, chú thích, lưu, hiển thị."
   ],
   "ma_gia": "BẮT ĐẦU\n  mon ← [Toan, Ly, Hoa, Van, Anh]\n  diem ← [8.5, 7.0, 9.0, 6.5, 8.0]\n  Vẽ biểu đồ cột diem theo mon\n  Thêm tiêu đề, nhãn trục; giới hạn trục tung 0–10\n  Lưu hình b2.png, hiển thị\nKẾT THÚC",
   "ham": [
    [
     "plt.bar(x, y, color=...)",
     "Biểu đồ cột"
    ],
    [
     "plt.ylim(0, 10)",
     "Giới hạn trục tung"
    ],
    [
     "plt.title / xlabel / ylabel",
     "Tiêu đề, nhãn trục"
    ],
    [
     "plt.savefig(\"ten.png\", dpi=120)",
     "Lưu hình ra tệp (gọi trước show)"
    ],
    [
     "plt.show()",
     "Hiển thị cửa sổ biểu đồ"
    ]
   ],
   "input": [
    "Dữ liệu cho sẵn: Toán 8.5, Lý 7.0, Hóa 9.0, Văn 6.5, Anh 8.0"
   ],
   "output": [
    "Biểu đồ cột 5 môn, trục tung 0–10, có tiêu đề và nhãn trục"
   ],
   "ket_qua": "Năm cột thể hiện điểm năm môn; cột cao nhất là Hóa, thấp nhất là Văn.",
   "anh": "img/ket-qua/5-8.webp",
   "so_do": "img/so-do/5-8.svg"
  },
  {
   "id": "5.9",
   "ten": "Biểu đồ hình quạt",
   "chu_de": "Đồ họa – Matplotlib",
   "tu_luyen": true,
   "de": "Cho thị phần hệ điều hành di động: Android 70%, iOS 25%, Khác 5%. Vẽ biểu đồ hình quạt thể hiện tỉ lệ, hiển thị phần trăm trên mỗi phần và có tiêu đề.",
   "y_tuong": [
    "Biểu đồ quạt hợp với dữ liệu tỉ lệ, các phần cộng lại bằng 100%.",
    "plt.pie(gia_tri, labels=nhan, autopct=\"%1.1f%%\") tự tính và ghi phần trăm lên từng phần."
   ],
   "flow_notes": [
    "Chương trình tuần tự; autopct là tham số định dạng phần trăm."
   ],
   "ma_gia": "BẮT ĐẦU\n  nhan ← [Android, iOS, Khac];  ty_le ← [70, 25, 5]\n  Vẽ biểu đồ quạt ty_le với nhãn nhan, hiện phần trăm\n  Thêm tiêu đề\n  Lưu hình b3.png, hiển thị\nKẾT THÚC",
   "ham": [
    [
     "plt.pie(gt, labels=nhan, autopct=\"%1.1f%%\")",
     "Biểu đồ quạt có phần trăm 1 chữ số thập phân"
    ],
    [
     "plt.title(...)",
     "Tiêu đề"
    ],
    [
     "plt.savefig(\"ten.png\", dpi=120)",
     "Lưu hình ra tệp (gọi trước show)"
    ],
    [
     "plt.show()",
     "Hiển thị cửa sổ biểu đồ"
    ]
   ],
   "input": [
    "Dữ liệu cho sẵn: Android 70%, iOS 25%, Khác 5%"
   ],
   "output": [
    "Biểu đồ hình quạt 3 phần có ghi phần trăm và tiêu đề"
   ],
   "ket_qua": "Biểu đồ hình quạt ba phần, phần Android chiếm phần lớn, có ghi phần trăm.",
   "anh": "img/ket-qua/5-9.webp",
   "so_do": "img/so-do/5-9.svg"
  },
  {
   "id": "5.10",
   "ten": "Biểu đồ điểm rải",
   "chu_de": "Đồ họa – Matplotlib",
   "tu_luyen": true,
   "de": "Cho số giờ tự học và điểm thi của 10 sinh viên (dữ liệu trong code mẫu). Vẽ biểu đồ điểm rải để quan sát quan hệ giữa giờ học và điểm, có tiêu đề, nhãn trục và lưới. Viết một câu nhận xét về xu hướng.",
   "y_tuong": [
    "Điểm rải (scatter) dùng để xem quan hệ giữa hai đại lượng: mỗi sinh viên là một điểm (giờ học, điểm thi).",
    "Sau khi vẽ, quan sát xu hướng: các điểm đi lên từ trái sang phải nghĩa là học nhiều thì điểm cao hơn."
   ],
   "flow_notes": [
    "Chương trình tuần tự; câu nhận xét viết trong báo cáo."
   ],
   "ma_gia": "BẮT ĐẦU\n  gio_hoc ← 10 giá trị;  diem ← 10 giá trị tương ứng\n  Vẽ điểm rải (gio_hoc, diem), màu đỏ\n  Thêm tiêu đề, nhãn trục, lưới\n  Lưu hình b4.png, hiển thị\n  Nhận xét xu hướng\nKẾT THÚC",
   "ham": [
    [
     "plt.scatter(x, y, color=\"red\")",
     "Biểu đồ điểm rải"
    ],
    [
     "plt.grid(True)",
     "Bật lưới"
    ],
    [
     "plt.title / xlabel / ylabel",
     "Tiêu đề, nhãn trục"
    ],
    [
     "plt.savefig(\"ten.png\", dpi=120)",
     "Lưu hình ra tệp (gọi trước show)"
    ],
    [
     "plt.show()",
     "Hiển thị cửa sổ biểu đồ"
    ]
   ],
   "input": [
    "Dữ liệu cho sẵn: giờ tự học [1, 2, 2, 3, 4, 4, 5, 6, 7, 8], điểm thi [3, 4, 5, 5, 6, 7, 6, 8, 9, 9]"
   ],
   "output": [
    "Biểu đồ điểm rải có tiêu đề, nhãn trục, lưới và một câu nhận xét"
   ],
   "ket_qua": "Các điểm rải cho thấy xu hướng đi lên: giờ học càng nhiều, điểm càng cao.",
   "anh": "img/ket-qua/5-10.webp",
   "so_do": "img/so-do/5-10.svg"
  },
  {
   "id": "5.11",
   "ten": "Đồ thị hàm số",
   "chu_de": "Đồ họa – Matplotlib",
   "tu_luyen": true,
   "de": "Vẽ đồ thị hai hàm số y = x mũ 2 và y = x mũ 3 trên cùng một hệ trục, với x chạy từ -10 đến 10 (bước nhảy 1). Có chú giải phân biệt hai đường, tiêu đề, nhãn trục và lưới. Tự sinh danh sách x và y bằng vòng lặp.",
   "y_tuong": [
    "Tự sinh dữ liệu bằng vòng lặp while: mỗi giá trị x thêm vào ba list x, y2 = x², y3 = x³.",
    "Gọi plt.plot hai lần trên cùng hệ trục, mỗi lần có label, rồi plt.legend() để hiện chú giải."
   ],
   "flow_notes": [
    "Vòng lặp sinh 21 điểm (x từ -10 đến 10).",
    "Sau vòng lặp mới vẽ, vì cần đủ dữ liệu."
   ],
   "ma_gia": "BẮT ĐẦU\n  x, y2, y3 ← các danh sách rỗng\n  gia_tri ← -10\n  TRONG KHI gia_tri ≤ 10 LÀM\n      Thêm gia_tri vào x, gia_tri² vào y2, gia_tri³ vào y3\n      gia_tri ← gia_tri + 1\n  Vẽ đường y2 theo x (nhãn \"y = x^2\"), y3 theo x (nhãn \"y = x^3\")\n  Thêm tiêu đề, nhãn trục, chú giải, lưới\n  Lưu hình b5.png, hiển thị\nKẾT THÚC",
   "ham": [
    [
     "while gia_tri <= 10",
     "Sinh dữ liệu từ -10 đến 10"
    ],
    [
     "gia_tri ** 2, gia_tri ** 3",
     "Lũy thừa"
    ],
    [
     "plt.plot(x, y, label=...)",
     "Đường có tên để chú giải"
    ],
    [
     "plt.legend()",
     "Hiện chú giải"
    ],
    [
     "plt.savefig(\"ten.png\", dpi=120)",
     "Lưu hình ra tệp (gọi trước show)"
    ],
    [
     "plt.show()",
     "Hiển thị cửa sổ biểu đồ"
    ]
   ],
   "input": [
    "Không nhập; x chạy từ -10 đến 10, bước 1"
   ],
   "output": [
    "Hai đường y = x² và y = x³ trên cùng hệ trục, có chú giải, tiêu đề, nhãn trục, lưới"
   ],
   "ket_qua": "Hai đường cong: parabol y = x^2 và đường bậc ba y = x^3, có chú giải.",
   "anh": "img/ket-qua/5-11.webp",
   "so_do": "img/so-do/5-11.svg"
  },
  {
   "id": "5.12",
   "ten": "Đồ thị sin và cos",
   "chu_de": "Đồ họa – Matplotlib",
   "tu_luyen": true,
   "de": "Vẽ đồ thị hai hàm sin và cos theo góc từ 0 đến 360 độ (bước nhảy 5 độ) trên cùng một hệ trục, có chú giải, tiêu đề, nhãn trục và lưới. Nhớ đổi độ sang radian trước khi tính.",
   "y_tuong": [
    "math.sin và math.cos nhận góc theo radian, nên đổi độ sang radian bằng math.radians trước khi tính.",
    "Vòng lặp while góc 0..360 bước 5: thêm góc (độ) vào x và giá trị sin, cos vào hai list.",
    "Vẽ hai đường có label rồi gọi legend."
   ],
   "flow_notes": [
    "Trục x giữ đơn vị độ cho dễ đọc, chỉ phần tính toán dùng radian."
   ],
   "ma_gia": "BẮT ĐẦU\n  x, gia_tri_sin, gia_tri_cos ← các danh sách rỗng;  goc ← 0\n  TRONG KHI goc ≤ 360 LÀM\n      radian ← đổi goc sang radian\n      Thêm goc vào x;  sin(radian), cos(radian) vào hai danh sách\n      goc ← goc + 5\n  Vẽ hai đường sin, cos theo x (có nhãn)\n  Thêm tiêu đề, nhãn trục, chú giải, lưới\n  Lưu hình b6.png, hiển thị\nKẾT THÚC",
   "ham": [
    [
     "import math",
     "Thư viện toán"
    ],
    [
     "math.radians(goc)",
     "Đổi độ sang radian"
    ],
    [
     "math.sin / math.cos",
     "Tính sin, cos"
    ],
    [
     "plt.plot(..., label=...) + plt.legend()",
     "Hai đường có chú giải"
    ],
    [
     "plt.savefig(\"ten.png\", dpi=120)",
     "Lưu hình ra tệp (gọi trước show)"
    ],
    [
     "plt.show()",
     "Hiển thị cửa sổ biểu đồ"
    ]
   ],
   "input": [
    "Không nhập; góc từ 0 đến 360 độ, bước 5"
   ],
   "output": [
    "Hai đường sin và cos trên cùng hệ trục, có chú giải, tiêu đề, nhãn trục, lưới"
   ],
   "ket_qua": "Hai đường hình sóng sin và cos lệch pha nhau, dao động trong khoảng -1 đến 1.",
   "anh": "img/ket-qua/5-12.webp",
   "so_do": "img/so-do/5-12.svg"
  },
  {
   "id": "5.13",
   "ten": "Biểu đồ tần suất",
   "chu_de": "Đồ họa – Matplotlib",
   "tu_luyen": true,
   "de": "Cho danh sách điểm của 20 sinh viên (trong code mẫu). Vẽ biểu đồ tần suất (histogram) với các khoảng 0-2, 2-4, 4-6, 6-8, 8-10 để xem phân bố điểm, có tiêu đề, nhãn trục và viền cột.",
   "y_tuong": [
    "Histogram đếm số giá trị rơi vào từng khoảng; các mốc chia khoảng truyền qua bins = [0, 2, 4, 6, 8, 10].",
    "edgecolor=\"black\" để thấy rõ ranh giới giữa các cột."
   ],
   "flow_notes": [
    "Chương trình tuần tự; hist tự đếm tần suất, không cần vòng lặp."
   ],
   "ma_gia": "BẮT ĐẦU\n  diem ← điểm 20 sinh viên\n  Vẽ biểu đồ tần suất diem với mốc 0, 2, 4, 6, 8, 10, viền đen\n  Thêm tiêu đề, nhãn trục\n  Lưu hình b7.png, hiển thị\nKẾT THÚC",
   "ham": [
    [
     "plt.hist(ds, bins=[...], edgecolor=\"black\")",
     "Biểu đồ tần suất theo khoảng"
    ],
    [
     "bins",
     "Danh sách mốc chia khoảng"
    ],
    [
     "plt.title / xlabel / ylabel",
     "Tiêu đề, nhãn trục"
    ],
    [
     "plt.savefig(\"ten.png\", dpi=120)",
     "Lưu hình ra tệp (gọi trước show)"
    ],
    [
     "plt.show()",
     "Hiển thị cửa sổ biểu đồ"
    ]
   ],
   "input": [
    "Dữ liệu cho sẵn: điểm 20 sinh viên [5, 6, 6, 7, 7, 7, 8, 8, 9, 10, 4, 6, 7, 8, 5, 9, 7, 6, 8, 7]"
   ],
   "output": [
    "Biểu đồ tần suất với các khoảng 0-2, 2-4, 4-6, 6-8, 8-10, có viền cột"
   ],
   "ket_qua": "Biểu đồ tần suất cho thấy phần lớn sinh viên đạt điểm trong khoảng 6 đến 8.",
   "anh": "img/ket-qua/5-13.webp",
   "so_do": "img/so-do/5-13.svg"
  },
  {
   "id": "5.14",
   "ten": "Kết hợp nhiều biểu đồ con",
   "chu_de": "Đồ họa – Matplotlib",
   "tu_luyen": true,
   "de": "Trong một cửa sổ, vẽ hai biểu đồ nằm cạnh nhau: bên trái là biểu đồ đường doanh thu 5 tháng, bên phải là biểu đồ cột số lượng ba sản phẩm. Mỗi biểu đồ có tiêu đề riêng.",
   "y_tuong": [
    "plt.subplots(1, 2) tạo 1 hàng 2 cột biểu đồ con, trả về hinh và mảng truc.",
    "Vẽ trên từng trục: truc[0].plot cho doanh thu, truc[1].bar cho số lượng; tiêu đề, nhãn dùng set_title, set_xlabel, set_ylabel.",
    "tight_layout() giãn khoảng cách để chữ hai biểu đồ không đè nhau."
   ],
   "flow_notes": [
    "Hai ô vẽ lần lượt trên truc[0] và truc[1], không phải trên plt."
   ],
   "ma_gia": "BẮT ĐẦU\n  Chuẩn bị thang, doanh_thu, san_pham, so_luong\n  Tạo hình có 1 hàng, 2 biểu đồ con\n  Biểu đồ trái: đường doanh_thu theo thang + tiêu đề, nhãn trục\n  Biểu đồ phải: cột so_luong theo san_pham + tiêu đề, nhãn trục\n  Căn chỉnh bố cục\n  Lưu hình b8.png, hiển thị\nKẾT THÚC",
   "ham": [
    [
     "hinh, truc = plt.subplots(1, 2, figsize=(10, 4))",
     "Tạo 2 biểu đồ con cạnh nhau"
    ],
    [
     "truc[i].plot / truc[i].bar",
     "Vẽ trên biểu đồ con i"
    ],
    [
     "set_title / set_xlabel / set_ylabel",
     "Chú thích cho biểu đồ con"
    ],
    [
     "plt.tight_layout()",
     "Tránh chữ đè nhau"
    ],
    [
     "plt.savefig(\"ten.png\", dpi=120)",
     "Lưu hình ra tệp (gọi trước show)"
    ],
    [
     "plt.show()",
     "Hiển thị cửa sổ biểu đồ"
    ]
   ],
   "input": [
    "Dữ liệu cho sẵn: doanh thu 5 tháng [10, 12, 9, 15, 14]; sản phẩm A, B, C với số lượng [5, 9, 4]"
   ],
   "output": [
    "Một cửa sổ có 2 biểu đồ cạnh nhau: đường (trái) và cột (phải), mỗi biểu đồ có tiêu đề riêng"
   ],
   "ket_qua": "Cửa sổ chứa hai biểu đồ cạnh nhau: một đường và một cột, mỗi biểu đồ có tiêu đề riêng.",
   "anh": "img/ket-qua/5-14.webp",
   "so_do": "img/so-do/5-14.svg"
  },
  {
   "id": "5.15",
   "ten": "Đường cong tham số",
   "chu_de": "Đồ họa – Matplotlib",
   "tu_luyen": true,
   "de": "Dùng tọa độ tham số theo góc t từ 0 đến 360 độ để vẽ hai hình cạnh nhau: bên trái là một đường tròn bán kính 1 (x = cos t, y = sin t), bên phải là một đường hoa hồng tám cánh với bán kính r = cos(4t), rồi x = r cos t, y = r sin t. Đặt tỉ lệ trục bằng nhau để hình không bị méo.",
   "y_tuong": [
    "Đường cong tham số: mỗi góc t cho một điểm. Đường tròn: (cos t, sin t). Hoa hồng: r = cos(4t), điểm (r cos t, r sin t).",
    "Một vòng lặp sinh cả 4 list tọa độ (đổi góc sang radian trước).",
    "set_aspect(\"equal\") để một đơn vị trên hai trục dài bằng nhau, hình tròn không bị méo thành elip."
   ],
   "flow_notes": [
    "Vòng lặp chạy 361 lần, mỗi lần thêm một điểm cho cả hai hình."
   ],
   "ma_gia": "BẮT ĐẦU\n  x_tron, y_tron, x_hoa, y_hoa ← các danh sách rỗng;  goc ← 0\n  TRONG KHI goc ≤ 360 LÀM\n      t ← đổi goc sang radian\n      Thêm (cos t, sin t) vào đường tròn\n      r ← cos(4t);  thêm (r·cos t, r·sin t) vào hoa hồng\n      goc ← goc + 1\n  Tạo 2 biểu đồ con; vẽ đường tròn bên trái, hoa hồng bên phải\n  Đặt tỉ lệ trục bằng nhau cho cả hai, thêm tiêu đề\n  Lưu hình b9.png, hiển thị\nKẾT THÚC",
   "ham": [
    [
     "math.radians, math.cos, math.sin",
     "Đổi góc, tính tọa độ"
    ],
    [
     "plt.subplots(1, 2)",
     "Hai hình cạnh nhau"
    ],
    [
     "truc[i].set_aspect(\"equal\")",
     "Tỉ lệ trục bằng nhau, hình không méo"
    ],
    [
     "truc[i].plot(x, y)",
     "Vẽ đường cong từ các điểm"
    ],
    [
     "plt.savefig(\"ten.png\", dpi=120)",
     "Lưu hình ra tệp (gọi trước show)"
    ],
    [
     "plt.show()",
     "Hiển thị cửa sổ biểu đồ"
    ]
   ],
   "input": [
    "Không nhập; góc t từ 0 đến 360 độ, bước 1"
   ],
   "output": [
    "Hai hình cạnh nhau: đường tròn bán kính 1 và đường hoa hồng 8 cánh r = cos(4t), tỉ lệ trục bằng nhau"
   ],
   "ket_qua": "Bên trái một đường tròn, bên phải một đường hoa hồng tám cánh đối xứng.",
   "anh": "img/ket-qua/5-15.webp",
   "so_do": "img/so-do/5-15.svg"
  }
 ]
});
