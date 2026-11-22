// Dữ liệu công khai: bước 1–5 (không có code mẫu). Sinh tự động, sửa nội dung rồi chạy lại build.
window.GIAI_BAI = window.GIAI_BAI || [];
window.GIAI_BAI.push({
 "buoi": "3",
 "ten": "Bài thực hành số 3",
 "chu_de": "Chuỗi (tiếp), Tuple, List, Set, Dictionary",
 "bai": [
  {
   "id": "3.1",
   "ten": "Đổi sang hệ nhị phân",
   "chu_de": "Chuỗi",
   "tu_luyen": false,
   "de": "Nhập số nguyên không âm n. In biểu diễn nhị phân của n mà KHÔNG dùng hàm bin. Quy ước: số 0 in ra 0.",
   "y_tuong": [
    "Chia n liên tiếp cho 2, mỗi lần lấy số dư (0 hoặc 1).",
    "Đọc các số dư từ dưới lên là ra dãy nhị phân, nên ghép mỗi số dư vào ĐẦU chuỗi kết quả.",
    "n = 0 là trường hợp đặc biệt: vòng lặp không chạy lần nào, phải xử lý riêng."
   ],
   "input": [
    "Một số nguyên không âm n (n ≥ 0)"
   ],
   "output": [
    "Chuỗi nhị phân của n"
   ],
   "vi_du": {
    "inp": "10",
    "out": "1010",
    "giai": [
     "10 % 2 = 0  →  \"0\"",
     "5 % 2 = 1  →  \"10\"",
     "2 % 2 = 0  →  \"010\"",
     "1 % 2 = 1  →  \"1010\""
    ]
   },
   "flow_notes": [
    "Hình thoi n == 0 tách riêng trường hợp đặc biệt ngay từ đầu.",
    "Vòng lặp while n > 0 dừng khi n đã chia hết về 0.",
    "Mỗi vòng: lấy dư ghép vào đầu chuỗi, rồi chia nguyên n cho 2."
   ],
   "ma_gia": "BẮT ĐẦU\n  Nhập n\n  NẾU n = 0 THÌ\n      In \"0\"\n  NGƯỢC LẠI\n      ket_qua ← \"\"\n      TRONG KHI n > 0 LÀM\n          ket_qua ← (n mod 2) + ket_qua\n          n ← n div 2\n      In ket_qua\nKẾT THÚC",
   "ham": [
    [
     "input(), int()",
     "Đọc một dòng và đổi sang số nguyên"
    ],
    [
     "n % 2",
     "Lấy số dư khi chia cho 2 (bit cuối)"
    ],
    [
     "n //= 2",
     "Chia lấy phần nguyên, bỏ bit cuối"
    ],
    [
     "str(x)",
     "Đổi số dư sang chuỗi để nối được"
    ],
    [
     "a + b (chuỗi)",
     "Nối chuỗi; đặt số dư ở bên trái"
    ],
    [
     "print()",
     "In kết quả"
    ]
   ],
   "so_do": "img/so-do/3-1.svg"
  },
  {
   "id": "3.2",
   "ten": "Bảng điểm lớp học",
   "chu_de": "Tuple",
   "tu_luyen": false,
   "de": "Nhập số sinh viên n. Mỗi dòng tiếp theo gồm họ tên (không chứa dấu cách) và điểm số thực. Lưu mỗi sinh viên thành một tuple trong danh sách. In điểm trung bình của lớp (2 chữ số thập phân), tên sinh viên điểm cao nhất (nếu trùng, lấy người xuất hiện đầu tiên) và số sinh viên đạt (điểm ≥ 5).",
   "y_tuong": [
    "Mỗi sinh viên là một tuple (ten, diem), cả lớp là list lop.",
    "Chỉ cần MỘT lần duyệt lop để: cộng tổng, cập nhật người cao nhất, đếm số đạt.",
    "Cập nhật cao nhất khi diem > (lớn hơn hẳn) thì người xuất hiện đầu tiên được giữ lại."
   ],
   "input": [
    "Dòng 1: số nguyên dương n",
    "n dòng tiếp: tên và điểm, cách nhau dấu cách"
   ],
   "output": [
    "Dòng 1: điểm trung bình (2 chữ số thập phân)",
    "Dòng 2: tên SV có điểm cao nhất",
    "Dòng 3: số SV đạt (điểm ≥ 5)"
   ],
   "vi_du": {
    "inp": "3\nAn 8.5\nBinh 6\nCuong 4.5",
    "out": "6.33\nAn\n2",
    "giai": [
     "tong = 8.5 + 6 + 4.5 = 19  →  19 / 3 = 6.33",
     "Cao nhất: An (8.5)",
     "Đạt (≥ 5): An, Binh  →  2"
    ]
   },
   "flow_notes": [
    "Vòng lặp thứ nhất đọc n dòng, mỗi dòng tạo một tuple và thêm vào list.",
    "Khởi tạo cao_nhat = lop[0] (người đầu tiên), không khởi tạo bằng 0.",
    "Vòng lặp thứ hai làm cả 3 việc cùng lúc, sau đó in 3 dòng kết quả."
   ],
   "ma_gia": "BẮT ĐẦU\n  Nhập n;  lop ← danh sách rỗng\n  LẶP n lần\n      Nhập ten, diem\n      Thêm tuple (ten, diem) vào lop\n  tong ← 0;  dat ← 0;  cao_nhat ← lop[0]\n  VỚI MỖI (ten, diem) TRONG lop\n      tong ← tong + diem\n      NẾU diem > điểm của cao_nhat THÌ\n          cao_nhat ← (ten, diem)\n      NẾU diem ≥ 5 THÌ dat ← dat + 1\n  In tong / n  (2 chữ số thập phân)\n  In tên của cao_nhat\n  In dat\nKẾT THÚC",
   "ham": [
    [
     "input().split()",
     "Tách dòng thành tên và điểm"
    ],
    [
     "float(diem)",
     "Đổi điểm sang số thực"
    ],
    [
     "(ten, diem)",
     "Tạo tuple gom thông tin 1 SV"
    ],
    [
     "lop.append(t)",
     "Thêm tuple vào cuối list"
    ],
    [
     "for ten, diem in lop",
     "Duyệt và giải nén từng tuple"
    ],
    [
     "f\"{x:.2f}\"",
     "Định dạng 2 chữ số thập phân"
    ]
   ],
   "so_do": "img/so-do/3-2.svg"
  },
  {
   "id": "3.3",
   "ten": "Kiểm tra mật khẩu mạnh",
   "chu_de": "List",
   "tu_luyen": false,
   "de": "Nhập một chuỗi mật khẩu (không chứa dấu cách). Mật khẩu mạnh nếu thỏa cả bốn điều kiện: dài ít nhất 8 ký tự, có ít nhất một chữ hoa, một chữ thường và một chữ số. In MANH hoặc YEU.",
   "y_tuong": [
    "Kiểm tra độ dài trước: dưới 8 ký tự thì YEU ngay, không cần xét tiếp.",
    "Dùng 3 biến cờ co_hoa, co_thuong, co_so (ban đầu False), duyệt từng ký tự để bật cờ.",
    "Mạnh khi cả 3 cờ đều True. Gói phần kiểm tra vào hàm manh(mk) trả về True/False."
   ],
   "input": [
    "Một chuỗi không chứa dấu cách"
   ],
   "output": [
    "MANH hoặc YEU"
   ],
   "vi_du": {
    "inp": "Abcdef12",
    "out": "MANH",
    "giai": [
     "len = 8 ≥ 8  ✓",
     "'A' hoa ✓   'b' thường ✓   '1' chữ số ✓",
     "Đủ cả 4 điều kiện  →  MANH"
    ]
   },
   "flow_notes": [
    "Điều kiện độ dài được kiểm tra trước, sai là kết luận YEU ngay.",
    "Vòng lặp duyệt từng ký tự c và bật cờ tương ứng.",
    "Sau vòng lặp mới kết luận: đủ 3 cờ thì MANH, thiếu cờ nào thì YEU."
   ],
   "ma_gia": "HÀM manh(mk):\n  NẾU độ dài mk < 8 THÌ TRẢ VỀ Sai\n  co_hoa ← Sai;  co_thuong ← Sai;  co_so ← Sai\n  VỚI MỖI ký tự c TRONG mk\n      NẾU c là chữ hoa THÌ co_hoa ← Đúng\n      NGƯỢC LẠI NẾU c là chữ thường\n          THÌ co_thuong ← Đúng\n      NGƯỢC LẠI NẾU c là chữ số THÌ co_so ← Đúng\n  TRẢ VỀ co_hoa VÀ co_thuong VÀ co_so\n \nCHƯƠNG TRÌNH CHÍNH:\n  Nhập mat_khau\n  NẾU manh(mat_khau) THÌ In \"MANH\"\n  NGƯỢC LẠI In \"YEU\"",
   "ham": [
    [
     "def manh(mk): ... return",
     "Hàm tự viết, trả về True/False"
    ],
    [
     "len(mk)",
     "Độ dài chuỗi"
    ],
    [
     "c.isupper()",
     "c có phải chữ hoa không"
    ],
    [
     "c.islower()",
     "c có phải chữ thường không"
    ],
    [
     "c.isdigit()",
     "c có phải chữ số không"
    ],
    [
     "a and b and c",
     "Đúng khi cả ba đều đúng"
    ]
   ],
   "so_do": "img/so-do/3-3.svg"
  },
  {
   "id": "3.4",
   "ten": "Loại bỏ phần tử trùng lặp",
   "chu_de": "Set",
   "tu_luyen": false,
   "de": "Nhập số nguyên dương n và n số nguyên. In danh sách các giá trị khác nhau theo đúng thứ tự xuất hiện lần đầu, sau đó in số lượng giá trị khác nhau.",
   "y_tuong": [
    "set() loại trùng nhanh nhưng KHÔNG giữ thứ tự xuất hiện, nên không in thẳng set được.",
    "Duyệt từng x, chỉ thêm vào ket_qua khi x chưa có (x not in ket_qua).",
    "Số giá trị khác nhau = len(ket_qua), cũng chính là len(set(danh_sach))."
   ],
   "input": [
    "Dòng 1: số nguyên dương n",
    "Dòng 2: n số nguyên cách nhau dấu cách"
   ],
   "output": [
    "Dòng 1: các giá trị khác nhau (theo thứ tự xuất hiện đầu)",
    "Dòng 2: số lượng giá trị khác nhau"
   ],
   "vi_du": {
    "inp": "6\n1 2 2 3 1 4",
    "out": "1 2 3 4\n4",
    "giai": [
     "1 mới → [1]     2 mới → [1, 2]",
     "2 trùng → bỏ qua     3 mới → [1, 2, 3]",
     "1 trùng → bỏ qua     4 mới → [1, 2, 3, 4]"
    ]
   },
   "flow_notes": [
    "Vòng lặp ngoài duyệt lần lượt từng phần tử x của danh sách.",
    "Hình thoi bên trong hỏi x đã có trong ket_qua chưa; có rồi thì bỏ qua.",
    "In bằng \" \".join(map(str, ket_qua)) để các số cách nhau đúng một dấu cách."
   ],
   "ma_gia": "BẮT ĐẦU\n  Nhập n\n  Nhập danh_sach gồm n số nguyên\n  ket_qua ← danh sách rỗng\n  VỚI MỖI x TRONG danh_sach\n      NẾU x chưa có trong ket_qua THÌ\n          Thêm x vào cuối ket_qua\n  In các phần tử của ket_qua, cách nhau dấu cách\n  In số phần tử của ket_qua\nKẾT THÚC",
   "ham": [
    [
     "list(map(int, input().split()))",
     "Đọc cả dòng thành list số nguyên"
    ],
    [
     "x not in ket_qua",
     "Kiểm tra x chưa xuất hiện"
    ],
    [
     "ket_qua.append(x)",
     "Thêm vào cuối, giữ thứ tự"
    ],
    [
     "\" \".join(map(str, ds))",
     "Ghép list số thành chuỗi để in"
    ],
    [
     "len(ds)",
     "Số phần tử"
    ],
    [
     "set(ds)  (mở rộng)",
     "Tập các giá trị khác nhau, không thứ tự"
    ]
   ],
   "so_do": "img/so-do/3-4.svg"
  },
  {
   "id": "3.5",
   "ten": "Sổ điểm có cập nhật",
   "chu_de": "Dictionary",
   "tu_luyen": false,
   "de": "Nhập số nguyên dương n, sau đó n dòng, mỗi dòng gồm tên (không chứa dấu cách) và điểm số thực; nếu một tên xuất hiện nhiều lần thì lấy điểm nhập sau cùng. Dòng cuối là một tên cần tra cứu. In điểm của tên đó với 2 chữ số thập phân, hoặc KHONG_CO nếu không có.",
   "y_tuong": [
    "Dùng dictionary ánh xạ tên → điểm: diem[ten] = float(d).",
    "Gán lại cùng một khóa sẽ GHI ĐÈ giá trị cũ, nên tự động lấy điểm nhập sau cùng.",
    "Tra cứu bằng toán tử in (hoặc get) để không bị KeyError khi tên không tồn tại."
   ],
   "input": [
    "Dòng 1: n",
    "n dòng: tên và điểm",
    "Dòng cuối: tên cần tra"
   ],
   "output": [
    "Điểm với 2 chữ số thập phân, hoặc KHONG_CO"
   ],
   "vi_du": {
    "inp": "3\nAn 8\nBinh 6\nAn 9\nAn",
    "out": "9.00",
    "giai": [
     "{'An': 8.0}",
     "{'An': 8.0, 'Binh': 6.0}",
     "{'An': 9.0, 'Binh': 6.0}   ← An bị ghi đè",
     "Tra 'An'  →  9.00"
    ]
   },
   "flow_notes": [
    "Vòng lặp đọc n dòng; mỗi dòng ghi (hoặc ghi đè) một cặp khóa → giá trị.",
    "Đọc tên cần tra SAU khi đã đọc xong n dòng.",
    "Hình thoi can_tra in diem quyết định in điểm hay in KHONG_CO."
   ],
   "ma_gia": "BẮT ĐẦU\n  Nhập n;  diem ← từ điển rỗng\n  LẶP n lần\n      Nhập ten, d\n      diem[ten] ← d   (trùng tên thì ghi đè)\n  Nhập can_tra\n  NẾU can_tra có trong diem THÌ\n      In diem[can_tra]  (2 chữ số thập phân)\n  NGƯỢC LẠI\n      In \"KHONG_CO\"\nKẾT THÚC",
   "ham": [
    [
     "diem = {}",
     "Tạo dictionary rỗng"
    ],
    [
     "diem[ten] = float(d)",
     "Thêm mới hoặc ghi đè khóa ten"
    ],
    [
     "k in diem",
     "Kiểm tra khóa có tồn tại"
    ],
    [
     "diem.get(k, mặc_định)",
     "Tra cứu an toàn (cách khác)"
    ],
    [
     "input().strip()",
     "Bỏ dấu cách thừa ở hai đầu"
    ],
    [
     "f\"{x:.2f}\"",
     "Định dạng 2 chữ số thập phân"
    ]
   ],
   "so_do": "img/so-do/3-5.svg"
  },
  {
   "id": "3.6",
   "ten": "Kiểm tra chuỗi đối xứng",
   "chu_de": "Chuỗi, cắt và đảo",
   "tu_luyen": true,
   "de": "Nhập một chuỗi. Kiểm tra chuỗi có đối xứng hay không sau khi bỏ hết dấu cách và không phân biệt chữ hoa chữ thường. Viết hàm doi_xung(s) trả về giá trị Boolean.",
   "y_tuong": [
    "Chuẩn hóa: bỏ dấu cách bằng replace(\" \", \"\"), đưa về chữ thường bằng lower().",
    "Chuỗi đối xứng khi bằng chính nó đảo ngược: s == s[::-1].",
    "Gói vào hàm doi_xung(s) trả về True/False, chương trình chính chỉ in kết quả."
   ],
   "input": [
    "Một dòng văn bản"
   ],
   "output": [
    "DOI_XUNG hoặc KHONG_DOI_XUNG"
   ],
   "vi_du": {
    "inp": "abba",
    "out": "DOI_XUNG",
    "giai": [
     "s = \"abba\"",
     "s[::-1] = \"abba\"",
     "Bằng nhau  →  DOI_XUNG"
    ]
   },
   "flow_notes": [],
   "ma_gia": "HÀM doi_xung(s):\n  s ← s bỏ hết dấu cách, chuyển chữ thường\n  TRẢ VỀ (s = s đảo ngược)\n \nCHƯƠNG TRÌNH CHÍNH:\n  Nhập van_ban\n  NẾU doi_xung(van_ban) THÌ\n      In \"DOI_XUNG\"\n  NGƯỢC LẠI\n      In \"KHONG_DOI_XUNG\"",
   "ham": [
    [
     "s.replace(\" \", \"\")",
     "Bỏ toàn bộ dấu cách"
    ],
    [
     "s.lower()",
     "Chuyển về chữ thường"
    ],
    [
     "s[::-1]",
     "Chuỗi đảo ngược"
    ],
    [
     "def ... return",
     "Hàm trả về True/False"
    ]
   ],
   "so_do": "img/so-do/3-6.svg"
  },
  {
   "id": "3.7",
   "ten": "Đếm nguyên âm và phụ âm",
   "chu_de": "Chuỗi",
   "tu_luyen": true,
   "de": "Nhập một chuỗi bất kỳ. Đếm số nguyên âm (a, e, i, o, u, không phân biệt hoa thường), số chữ cái khác (phụ âm) và số ký tự không phải chữ cái.",
   "y_tuong": [
    "Duyệt từng ký tự c của chuỗi, dùng 3 biến đếm.",
    "c.isalpha() là chữ cái: nếu c.lower() thuộc \"aeiou\" thì là nguyên âm, còn lại là phụ âm.",
    "Không phải chữ cái (chữ số, dấu cách, dấu câu) thì tính vào nhóm khác."
   ],
   "input": [
    "Một dòng văn bản"
   ],
   "output": [
    "Ba số nguyên: số nguyên âm, số phụ âm, số ký tự khác (cách nhau dấu cách)"
   ],
   "vi_du": {
    "inp": "Hello World",
    "out": "3 7 1",
    "giai": [
     "Nguyên âm: e, o, o  →  3",
     "Phụ âm: H, l, l, W, r, l, d  →  7",
     "Khác: dấu cách  →  1"
    ]
   },
   "flow_notes": [],
   "ma_gia": "BẮT ĐẦU\n  Nhập s\n  nguyen_am ← 0;  phu_am ← 0;  khac ← 0\n  VỚI MỖI ký tự c TRONG s\n      NẾU c là chữ cái THÌ\n          NẾU c (viết thường) thuộc \"aeiou\" THÌ\n              nguyen_am ← nguyen_am + 1\n          NGƯỢC LẠI\n              phu_am ← phu_am + 1\n      NGƯỢC LẠI\n          khac ← khac + 1\n  In nguyen_am, phu_am, khac\nKẾT THÚC",
   "ham": [
    [
     "c.isalpha()",
     "c có phải chữ cái không"
    ],
    [
     "c.lower()",
     "Đưa về chữ thường để so khớp"
    ],
    [
     "c in \"aeiou\"",
     "c có thuộc tập nguyên âm"
    ],
    [
     "print(a, b, c)",
     "In 3 số, tự cách nhau dấu cách"
    ]
   ],
   "so_do": "img/so-do/3-7.svg"
  },
  {
   "id": "3.8",
   "ten": "Thống kê trong một câu",
   "chu_de": "Chuỗi, list",
   "tu_luyen": true,
   "de": "Nhập một câu. In số từ, từ dài nhất (nếu nhiều từ cùng độ dài lớn nhất thì lấy từ đầu tiên), và câu sau khi viết hoa chữ cái đầu mỗi từ, các chữ còn lại viết thường. Ba kết quả trên ba dòng.",
   "y_tuong": [
    "cau.split() tách câu thành list từ, tự bỏ các dấu cách thừa.",
    "Từ dài nhất: duyệt, chỉ cập nhật khi len(t) > len(dai_nhat) để giữ từ đầu tiên.",
    "Chuẩn hóa mỗi từ: t[0].upper() + t[1:].lower(), rồi nối lại bằng \" \".join()."
   ],
   "input": [
    "Một dòng văn bản có ít nhất một từ"
   ],
   "output": [
    "Dòng 1: số từ",
    "Dòng 2: từ dài nhất",
    "Dòng 3: câu đã viết hoa chữ đầu mỗi từ"
   ],
   "vi_du": {
    "inp": "PYTHON la thu vi",
    "out": "4\nPYTHON\nPython La Thu Vi",
    "giai": [
     "tu = ['PYTHON', 'la', 'thu', 'vi']  →  4 từ",
     "Dài nhất: 'PYTHON' (6 ký tự)",
     "'PYTHON' → 'P' + 'ython' = 'Python'"
    ]
   },
   "flow_notes": [],
   "ma_gia": "BẮT ĐẦU\n  Nhập cau;  tu ← tách cau thành các từ\n  dai_nhat ← tu[0]\n  VỚI MỖI t TRONG tu\n      NẾU độ dài t > độ dài dai_nhat THÌ\n          dai_nhat ← t\n  chuan ← danh sách rỗng\n  VỚI MỖI t TRONG tu\n      Thêm (t[0] viết hoa + phần còn lại\n            viết thường) vào chuan\n  In số phần tử của tu\n  In dai_nhat\n  In các từ của chuan nối bằng dấu cách\nKẾT THÚC",
   "ham": [
    [
     "cau.split()",
     "Tách câu thành list từ"
    ],
    [
     "len(t)",
     "Độ dài một từ / số từ"
    ],
    [
     "t[0].upper()",
     "Viết hoa chữ cái đầu"
    ],
    [
     "t[1:].lower()",
     "Phần còn lại viết thường"
    ],
    [
     "\" \".join(ds)",
     "Nối list từ thành câu"
    ]
   ],
   "so_do": "img/so-do/3-8.svg"
  },
  {
   "id": "3.9",
   "ten": "Kiểm tra tính đơn điệu",
   "chu_de": "List, so sánh liền kề",
   "tu_luyen": true,
   "de": "Nhập số nguyên n và n số nguyên. In TANG nếu dãy tăng dần nghiêm ngặt, GIAM nếu giảm dần nghiêm ngặt, và KHONG nếu không thuộc hai loại trên. Dãy một phần tử coi là TANG.",
   "y_tuong": [
    "Dùng 2 cờ: tang = True, giam = True, giả sử dãy vừa tăng vừa giảm.",
    "So sánh mỗi phần tử với phần tử liền trước: so[i] <= so[i-1] thì mất tính tăng ngặt; so[i] >= so[i-1] thì mất tính giảm ngặt.",
    "Dãy một phần tử: vòng lặp không chạy, tang vẫn True nên in TANG."
   ],
   "input": [
    "Dòng 1: n",
    "Dòng 2: n số nguyên"
   ],
   "output": [
    "TANG, GIAM hoặc KHONG"
   ],
   "vi_du": {
    "inp": "3\n5 5 5",
    "out": "KHONG",
    "giai": [
     "i = 1: 5 <= 5 → tang = False; 5 >= 5 → giam = False",
     "Cả hai cờ đều False",
     "→  KHONG"
    ]
   },
   "flow_notes": [],
   "ma_gia": "BẮT ĐẦU\n  Nhập n;  Nhập dãy so gồm n số\n  tang ← Đúng;  giam ← Đúng\n  LẶP i từ 1 đến n − 1\n      NẾU so[i] ≤ so[i−1] THÌ tang ← Sai\n      NẾU so[i] ≥ so[i−1] THÌ giam ← Sai\n  NẾU tang THÌ In \"TANG\"\n  NGƯỢC LẠI NẾU giam THÌ In \"GIAM\"\n  NGƯỢC LẠI In \"KHONG\"\nKẾT THÚC",
   "ham": [
    [
     "list(map(int, input().split()))",
     "Đọc dãy số"
    ],
    [
     "range(1, n)",
     "Chỉ số từ 1 đến n − 1"
    ],
    [
     "so[i - 1]",
     "Phần tử liền trước"
    ],
    [
     "if / elif / else",
     "Chọn 1 trong 3 kết luận"
    ]
   ],
   "so_do": "img/so-do/3-9.svg"
  },
  {
   "id": "3.10",
   "ten": "Trộn hai dãy đã sắp xếp",
   "chu_de": "List, hai con trỏ",
   "tu_luyen": true,
   "de": "Cho hai dãy số nguyên đã sắp xếp tăng dần. Trộn chúng thành một dãy tăng dần duy nhất mà KHÔNG dùng hàm sort. Dòng 1 và dòng 2 lần lượt là hai dãy; nếu một dãy rỗng thì dòng tương ứng để trống.",
   "y_tuong": [
    "Kỹ thuật hai con trỏ: i chạy trên dãy a, j chạy trên dãy b, cùng bắt đầu từ 0.",
    "Mỗi bước so sánh a[i] với b[j], đưa số nhỏ hơn vào ket_qua và tăng con trỏ tương ứng.",
    "Khi một dãy đã hết, chép nốt phần còn lại của dãy kia. Dòng trống thì split() cho list rỗng."
   ],
   "input": [
    "Hai dòng, mỗi dòng là một dãy số nguyên tăng dần (có thể rỗng)"
   ],
   "output": [
    "Dãy sau khi trộn, các số cách nhau dấu cách"
   ],
   "vi_du": {
    "inp": "1 3 5\n2 4 6",
    "out": "1 2 3 4 5 6",
    "giai": [
     "1 < 2 → lấy 1;  3 > 2 → lấy 2",
     "3 < 4 → lấy 3;  5 > 4 → lấy 4",
     "5 < 6 → lấy 5;  a hết → chép 6"
    ]
   },
   "flow_notes": [],
   "ma_gia": "BẮT ĐẦU\n  Nhập dãy a;  Nhập dãy b\n  i ← 0;  j ← 0;  ket_qua ← danh sách rỗng\n  TRONG KHI i < len(a) VÀ j < len(b) LÀM\n      NẾU a[i] ≤ b[j] THÌ\n          Thêm a[i] vào ket_qua;  i ← i + 1\n      NGƯỢC LẠI\n          Thêm b[j] vào ket_qua;  j ← j + 1\n  TRONG KHI i < len(a) LÀM\n      Thêm a[i];  i ← i + 1\n  TRONG KHI j < len(b) LÀM\n      Thêm b[j];  j ← j + 1\n  In ket_qua\nKẾT THÚC",
   "ham": [
    [
     "input().split()",
     "Tách dòng (dòng trống → [ ])"
    ],
    [
     "[int(x) for x in a]",
     "Đổi list chuỗi sang list số"
    ],
    [
     "len(a)",
     "Độ dài để kiểm tra con trỏ"
    ],
    [
     "ket_qua.append(x)",
     "Thêm vào cuối kết quả"
    ],
    [
     "\" \".join(map(str, ds))",
     "In các số cách dấu cách"
    ]
   ],
   "so_do": "img/so-do/3-10.svg"
  },
  {
   "id": "3.11",
   "ten": "Tính trung bình sau khi loại đỉnh",
   "chu_de": "List, hàm có sẵn",
   "tu_luyen": true,
   "de": "Nhập số nguyên n (n ≥ 3) và n số nguyên. Loại bỏ đúng một giá trị lớn nhất và một giá trị nhỏ nhất (mỗi loại một lần), rồi in trung bình cộng của các số còn lại với 2 chữ số thập phân.",
   "y_tuong": [
    "Chỉ loại đúng MỘT giá trị lớn nhất và MỘT giá trị nhỏ nhất, kể cả khi có nhiều số trùng.",
    "Tổng còn lại = sum(so) − max(so) − min(so).",
    "Số phần tử còn lại là n − 2, nên trung bình = tổng / (n − 2)."
   ],
   "input": [
    "Dòng 1: n (n ≥ 3)",
    "Dòng 2: n số nguyên"
   ],
   "output": [
    "Trung bình cộng sau khi loại đỉnh, 2 chữ số thập phân"
   ],
   "vi_du": {
    "inp": "5\n10 2 8 4 6",
    "out": "6.00",
    "giai": [
     "sum = 30;  max = 10;  min = 2",
     "30 − 10 − 2 = 18",
     "18 / (5 − 2) = 6.00"
    ]
   },
   "flow_notes": [],
   "ma_gia": "BẮT ĐẦU\n  Nhập n;  Nhập dãy so gồm n số\n  tong ← tổng(so) − lớn_nhất(so) − nhỏ_nhất(so)\n  tb ← tong / (n − 2)\n  In tb  (2 chữ số thập phân)\nKẾT THÚC",
   "ham": [
    [
     "sum(so)",
     "Tổng các phần tử"
    ],
    [
     "max(so), min(so)",
     "Giá trị lớn nhất, nhỏ nhất"
    ],
    [
     "f\"{x:.2f}\"",
     "Định dạng 2 chữ số thập phân"
    ]
   ],
   "so_do": "img/so-do/3-11.svg"
  },
  {
   "id": "3.12",
   "ten": "Xử lý danh sách số",
   "chu_de": "List",
   "tu_luyen": true,
   "de": "Nhập số nguyên dương n và n số nguyên trên dòng tiếp theo. Tạo danh sách, sau đó in: tổng của danh sách, giá trị lớn nhất, số lượng phần tử chẵn và danh sách sau khi sắp xếp tăng dần. Được phép dùng các hàm có sẵn của Python.",
   "y_tuong": [
    "Đọc dãy vào list bằng list(map(int, input().split())).",
    "Tổng và lớn nhất dùng hàm có sẵn sum(), max(); đếm chẵn bằng vòng lặp với x % 2 == 0.",
    "Sắp xếp tại chỗ bằng danh_sach.sort() (KHÔNG gán lại danh_sach = danh_sach.sort())."
   ],
   "input": [
    "Dòng 1: số nguyên dương n",
    "Dòng 2: n số nguyên"
   ],
   "output": [
    "Bốn dòng: tổng, giá trị lớn nhất, số phần tử chẵn, danh sách đã sắp xếp"
   ],
   "vi_du": {
    "inp": "5\n5 3 8 1 9",
    "out": "26\n9\n1\n1 3 5 8 9",
    "giai": [
     "sum = 26;  max = 9",
     "Số chẵn: chỉ có 8  →  1",
     "Sắp xếp: 1 3 5 8 9"
    ]
   },
   "flow_notes": [],
   "ma_gia": "BẮT ĐẦU\n  Nhập n;  Nhập danh_sach gồm n số\n  dem_chan ← 0\n  VỚI MỖI x TRONG danh_sach\n      NẾU x chia hết cho 2 THÌ\n          dem_chan ← dem_chan + 1\n  Sắp xếp danh_sach tăng dần\n  In tổng danh_sach\n  In phần tử lớn nhất\n  In dem_chan\n  In danh_sach, cách nhau dấu cách\nKẾT THÚC",
   "ham": [
    [
     "sum(ds), max(ds)",
     "Tổng, phần tử lớn nhất"
    ],
    [
     "x % 2 == 0",
     "Kiểm tra số chẵn (cả số âm)"
    ],
    [
     "ds.sort()",
     "Sắp xếp tại chỗ, trả về None"
    ],
    [
     "\" \".join(map(str, ds))",
     "In list số cách dấu cách"
    ]
   ],
   "so_do": "img/so-do/3-12.svg"
  },
  {
   "id": "3.13",
   "ten": "Tìm kiếm vị trí xuất hiện",
   "chu_de": "List, chỉ số",
   "tu_luyen": true,
   "de": "Nhập số nguyên dương n, n số nguyên và một giá trị cần tìm k. In tất cả các vị trí (đánh số từ 0) mà k xuất hiện, cách nhau dấu cách. Nếu k không có mặt, in KHONG_TIM_THAY. Không dùng phương thức index.",
   "y_tuong": [
    "Duyệt theo chỉ số i từ 0 đến n − 1 bằng range(n).",
    "Mỗi khi danh_sach[i] == k, lưu i vào list vi_tri (dạng chuỗi để in bằng join).",
    "Không dùng index() vì nó chỉ trả về vị trí ĐẦU TIÊN và báo lỗi khi không tìm thấy."
   ],
   "input": [
    "Dòng 1: n",
    "Dòng 2: n số nguyên",
    "Dòng 3: giá trị k"
   ],
   "output": [
    "Các vị trí của k, hoặc KHONG_TIM_THAY"
   ],
   "vi_du": {
    "inp": "5\n1 2 3 2 1\n2",
    "out": "1 3",
    "giai": [
     "i = 1: danh_sach[1] = 2  ✓",
     "i = 3: danh_sach[3] = 2  ✓",
     "vi_tri = ['1', '3']  →  1 3"
    ]
   },
   "flow_notes": [],
   "ma_gia": "BẮT ĐẦU\n  Nhập n;  Nhập danh_sach;  Nhập k\n  vi_tri ← danh sách rỗng\n  LẶP i từ 0 đến n − 1\n      NẾU danh_sach[i] = k THÌ\n          Thêm i vào vi_tri\n  NẾU vi_tri rỗng THÌ\n      In \"KHONG_TIM_THAY\"\n  NGƯỢC LẠI\n      In các phần tử vi_tri cách nhau dấu cách\nKẾT THÚC",
   "ham": [
    [
     "range(n)",
     "Sinh chỉ số 0 … n − 1"
    ],
    [
     "danh_sach[i] == k",
     "So sánh phần tử thứ i"
    ],
    [
     "vi_tri.append(str(i))",
     "Lưu vị trí dạng chuỗi"
    ],
    [
     "len(vi_tri) == 0",
     "Kiểm tra không tìm thấy"
    ],
    [
     "\" \".join(vi_tri)",
     "In các vị trí"
    ]
   ],
   "so_do": "img/so-do/3-13.svg"
  }
 ]
});
