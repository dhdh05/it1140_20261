// CHỈ DÀNH CHO ADMIN (thư mục /admin/ được khoá bằng Cloudflare Access): code mẫu + test case bước 6.
window.GIAI_BAI_CODE = Object.assign(window.GIAI_BAI_CODE || {}, {
 "4.1": {
  "code": "try:\n    f = open(\"dulieu.txt\", \"r\", encoding=\"utf-8\")\nexcept FileNotFoundError:\n    print(\"KHONG_TIM_THAY_TEP\")\nelse:\n    so_dong = 0\n    so_tu = 0\n    so_ky_tu = 0\n    for dong in f:\n        dong = dong.rstrip(\"\\n\")\n        so_dong += 1\n        so_tu += len(dong.split())\n        so_ky_tu += len(dong)\n    f.close()\n    print(so_dong)\n    print(so_tu)\n    print(so_ky_tu)\n",
  "file": "Bai4.1.py",
  "tests": [
   {
    "files": {
     "dulieu.txt": "Tin hoc dai cuong\nLap trinh Python\n"
    },
    "stdin": "",
    "out": "2\n7\n33\n"
   },
   {
    "files": {
     "dulieu.txt": "Mot dong duy nhat\n"
    },
    "stdin": "",
    "out": "1\n4\n17\n"
   },
   {
    "files": {
     "dulieu.txt": "a b c\n\nd\n"
    },
    "stdin": "",
    "out": "3\n4\n6\n"
   },
   {
    "files": {
     "dulieu.txt": ""
    },
    "stdin": "",
    "out": "0\n0\n0\n"
   },
   {
    "files": {},
    "stdin": "",
    "out": "KHONG_TIM_THAY_TEP\n"
   }
  ],
  "luu_y": "Không có rstrip(\"\\n\") thì mỗi dòng bị tính thừa 1 ký tự xuống dòng, test 1 sẽ ra 35 thay vì 33."
 },
 "4.2": {
  "code": "n = int(input())\nwith open(\"ketqua.txt\", \"w\", encoding=\"utf-8\") as f:\n    for i in range(1, n + 1):\n        noi_dung = input()\n        f.write(f\"{i}. {noi_dung}\\n\")\nprint(\"DA_GHI\", n)\n",
  "file": "Bai4.2.py",
  "tests": [
   {
    "files": {},
    "stdin": "2\nHoc Python\nHoc thuat toan\n",
    "out": "DA_GHI 2\n",
    "show": "ketqua.txt",
    "fout": "1. Hoc Python\n2. Hoc thuat toan\n"
   },
   {
    "files": {},
    "stdin": "1\nMot dong\n",
    "out": "DA_GHI 1\n",
    "show": "ketqua.txt",
    "fout": "1. Mot dong\n"
   },
   {
    "files": {},
    "stdin": "3\na\nb\nc\n",
    "out": "DA_GHI 3\n",
    "show": "ketqua.txt",
    "fout": "1. a\n2. b\n3. c\n"
   }
  ],
  "luu_y": "Chế độ \"w\" xóa sạch nội dung cũ mỗi lần chạy, nên chạy lại 2 lần vẫn chỉ có n dòng (không bị nhân đôi)."
 },
 "4.3": {
  "code": "danh_sach = []\nwith open(\"so.txt\", \"r\", encoding=\"utf-8\") as f:\n    for dong in f:\n        dong = dong.strip()\n        if dong != \"\":\n            danh_sach.append(int(dong))\n\nif len(danh_sach) == 0:\n    print(\"TEP_RONG\")\nelse:\n    print(sum(danh_sach))\n    print(max(danh_sach))\n    print(min(danh_sach))\n    print(f\"{sum(danh_sach) / len(danh_sach):.2f}\")\n",
  "file": "Bai4.3.py",
  "tests": [
   {
    "files": {
     "so.txt": "1\n2\n3\n4\n5\n"
    },
    "stdin": "",
    "out": "15\n5\n1\n3.00\n"
   },
   {
    "files": {
     "so.txt": "10\n\n-4\n\n7\n"
    },
    "stdin": "",
    "out": "13\n10\n-4\n4.33\n"
   },
   {
    "files": {
     "so.txt": "42\n"
    },
    "stdin": "",
    "out": "42\n42\n42\n42.00\n"
   },
   {
    "files": {
     "so.txt": "\n"
    },
    "stdin": "",
    "out": "TEP_RONG\n"
   },
   {
    "files": {
     "so.txt": "-1\n-2\n-3\n"
    },
    "stdin": "",
    "out": "-6\n-1\n-3\n-2.00\n"
   }
  ],
  "luu_y": "Quên bỏ dòng trống thì int(\"\") báo ValueError; quên kiểm tra danh sách rỗng thì max() và phép chia báo lỗi."
 },
 "4.4": {
  "code": "tu_khoa = input().strip().lower()\ndem = 0\nwith open(\"vanban.txt\", \"r\", encoding=\"utf-8\") as f:\n    so_dong = 0\n    for dong in f:\n        so_dong += 1\n        dong = dong.rstrip(\"\\n\")\n        if tu_khoa in dong.lower():\n            print(f\"{so_dong}: {dong}\")\n            dem += 1\nprint(\"TIM_THAY\", dem)\n",
  "file": "Bai4.4.py",
  "tests": [
   {
    "files": {
     "vanban.txt": "Hoc Python co ban\nThuat toan\nPYTHON nang cao\n"
    },
    "stdin": "python\n",
    "out": "1: Hoc Python co ban\n3: PYTHON nang cao\nTIM_THAY 2\n"
   },
   {
    "files": {
     "vanban.txt": "Hoc Python\nThuat toan\n"
    },
    "stdin": "java\n",
    "out": "TIM_THAY 0\n"
   },
   {
    "files": {
     "vanban.txt": "abc\nxyz\nAAA\n"
    },
    "stdin": "a\n",
    "out": "1: abc\n3: AAA\nTIM_THAY 2\n"
   },
   {
    "files": {
     "vanban.txt": "Tin hoc dai cuong\ntin hoc\n"
    },
    "stdin": "tin hoc\n",
    "out": "1: Tin hoc dai cuong\n2: tin hoc\nTIM_THAY 2\n"
   }
  ],
  "luu_y": "So khớp trên dong.lower() nhưng in dong gốc; nếu in dong.lower() thì test 1 sai ở dòng \"PYTHON nang cao\"."
 },
 "4.5": {
  "code": "tu = []\nso_lan = []\nwith open(\"vanban.txt\", \"r\", encoding=\"utf-8\") as f:\n    noi_dung = f.read()\n\nfor t in noi_dung.lower().split():\n    if t in tu:\n        vi_tri = tu.index(t)\n        so_lan[vi_tri] += 1\n    else:\n        tu.append(t)\n        so_lan.append(1)\n\nfor i in range(len(tu)):\n    print(tu[i], so_lan[i])\n",
  "file": "Bai4.5.py",
  "tests": [
   {
    "files": {
     "vanban.txt": "hoc hoc nua hoc mai\n"
    },
    "stdin": "",
    "out": "hoc 3\nnua 1\nmai 1\n"
   },
   {
    "files": {
     "vanban.txt": "Python python PYTHON\n"
    },
    "stdin": "",
    "out": "python 3\n"
   },
   {
    "files": {
     "vanban.txt": "a b c\nb c\nc\n"
    },
    "stdin": "",
    "out": "a 1\nb 2\nc 3\n"
   },
   {
    "files": {
     "vanban.txt": "Hoc\n\nHOC      hoc\n"
    },
    "stdin": "",
    "out": "hoc 3\n"
   }
  ],
  "luu_y": "Đề yêu cầu không dùng dict. Dùng split() không tham số để gộp được nhiều dấu cách và dòng trống (test 4)."
 },
 "4.6": {
  "code": "dem = 0\nwith open(\"goc.txt\", \"r\", encoding=\"utf-8\") as f_in:\n    with open(\"chuanhoa.txt\", \"w\", encoding=\"utf-8\") as f_out:\n        for dong in f_in:\n            tu = dong.split()\n            if len(tu) > 0:\n                f_out.write(\" \".join(tu) + \"\\n\")\n                dem += 1\nprint(dem)\n",
  "file": "Bai4.6.py",
  "tests": [
   {
    "files": {
     "goc.txt": "  Tin   hoc\n\n   dai cuong\n"
    },
    "stdin": "",
    "out": "2\n",
    "show": "chuanhoa.txt",
    "fout": "Tin hoc\ndai cuong\n"
   },
   {
    "files": {
     "goc.txt": "a b    c\n"
    },
    "stdin": "",
    "out": "1\n",
    "show": "chuanhoa.txt",
    "fout": "a b c\n"
   },
   {
    "files": {
     "goc.txt": "\n   \n"
    },
    "stdin": "",
    "out": "0\n",
    "show": "chuanhoa.txt",
    "fout": ""
   }
  ],
  "luu_y": "Dùng strip() thôi thì không gộp được dấu cách ở giữa (\"Tin   hoc\"); cần split rồi join."
 },
 "4.7": {
  "code": "try:\n    with open(\"a.txt\", \"r\", encoding=\"utf-8\") as f:\n        dong_a = f.readlines()\n    with open(\"b.txt\", \"r\", encoding=\"utf-8\") as f:\n        dong_b = f.readlines()\nexcept FileNotFoundError:\n    print(\"THIEU_TEP\")\nelse:\n    tat_ca = dong_a + dong_b\n    with open(\"gop.txt\", \"w\", encoding=\"utf-8\") as f:\n        for dong in tat_ca:\n            if not dong.endswith(\"\\n\"):\n                dong += \"\\n\"\n            f.write(dong)\n    print(len(tat_ca))\n",
  "file": "Bai4.7.py",
  "tests": [
   {
    "files": {
     "a.txt": "1\n2\n",
     "b.txt": "3\n"
    },
    "stdin": "",
    "out": "3\n",
    "show": "gop.txt",
    "fout": "1\n2\n3\n"
   },
   {
    "files": {
     "a.txt": "x",
     "b.txt": "y"
    },
    "stdin": "",
    "out": "2\n",
    "show": "gop.txt",
    "fout": "x\ny\n"
   },
   {
    "files": {
     "a.txt": "chi co a\n"
    },
    "stdin": "",
    "out": "THIEU_TEP\n",
    "show": "gop.txt",
    "fout": null
   }
  ],
  "luu_y": "Mở gop.txt trước khi đọc xong hai tệp sẽ tạo ra tệp rỗng ngay cả khi thiếu tệp (sai test 3)."
 },
 "4.8": {
  "code": "with open(\"diem.csv\", \"r\", encoding=\"utf-8\") as f:\n    dong = f.readlines()\n\ntong_lop = 0\nso_sv = 0\nfor i in range(1, len(dong)):\n    noi_dung = dong[i].strip()\n    if noi_dung == \"\":\n        continue\n    truong = noi_dung.split(\",\")\n    ho_ten = truong[0]\n    diem_tb = (float(truong[1]) + float(truong[2]) + float(truong[3])) / 3\n    print(f\"{ho_ten} {diem_tb:.2f}\")\n    tong_lop += diem_tb\n    so_sv += 1\n\nprint(f\"LOP {tong_lop / so_sv:.2f}\")\n",
  "file": "Bai4.8.py",
  "tests": [
   {
    "files": {
     "diem.csv": "ho_ten,toan,ly,hoa\nAn,8,7,9\nBinh,5,6,4\n"
    },
    "stdin": "",
    "out": "An 8.00\nBinh 5.00\nLOP 6.50\n"
   },
   {
    "files": {
     "diem.csv": "ho_ten,toan,ly,hoa\nCuong,10,10,10\n"
    },
    "stdin": "",
    "out": "Cuong 10.00\nLOP 10.00\n"
   },
   {
    "files": {
     "diem.csv": "ho_ten,toan,ly,hoa\nA,4.5,5.5,6\nB,0,0,0\nC,9.25,8,7.75\n"
    },
    "stdin": "",
    "out": "A 5.33\nB 0.00\nC 8.33\nLOP 4.56\n"
   }
  ],
  "luu_y": "Xử lý cả dòng tiêu đề sẽ gây lỗi float(\"toan\"). Điểm là số thực (4.5, 9.25) nên dùng float, không dùng int."
 },
 "4.9": {
  "code": "ket_qua = []\nwith open(\"diem.csv\", \"r\", encoding=\"utf-8\") as f:\n    dong = f.readlines()\n\nchua_dat = 0\nfor i in range(1, len(dong)):\n    noi_dung = dong[i].strip()\n    if noi_dung == \"\":\n        continue\n    truong = noi_dung.split(\",\")\n    diem_tb = (float(truong[1]) + float(truong[2]) + float(truong[3])) / 3\n    if diem_tb >= 5:\n        ket_qua.append((diem_tb, truong[0]))\n    else:\n        chua_dat += 1\n\nket_qua.sort(reverse=True)\nwith open(\"baocao.txt\", \"w\", encoding=\"utf-8\") as f:\n    for diem_tb, ho_ten in ket_qua:\n        f.write(f\"{ho_ten} {diem_tb:.2f}\\n\")\n\nprint(len(ket_qua), chua_dat)\n",
  "file": "Bai4.9.py",
  "tests": [
   {
    "files": {
     "diem.csv": "ho_ten,toan,ly,hoa\nAn,8,7,9\nBinh,4,4,4\nCuong,6,6,6\n"
    },
    "stdin": "",
    "out": "2 1\n",
    "show": "baocao.txt",
    "fout": "An 8.00\nCuong 6.00\n"
   },
   {
    "files": {
     "diem.csv": "ho_ten,toan,ly,hoa\nA,1,2,3\n"
    },
    "stdin": "",
    "out": "0 1\n",
    "show": "baocao.txt",
    "fout": ""
   },
   {
    "files": {
     "diem.csv": "ho_ten,toan,ly,hoa\nX,5,5,5\nY,10,10,10\n"
    },
    "stdin": "",
    "out": "2 0\n",
    "show": "baocao.txt",
    "fout": "Y 10.00\nX 5.00\n"
   }
  ],
  "luu_y": "Nếu lưu (ho_ten, diem_tb) thì sort sẽ sắp theo tên, sai thứ tự (test 3 phải là Y trước X)."
 },
 "4.10": {
  "code": "ban_ghi = []\nwith open(\"nhietdo.txt\", \"r\", encoding=\"utf-8\") as f:\n    for dong in f:\n        dong = dong.strip()\n        if dong == \"\":\n            continue\n        ngay, nhiet_do = dong.split()\n        ban_ghi.append((ngay, float(nhiet_do)))\n\nnong_nhat = ban_ghi[0]\nmat_nhat = ban_ghi[0]\ntong = 0\nfor ngay, nhiet_do in ban_ghi:\n    if nhiet_do > nong_nhat[1]:\n        nong_nhat = (ngay, nhiet_do)\n    if nhiet_do < mat_nhat[1]:\n        mat_nhat = (ngay, nhiet_do)\n    tong += nhiet_do\n\nprint(\"NONG_NHAT\", nong_nhat[0], nong_nhat[1])\nprint(\"MAT_NHAT\", mat_nhat[0], mat_nhat[1])\nprint(f\"TRUNG_BINH {tong / len(ban_ghi):.2f}\")\n",
  "file": "Bai4.10.py",
  "tests": [
   {
    "files": {
     "nhietdo.txt": "01/09 31.5\n02/09 28.0\n03/09 33.2\n"
    },
    "stdin": "",
    "out": "NONG_NHAT 03/09 33.2\nMAT_NHAT 02/09 28.0\nTRUNG_BINH 30.90\n"
   },
   {
    "files": {
     "nhietdo.txt": "10/12 18.0\n"
    },
    "stdin": "",
    "out": "NONG_NHAT 10/12 18.0\nMAT_NHAT 10/12 18.0\nTRUNG_BINH 18.00\n"
   },
   {
    "files": {
     "nhietdo.txt": "01/01 20.0\n02/01 20.0\n03/01 25.0\n"
    },
    "stdin": "",
    "out": "NONG_NHAT 03/01 25.0\nMAT_NHAT 01/01 20.0\nTRUNG_BINH 21.67\n"
   }
  ],
  "luu_y": "Khởi tạo nong_nhat = 0 sẽ sai khi mọi nhiệt độ âm; luôn khởi tạo bằng bản ghi đầu tiên."
 }
});
