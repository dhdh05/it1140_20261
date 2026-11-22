// Dữ liệu công khai: bước 1–5 (không có code mẫu). Sinh tự động, sửa nội dung rồi chạy lại build.
window.GIAI_BAI = window.GIAI_BAI || [];
window.GIAI_BAI.push({
 "buoi": "4",
 "ten": "Bài thực hành số 4",
 "chu_de": "Module và tập tin",
 "bai": [
  {
   "id": "4.1",
   "ten": "Thống kê cơ bản một tệp văn bản",
   "chu_de": "Đọc tệp, try/except",
   "tu_luyen": false,
   "de": "Đọc tệp dulieu.txt trong cùng thư mục với chương trình. In số dòng, số từ và số ký tự của tệp, mỗi giá trị trên một dòng. Không tính ký tự xuống dòng vào số ký tự. Nếu tệp không tồn tại, in KHONG_TIM_THAY_TEP.",
   "y_tuong": [
    "Mở tệp trong khối try; nếu tệp không có thì Python báo FileNotFoundError, ta bắt lỗi đó và in KHONG_TIM_THAY_TEP.",
    "Duyệt từng dòng của tệp: mỗi dòng cộng 1 vào số dòng, cộng số từ (len(dong.split())) và số ký tự.",
    "Bỏ ký tự xuống dòng ở cuối bằng rstrip(\"\\n\") trước khi đếm ký tự, vì đề không tính ký tự này."
   ],
   "flow_notes": [
    "Hình thoi đầu tiên là khối try/except: mở tệp thất bại thì đi nhánh Sai và in thông báo.",
    "Vòng lặp duyệt từng dòng; ba biến đếm được cập nhật cùng lúc trong thân vòng lặp.",
    "Tệp rỗng: vòng lặp không chạy lần nào, kết quả là 0, 0, 0."
   ],
   "ma_gia": "BẮT ĐẦU\n  THỬ mở tệp dulieu.txt để đọc\n  NẾU không mở được (tệp không tồn tại) THÌ\n      In \"KHONG_TIM_THAY_TEP\"\n  NGƯỢC LẠI\n      so_dong ← 0;  so_tu ← 0;  so_ky_tu ← 0\n      VỚI MỖI dong TRONG tệp\n          Bỏ ký tự xuống dòng ở cuối dong\n          so_dong ← so_dong + 1\n          so_tu ← so_tu + số từ của dong\n          so_ky_tu ← so_ky_tu + độ dài dong\n      Đóng tệp\n      In so_dong, so_tu, so_ky_tu (mỗi giá trị một dòng)\nKẾT THÚC",
   "ham": [
    [
     "open(ten, \"r\", encoding=\"utf-8\")",
     "Mở tệp văn bản để đọc"
    ],
    [
     "try / except FileNotFoundError / else",
     "Bắt lỗi tệp không tồn tại; else chạy khi mở thành công"
    ],
    [
     "for dong in f",
     "Duyệt từng dòng của tệp"
    ],
    [
     "dong.rstrip(\"\\n\")",
     "Bỏ ký tự xuống dòng ở cuối"
    ],
    [
     "len(dong.split())",
     "Số từ trong một dòng"
    ],
    [
     "f.close()",
     "Đóng tệp sau khi đọc xong"
    ]
   ],
   "input": [
    "Tệp dulieu.txt (mã hóa UTF-8)."
   ],
   "output": [
    "Ba dòng: số dòng, số từ, số ký tự."
   ],
   "vi_du": {
    "inp": "[dulieu.txt]\nTin hoc dai cuong\nLap trinh Python",
    "out": "2\n7\n33",
    "giai": [
     "Dòng 1: \"Tin hoc dai cuong\" có 4 từ, 17 ký tự",
     "Dòng 2: \"Lap trinh Python\" có 3 từ, 16 ký tự",
     "Tổng: 2 dòng, 7 từ, 33 ký tự"
    ]
   },
   "so_do": "img/so-do/4-1.svg"
  },
  {
   "id": "4.2",
   "ten": "Ghi danh sách vào tệp",
   "chu_de": "Ghi tệp, with",
   "tu_luyen": false,
   "de": "Nhập số nguyên dương n, sau đó nhập n dòng văn bản. Ghi n dòng đó vào tệp ketqua.txt, mỗi dòng được đánh số theo mẫu i. noi_dung (bắt đầu từ 1). Sau khi ghi xong, in DA_GHI kèm số dòng đã ghi.",
   "y_tuong": [
    "Mở tệp ketqua.txt ở chế độ \"w\" bằng with để tệp tự đóng khi ghi xong.",
    "Lặp i từ 1 đến n: đọc một dòng nội dung, ghi vào tệp theo mẫu \"i. noi_dung\" kèm \"\\n\".",
    "f.write không tự xuống dòng, nên phải tự thêm \"\\n\" ở cuối mỗi dòng."
   ],
   "flow_notes": [
    "Khối with mở tệp trước vòng lặp và tự đóng tệp sau vòng lặp.",
    "Mỗi vòng: nhập một dòng rồi ghi ngay dòng đó (đã đánh số) vào tệp.",
    "Chỉ in DA_GHI n ra màn hình, nội dung tệp do hệ thống tự mở để đối chiếu."
   ],
   "ma_gia": "BẮT ĐẦU\n  Nhập n\n  Mở tệp ketqua.txt để ghi mới\n  LẶP i từ 1 đến n\n      Nhập noi_dung\n      Ghi \"i. noi_dung\" và ký tự xuống dòng vào tệp\n  Đóng tệp\n  In \"DA_GHI\", n\nKẾT THÚC",
   "ham": [
    [
     "with open(ten, \"w\", encoding=\"utf-8\") as f",
     "Mở tệp để ghi mới, tự đóng khi ra khỏi khối"
    ],
    [
     "range(1, n + 1)",
     "Chỉ số i chạy từ 1 đến n"
    ],
    [
     "f.write(chuoi)",
     "Ghi chuỗi vào tệp, không tự xuống dòng"
    ],
    [
     "f\"{i}. {noi_dung}\\n\"",
     "Tạo dòng đã đánh số"
    ],
    [
     "print(\"DA_GHI\", n)",
     "In kết quả, hai giá trị cách nhau 1 dấu cách"
    ]
   ],
   "input": [
    "Dòng 1: số nguyên dương n. n dòng tiếp theo: nội dung."
   ],
   "output": [
    "Một dòng DA_GHI n trên màn hình và tệp ketqua.txt gồm n dòng đã đánh số."
   ],
   "vi_du": {
    "inp": "2\nHoc Python\nHoc thuat toan",
    "out": "DA_GHI 2\n--- ketqua.txt ---\n1. Hoc Python\n2. Hoc thuat toan",
    "giai": [
     "i = 1: ghi \"1. Hoc Python\\n\"",
     "i = 2: ghi \"2. Hoc thuat toan\\n\"",
     "Ghi xong, in DA_GHI 2"
    ]
   },
   "ghi_chu": "sau khi chương trình chạy xong, hệ thống sẽ tự động mở tệp ketqua.txt và in nội dung của tệp ra để đối chiếu. Bài làm không cần tự in nội dung tệp này.",
   "so_do": "img/so-do/4-2.svg"
  },
  {
   "id": "4.3",
   "ten": "Tính toán trên tệp số",
   "chu_de": "Đọc tệp, list",
   "tu_luyen": false,
   "de": "Tệp so.txt chứa nhiều dòng, mỗi dòng một số nguyên. Đọc tệp và in tổng, giá trị lớn nhất, giá trị nhỏ nhất và trung bình cộng (2 chữ số thập phân). Bỏ qua các dòng trống. Nếu tệp không có số nào, in TEP_RONG.",
   "y_tuong": [
    "Đọc từng dòng, strip() để bỏ dấu cách và xuống dòng; dòng rỗng thì bỏ qua.",
    "Dòng có số thì ép sang int và thêm vào danh_sach.",
    "Nếu danh_sach rỗng thì in TEP_RONG; ngược lại dùng sum, max, min và chia trung bình."
   ],
   "flow_notes": [
    "Vòng lặp đọc tệp chỉ thêm vào danh sách những dòng không rỗng.",
    "Hình thoi sau vòng lặp tách trường hợp tệp không có số nào để tránh chia cho 0."
   ],
   "ma_gia": "BẮT ĐẦU\n  danh_sach ← danh sách rỗng\n  Mở tệp so.txt để đọc\n  VỚI MỖI dong TRONG tệp\n      dong ← dong bỏ khoảng trắng hai đầu\n      NẾU dong khác rỗng THÌ\n          Thêm số nguyên dong vào danh_sach\n  NẾU danh_sach rỗng THÌ\n      In \"TEP_RONG\"\n  NGƯỢC LẠI\n      In tổng, lớn nhất, nhỏ nhất\n      In tổng / số phần tử (2 chữ số thập phân)\nKẾT THÚC",
   "ham": [
    [
     "with open(\"so.txt\", \"r\", encoding=\"utf-8\")",
     "Mở tệp để đọc"
    ],
    [
     "dong.strip()",
     "Bỏ khoảng trắng và \\n hai đầu"
    ],
    [
     "int(dong)",
     "Đổi chuỗi sang số nguyên"
    ],
    [
     "sum, max, min, len",
     "Tổng, lớn nhất, nhỏ nhất, số phần tử"
    ],
    [
     "f\"{x:.2f}\"",
     "Định dạng 2 chữ số thập phân"
    ]
   ],
   "input": [
    "Tệp so.txt."
   ],
   "output": [
    "Bốn dòng: tổng, lớn nhất, nhỏ nhất, trung bình cộng; hoặc TEP_RONG."
   ],
   "vi_du": {
    "inp": "[so.txt]\n10\n\n-4\n\n7",
    "out": "13\n10\n-4\n4.33",
    "giai": [
     "Bỏ 2 dòng trống, danh_sach = [10, -4, 7]",
     "Tổng 13, lớn nhất 10, nhỏ nhất -4",
     "Trung bình 13 / 3 = 4.33"
    ]
   },
   "so_do": "img/so-do/4-3.svg"
  },
  {
   "id": "4.4",
   "ten": "Tìm dòng chứa từ khóa",
   "chu_de": "Đọc tệp, chuỗi",
   "tu_luyen": false,
   "de": "Nhập một từ khóa từ bàn phím, sau đó đọc tệp vanban.txt. In số thứ tự và nội dung của mọi dòng có chứa từ khóa (không phân biệt chữ hoa chữ thường) theo mẫu i: noi_dung, với i bắt đầu từ 1. Cuối cùng in tổng số dòng tìm được theo mẫu TIM_THAY k.",
   "y_tuong": [
    "Đưa từ khóa và từng dòng về chữ thường rồi so khớp bằng toán tử in, như vậy không phân biệt hoa thường.",
    "Đếm số thứ tự dòng (so_dong) cho mọi dòng, kể cả dòng không khớp, để in đúng vị trí.",
    "In dòng gốc (giữ nguyên chữ hoa) chứ không in bản đã đổi chữ thường."
   ],
   "flow_notes": [
    "so_dong tăng ở mọi vòng, còn dem chỉ tăng khi dòng có chứa từ khóa.",
    "Dòng in ra giữ nguyên chữ hoa chữ thường như trong tệp."
   ],
   "ma_gia": "BẮT ĐẦU\n  Nhập tu_khoa, bỏ khoảng trắng thừa, đổi chữ thường\n  dem ← 0;  so_dong ← 0\n  Mở tệp vanban.txt để đọc\n  VỚI MỖI dong TRONG tệp\n      so_dong ← so_dong + 1\n      Bỏ ký tự xuống dòng ở cuối dong\n      NẾU tu_khoa nằm trong (dong viết thường) THÌ\n          In \"so_dong: dong\"\n          dem ← dem + 1\n  In \"TIM_THAY\", dem\nKẾT THÚC",
   "ham": [
    [
     "input().strip().lower()",
     "Đọc từ khóa, bỏ khoảng trắng, đổi chữ thường"
    ],
    [
     "dong.lower()",
     "Bản chữ thường của dòng để so khớp"
    ],
    [
     "a in b (chuỗi)",
     "Kiểm tra a có là chuỗi con của b"
    ],
    [
     "dong.rstrip(\"\\n\")",
     "Bỏ ký tự xuống dòng trước khi in"
    ],
    [
     "f\"{so_dong}: {dong}\"",
     "In theo mẫu i: noi_dung"
    ]
   ],
   "input": [
    "Dòng nhập: từ khóa. Tệp vanban.txt."
   ],
   "output": [
    "Các dòng khớp và một dòng TIM_THAY k."
   ],
   "vi_du": {
    "inp": "[vanban.txt]\nHoc Python co ban\nThuat toan\nPYTHON nang cao\n[bàn phím] python",
    "out": "1: Hoc Python co ban\n3: PYTHON nang cao\nTIM_THAY 2",
    "giai": [
     "Dòng 1 chứa \"python\" → in, dem = 1",
     "Dòng 2 không chứa → bỏ qua",
     "Dòng 3 chứa (sau khi lower) → in, dem = 2"
    ]
   },
   "so_do": "img/so-do/4-4.svg"
  },
  {
   "id": "4.5",
   "ten": "Đếm tần suất từ",
   "chu_de": "Đọc tệp, hai list song song",
   "tu_luyen": false,
   "de": "Đọc tệp vanban.txt, tách toàn bộ nội dung thành các từ (phân tách bởi dấu cách và ký tự xuống dòng), chuyển về chữ thường. Đếm số lần xuất hiện của mỗi từ và in ra theo thứ tự xuất hiện lần đầu, mỗi dòng theo mẫu tu so_lan. Gợi ý: dùng hai danh sách song song, một danh sách lưu từ và một danh sách lưu số đếm tương ứng.",
   "y_tuong": [
    "Đọc cả tệp bằng f.read(), đổi chữ thường, split() để tách thành các từ (tách theo cả dấu cách và xuống dòng).",
    "Hai list song song: tu[i] là một từ, so_lan[i] là số lần xuất hiện của từ đó.",
    "Gặp từ đã có: tìm vị trí bằng tu.index(t) rồi tăng so_lan; từ mới: thêm vào cuối cả hai list. Thứ tự in là thứ tự xuất hiện đầu."
   ],
   "flow_notes": [
    "Vòng lặp thứ nhất đếm, vòng lặp thứ hai in kết quả theo chỉ số i.",
    "Hình thoi t in tu chọn giữa tăng số đếm và thêm từ mới."
   ],
   "ma_gia": "BẮT ĐẦU\n  tu ← danh sách rỗng;  so_lan ← danh sách rỗng\n  Đọc toàn bộ tệp vanban.txt vào noi_dung\n  VỚI MỖI t TRONG các từ của (noi_dung viết thường)\n      NẾU t đã có trong tu THÌ\n          vi_tri ← vị trí của t trong tu\n          so_lan[vi_tri] ← so_lan[vi_tri] + 1\n      NGƯỢC LẠI\n          Thêm t vào cuối tu;  thêm 1 vào cuối so_lan\n  LẶP i từ 0 đến len(tu) − 1\n      In tu[i], so_lan[i]\nKẾT THÚC",
   "ham": [
    [
     "f.read()",
     "Đọc toàn bộ tệp thành một chuỗi"
    ],
    [
     "s.lower().split()",
     "Đổi chữ thường rồi tách từ theo mọi khoảng trắng"
    ],
    [
     "t in tu",
     "Kiểm tra từ đã xuất hiện chưa"
    ],
    [
     "tu.index(t)",
     "Vị trí của t trong list tu"
    ],
    [
     "append",
     "Thêm vào cuối list"
    ],
    [
     "range(len(tu))",
     "Duyệt hai list song song theo chỉ số"
    ]
   ],
   "input": [
    "Tệp vanban.txt."
   ],
   "output": [
    "Mỗi dòng gồm một từ và số lần xuất hiện."
   ],
   "vi_du": {
    "inp": "[vanban.txt]\nhoc hoc nua hoc mai",
    "out": "hoc 3\nnua 1\nmai 1",
    "giai": [
     "hoc mới → tu = [hoc], so_lan = [1]",
     "hoc có rồi → so_lan = [2]",
     "nua mới → [hoc, nua], [2, 1]; hoc → [3, 1]; mai mới → [3, 1, 1]"
    ]
   },
   "so_do": "img/so-do/4-5.svg"
  },
  {
   "id": "4.6",
   "ten": "Chuẩn hóa văn bản",
   "chu_de": "Đọc–ghi đồng thời",
   "tu_luyen": true,
   "de": "Đọc tệp thô goc.txt, bỏ các dòng trống, bỏ dấu cách thừa ở hai đầu mỗi dòng và thay nhiều dấu cách liên tiếp giữa các từ bằng đúng một dấu cách. Ghi kết quả vào tệp chuanhoa.txt và in số dòng đã ghi.",
   "y_tuong": [
    "Mở cùng lúc tệp nguồn (đọc) và tệp đích (ghi) bằng hai khối with lồng nhau.",
    "dong.split() vừa bỏ khoảng trắng hai đầu vừa gộp nhiều dấu cách, \" \".join(tu) ghép lại với đúng một dấu cách.",
    "Dòng trống cho split() rỗng: bỏ qua; dòng có chữ thì ghi ra và tăng biến đếm."
   ],
   "flow_notes": [
    "Hai tệp được mở trước vòng lặp; mỗi dòng đọc vào được xử lý và ghi ngay.",
    "Chỉ dòng có ít nhất một từ mới được ghi và đếm."
   ],
   "ma_gia": "BẮT ĐẦU\n  dem ← 0\n  Mở goc.txt để đọc, mở chuanhoa.txt để ghi\n  VỚI MỖI dong TRONG goc.txt\n      tu ← danh sách các từ của dong\n      NẾU tu không rỗng THÌ\n          Ghi các từ nối bằng 1 dấu cách, kèm xuống dòng\n          dem ← dem + 1\n  In dem\nKẾT THÚC",
   "ham": [
    [
     "with ... as f_in: with ... as f_out:",
     "Mở đồng thời tệp đọc và tệp ghi"
    ],
    [
     "dong.split()",
     "Tách từ, tự bỏ khoảng trắng thừa"
    ],
    [
     "\" \".join(tu)",
     "Ghép các từ với đúng một dấu cách"
    ],
    [
     "len(tu) > 0",
     "Dòng có chữ"
    ],
    [
     "f_out.write(... + \"\\n\")",
     "Ghi một dòng vào tệp đích"
    ]
   ],
   "input": [
    "Tệp goc.txt."
   ],
   "output": [
    "Một số nguyên là số dòng đã ghi, và tệp chuanhoa.txt."
   ],
   "vi_du": {
    "inp": "[goc.txt]\n␣␣Tin␣␣␣hoc\n\n␣␣␣dai cuong",
    "out": "2\n--- chuanhoa.txt ---\nTin hoc\ndai cuong",
    "giai": [
     "\"  Tin   hoc\".split() = [\"Tin\", \"hoc\"] → ghi \"Tin hoc\"",
     "Dòng trống → split() = [] → bỏ qua",
     "\"   dai cuong\" → ghi \"dai cuong\"; dem = 2"
    ]
   },
   "ghi_chu": "sau khi chương trình chạy xong, hệ thống sẽ tự động mở tệp chuanhoa.txt và in nội dung của tệp ra để đối chiếu. Bài làm không cần tự in nội dung tệp này.",
   "so_do": "img/so-do/4-6.svg"
  },
  {
   "id": "4.7",
   "ten": "Gộp 2 tệp",
   "chu_de": "Đọc nhiều tệp, xử lý lỗi",
   "tu_luyen": true,
   "de": "Đọc hai tệp a.txt và b.txt, ghi toàn bộ nội dung của a.txt rồi đến b.txt vào tệp gop.txt. In tổng số dòng của tệp kết quả. Nếu một trong hai tệp không tồn tại, in THIEU_TEP và không tạo tệp kết quả.",
   "y_tuong": [
    "Đọc cả hai tệp bằng readlines() trong một khối try; thiếu bất kỳ tệp nào thì nhảy vào except và in THIEU_TEP.",
    "Chỉ mở gop.txt để ghi trong nhánh else (khi đọc được cả hai), nhờ vậy thiếu tệp thì không tạo tệp kết quả.",
    "Dòng cuối của mỗi tệp có thể không có \"\\n\"; thêm vào trước khi ghi để các dòng không bị dính nhau."
   ],
   "flow_notes": [
    "Hình thoi đầu là khối try: đọc được cả a.txt và b.txt mới đi tiếp nhánh Đúng.",
    "Trong vòng lặp ghi, mỗi dòng được bổ sung \"\\n\" nếu còn thiếu."
   ],
   "ma_gia": "BẮT ĐẦU\n  THỬ\n      dong_a ← các dòng của a.txt\n      dong_b ← các dòng của b.txt\n  NẾU thiếu tệp THÌ\n      In \"THIEU_TEP\"\n  NGƯỢC LẠI\n      tat_ca ← dong_a nối dong_b\n      Mở gop.txt để ghi\n      VỚI MỖI dong TRONG tat_ca\n          NẾU dong chưa kết thúc bằng \"\\n\" THÌ thêm \"\\n\"\n          Ghi dong vào gop.txt\n      In số dòng của tat_ca\nKẾT THÚC",
   "ham": [
    [
     "f.readlines()",
     "Đọc tệp thành list các dòng (còn \\n)"
    ],
    [
     "try / except FileNotFoundError / else",
     "Bắt lỗi thiếu tệp"
    ],
    [
     "dong_a + dong_b",
     "Nối hai list"
    ],
    [
     "dong.endswith(\"\\n\")",
     "Kiểm tra dòng đã có ký tự xuống dòng"
    ],
    [
     "len(tat_ca)",
     "Tổng số dòng"
    ]
   ],
   "input": [
    "Hai tệp a.txt và b.txt."
   ],
   "output": [
    "Tổng số dòng của tệp gộp, hoặc THIEU_TEP."
   ],
   "vi_du": {
    "inp": "[a.txt]\n1\n2\n[b.txt]\n3",
    "out": "3\n--- gop.txt ---\n1\n2\n3",
    "giai": [
     "dong_a = [\"1\\n\", \"2\\n\"], dong_b = [\"3\\n\"]",
     "tat_ca có 3 dòng, ghi lần lượt vào gop.txt",
     "In 3"
    ]
   },
   "ghi_chu": "sau khi chương trình chạy xong, hệ thống sẽ tự động mở tệp gop.txt và in nội dung của tệp ra để đối chiếu. Bài làm không cần tự in nội dung tệp này.",
   "so_do": "img/so-do/4-7.svg"
  },
  {
   "id": "4.8",
   "ten": "Bảng điểm dạng CSV",
   "chu_de": "Đọc CSV, split(',')",
   "tu_luyen": true,
   "de": "Tệp diem.csv có dòng đầu là tiêu đề ho_ten,toan,ly,hoa và các dòng sau là dữ liệu, các trường cách nhau bởi dấu phẩy. Tính điểm trung bình ba môn của từng sinh viên và in mỗi sinh viên trên một dòng theo mẫu ho_ten diem_tb, với điểm trung bình lấy 2 chữ số thập phân. Cuối cùng in điểm trung bình của cả lớp theo mẫu LOP diem_tb.",
   "y_tuong": [
    "readlines() rồi duyệt từ chỉ số 1 để bỏ dòng tiêu đề ho_ten,toan,ly,hoa.",
    "Mỗi dòng: strip(), bỏ qua nếu rỗng, split(\",\") ra 4 trường, ép float 3 điểm và chia 3.",
    "Cộng dồn điểm trung bình từng SV và đếm số SV để in trung bình cả lớp ở cuối."
   ],
   "flow_notes": [
    "Vòng lặp bắt đầu từ i = 1, bỏ qua dòng tiêu đề.",
    "Dòng rỗng (thường ở cuối tệp) đi thẳng tới i = i + 1, không tính vào lớp."
   ],
   "ma_gia": "BẮT ĐẦU\n  dong ← mọi dòng của diem.csv\n  tong_lop ← 0;  so_sv ← 0\n  LẶP i từ 1 đến số dòng − 1        (bỏ dòng tiêu đề)\n      noi_dung ← dong[i] bỏ khoảng trắng hai đầu\n      NẾU noi_dung rỗng THÌ sang dòng tiếp\n      truong ← tách noi_dung theo dấu phẩy\n      diem_tb ← (toán + lý + hóa) / 3\n      In ho_ten, diem_tb (2 chữ số thập phân)\n      tong_lop ← tong_lop + diem_tb;  so_sv ← so_sv + 1\n  In \"LOP\", tong_lop / so_sv (2 chữ số thập phân)\nKẾT THÚC",
   "ham": [
    [
     "f.readlines()",
     "Đọc mọi dòng vào list"
    ],
    [
     "range(1, len(dong))",
     "Duyệt từ dòng thứ 2, bỏ tiêu đề"
    ],
    [
     "s.split(\",\")",
     "Tách các trường CSV"
    ],
    [
     "float(x)",
     "Đổi điểm sang số thực"
    ],
    [
     "continue",
     "Bỏ qua dòng rỗng"
    ],
    [
     "f\"{x:.2f}\"",
     "Định dạng 2 chữ số thập phân"
    ]
   ],
   "input": [
    "Tệp diem.csv."
   ],
   "output": [
    "Mỗi sinh viên một dòng và một dòng tổng kết của lớp."
   ],
   "vi_du": {
    "inp": "[diem.csv]\nho_ten,toan,ly,hoa\nAn,8,7,9\nBinh,5,6,4",
    "out": "An 8.00\nBinh 5.00\nLOP 6.50",
    "giai": [
     "An: (8 + 7 + 9) / 3 = 8.00",
     "Binh: (5 + 6 + 4) / 3 = 5.00",
     "LOP: (8 + 5) / 2 = 6.50"
    ]
   },
   "so_do": "img/so-do/4-8.svg"
  },
  {
   "id": "4.9",
   "ten": "Lọc và ghi báo cáo",
   "chu_de": "Đọc CSV, lọc và sắp xếp",
   "tu_luyen": true,
   "de": "Đọc tệp diem.csv có cùng định dạng như bài 4.8. Ghi vào tệp baocao.txt danh sách các sinh viên có điểm trung bình từ 5 trở lên theo mẫu ho_ten diem_tb (2 chữ số thập phân), sắp xếp giảm dần theo điểm trung bình. Trên màn hình in số sinh viên đạt và số sinh viên chưa đạt, cách nhau bởi dấu cách.",
   "y_tuong": [
    "Tính điểm trung bình như bài 4.8; SV đạt (≥ 5) lưu thành tuple (diem_tb, ho_ten), SV chưa đạt chỉ cần đếm.",
    "Đặt điểm đứng đầu tuple để sort(reverse=True) sắp xếp giảm dần theo điểm.",
    "Ghi danh sách đã sắp vào baocao.txt theo mẫu ho_ten diem_tb, rồi in số đạt và số chưa đạt."
   ],
   "flow_notes": [
    "Hình thoi diem_tb >= 5 chia hai nhánh: lưu vào ket_qua hoặc tăng chua_dat.",
    "Sắp xếp và ghi tệp được làm sau khi đã duyệt hết các dòng."
   ],
   "ma_gia": "BẮT ĐẦU\n  dong ← mọi dòng của diem.csv\n  ket_qua ← danh sách rỗng;  chua_dat ← 0\n  LẶP i từ 1 đến số dòng − 1\n      NẾU dong[i] rỗng THÌ sang dòng tiếp\n      Tách trường, diem_tb ← (toán + lý + hóa) / 3\n      NẾU diem_tb ≥ 5 THÌ thêm (diem_tb, ho_ten) vào ket_qua\n      NGƯỢC LẠI chua_dat ← chua_dat + 1\n  Sắp xếp ket_qua giảm dần\n  Ghi từng \"ho_ten diem_tb\" (2 chữ số thập phân) vào baocao.txt\n  In số phần tử ket_qua, chua_dat\nKẾT THÚC",
   "ham": [
    [
     "(diem_tb, ho_ten)",
     "Tuple: so sánh theo phần tử đầu là điểm"
    ],
    [
     "ds.sort(reverse=True)",
     "Sắp xếp giảm dần"
    ],
    [
     "for diem_tb, ho_ten in ket_qua",
     "Duyệt và giải nén tuple"
    ],
    [
     "f.write(f\"{ho_ten} {diem_tb:.2f}\\n\")",
     "Ghi một dòng báo cáo"
    ],
    [
     "len(ket_qua)",
     "Số SV đạt"
    ]
   ],
   "input": [
    "Tệp diem.csv."
   ],
   "output": [
    "Một dòng gồm hai số nguyên, và tệp baocao.txt."
   ],
   "vi_du": {
    "inp": "[diem.csv]\nho_ten,toan,ly,hoa\nAn,8,7,9\nBinh,4,4,4\nCuong,6,6,6",
    "out": "2 1\n--- baocao.txt ---\nAn 8.00\nCuong 6.00",
    "giai": [
     "An 8.00 đạt, Binh 4.00 chưa đạt, Cuong 6.00 đạt",
     "ket_qua = [(8.0, An), (6.0, Cuong)] sau khi sắp giảm dần",
     "Màn hình: 2 1"
    ]
   },
   "ghi_chu": "sau khi chương trình chạy xong, hệ thống sẽ tự động mở tệp baocao.txt và in nội dung của tệp ra để đối chiếu. Bài làm không cần tự in nội dung tệp này.",
   "so_do": "img/so-do/4-9.svg"
  },
  {
   "id": "4.10",
   "ten": "Nhật ký nhiệt độ",
   "chu_de": "Đọc tệp, tuple",
   "tu_luyen": true,
   "de": "Tệp nhietdo.txt gồm nhiều dòng, mỗi dòng có dạng ngay nhiet_do, ví dụ 01/09 31.5. In ngày nóng nhất, ngày mát nhất và nhiệt độ trung bình (2 chữ số thập phân), mỗi kết quả trên một dòng theo mẫu NONG_NHAT ngay nhiet_do, MAT_NHAT ngay nhiet_do và TRUNG_BINH gia_tri. Nếu có nhiều ngày cùng giá trị, lấy ngày xuất hiện đầu tiên.",
   "y_tuong": [
    "Mỗi dòng không rỗng tách thành ngay và nhiet_do, lưu tuple (ngay, float(nhiet_do)) vào ban_ghi.",
    "Khởi tạo nong_nhat và mat_nhat bằng bản ghi đầu tiên, rồi duyệt để cập nhật khi gặp giá trị lớn hơn hẳn / nhỏ hơn hẳn.",
    "Dùng > và < (không dùng >=, <=) để giữ ngày xuất hiện đầu tiên khi trùng nhiệt độ."
   ],
   "flow_notes": [
    "Vòng lặp thứ nhất đọc tệp thành danh sách tuple, vòng lặp thứ hai tìm lớn nhất, nhỏ nhất và cộng tổng.",
    "In nhiệt độ bằng print nên 28.0 in ra là 28.0 (đúng mẫu)."
   ],
   "ma_gia": "BẮT ĐẦU\n  ban_ghi ← danh sách rỗng\n  VỚI MỖI dong TRONG tệp nhietdo.txt\n      dong ← dong bỏ khoảng trắng hai đầu\n      NẾU dong khác rỗng THÌ\n          Tách ngay, nhiet_do;  thêm (ngay, nhiet_do) vào ban_ghi\n  nong_nhat ← ban_ghi[0];  mat_nhat ← ban_ghi[0];  tong ← 0\n  VỚI MỖI (ngay, nhiet_do) TRONG ban_ghi\n      NẾU nhiet_do > nhiệt độ của nong_nhat THÌ nong_nhat ← (ngay, nhiet_do)\n      NẾU nhiet_do < nhiệt độ của mat_nhat THÌ mat_nhat ← (ngay, nhiet_do)\n      tong ← tong + nhiet_do\n  In \"NONG_NHAT\", ngày và nhiệt độ của nong_nhat\n  In \"MAT_NHAT\", ngày và nhiệt độ của mat_nhat\n  In \"TRUNG_BINH\", tong / số bản ghi (2 chữ số thập phân)\nKẾT THÚC",
   "ham": [
    [
     "dong.split()",
     "Tách ngày và nhiệt độ"
    ],
    [
     "(ngay, float(nhiet_do))",
     "Tuple một bản ghi"
    ],
    [
     "ban_ghi[0]",
     "Bản ghi đầu tiên làm giá trị khởi đầu"
    ],
    [
     "for ngay, nhiet_do in ban_ghi",
     "Duyệt và giải nén tuple"
    ],
    [
     "t[0], t[1]",
     "Lấy ngày, nhiệt độ của tuple"
    ],
    [
     "f\"TRUNG_BINH {x:.2f}\"",
     "In trung bình 2 chữ số"
    ]
   ],
   "input": [
    "Tệp nhietdo.txt."
   ],
   "output": [
    "Ba dòng theo mẫu đã mô tả."
   ],
   "vi_du": {
    "inp": "[nhietdo.txt]\n01/09 31.5\n02/09 28.0\n03/09 33.2",
    "out": "NONG_NHAT 03/09 33.2\nMAT_NHAT 02/09 28.0\nTRUNG_BINH 30.90",
    "giai": [
     "Nóng nhất: 33.2 (03/09); mát nhất: 28.0 (02/09)",
     "Tổng 31.5 + 28.0 + 33.2 = 92.7",
     "Trung bình 92.7 / 3 = 30.90"
    ]
   },
   "so_do": "img/so-do/4-10.svg"
  }
 ]
});
