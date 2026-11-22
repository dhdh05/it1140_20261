// CHỈ DÀNH CHO ADMIN (thư mục /admin/ được khoá bằng Cloudflare Access): code mẫu + test case bước 6.
window.GIAI_BAI_CODE = Object.assign(window.GIAI_BAI_CODE || {}, {
 "3.1": {
  "code": "n = int(input())\nif n == 0:\n    print(\"0\")\nelse:\n    ket_qua = \"\"\n    while n > 0:\n        ket_qua = str(n % 2) + ket_qua\n        n //= 2\n    print(ket_qua)\n",
  "file": "Bai3.1.py",
  "tests": [
   {
    "stdin": "0\n",
    "out": "0\n",
    "files": {}
   },
   {
    "stdin": "1\n",
    "out": "1\n",
    "files": {}
   },
   {
    "stdin": "5\n",
    "out": "101\n",
    "files": {}
   },
   {
    "stdin": "10\n",
    "out": "1010\n",
    "files": {}
   },
   {
    "stdin": "255\n",
    "out": "11111111\n",
    "files": {}
   }
  ],
  "luu_y": "Viết str(n % 2) + ket_qua (ghép vào đầu). Nếu viết ket_qua + str(n % 2) thì chuỗi bị ngược."
 },
 "3.2": {
  "code": "n = int(input())\nlop = []\nfor i in range(n):\n    ten, diem = input().split()\n    lop.append((ten, float(diem)))\n\ntong = 0\ncao_nhat = lop[0]\ndat = 0\nfor ten, diem in lop:\n    tong += diem\n    if diem > cao_nhat[1]:\n        cao_nhat = (ten, diem)\n    if diem >= 5:\n        dat += 1\nprint(f\"{tong / n:.2f}\")\nprint(cao_nhat[0])\nprint(dat)\n",
  "file": "Bai3.2.py",
  "tests": [
   {
    "stdin": "3\nAn 8.5\nBinh 6\nCuong 4.5\n",
    "out": "6.33\nAn\n2\n",
    "files": {}
   },
   {
    "stdin": "1\nDung 10\n",
    "out": "10.00\nDung\n1\n",
    "files": {}
   },
   {
    "stdin": "4\nAn 5\nBinh 5\nCuong 5\nDung 5\n",
    "out": "5.00\nAn\n4\n",
    "files": {}
   },
   {
    "stdin": "5\nA 9.25\nB 3\nC 7.5\nD 4.75\nE 9.25\n",
    "out": "6.75\nA\n3\n",
    "files": {}
   },
   {
    "stdin": "2\nMai 0\nNam 2.5\n",
    "out": "1.25\nNam\n0\n",
    "files": {}
   }
  ],
  "luu_y": "Dùng > chứ không dùng >= khi tìm cao nhất (test 3, 4: nhiều người cùng điểm cao nhất)."
 },
 "3.3": {
  "code": "def manh(mk):\n    if len(mk) < 8:\n        return False\n    co_hoa = False\n    co_thuong = False\n    co_so = False\n    for c in mk:\n        if c.isupper():\n            co_hoa = True\n        elif c.islower():\n            co_thuong = True\n        elif c.isdigit():\n            co_so = True\n    return co_hoa and co_thuong and co_so\n\n\nmat_khau = input()\nif manh(mat_khau):\n    print(\"MANH\")\nelse:\n    print(\"YEU\")\n",
  "file": "Bai3.3.py",
  "tests": [
   {
    "stdin": "Abcdef12\n",
    "out": "MANH\n",
    "files": {}
   },
   {
    "stdin": "abc123\n",
    "out": "YEU\n",
    "files": {}
   },
   {
    "stdin": "ABCDEFGH\n",
    "out": "YEU\n",
    "files": {}
   },
   {
    "stdin": "Python2025\n",
    "out": "MANH\n",
    "files": {}
   },
   {
    "stdin": "aB3xY9zzz\n",
    "out": "MANH\n",
    "files": {}
   }
  ],
  "luu_y": "ABCDEFGH đủ 8 ký tự nhưng thiếu chữ thường và chữ số nên vẫn YEU."
 },
 "3.4": {
  "code": "n = int(input())\ndanh_sach = list(map(int, input().split()))\nket_qua = []\nfor x in danh_sach:\n    if x not in ket_qua:\n        ket_qua.append(x)\nprint(\" \".join(map(str, ket_qua)))\nprint(len(ket_qua))\n",
  "file": "Bai3.4.py",
  "tests": [
   {
    "stdin": "6\n1 2 2 3 1 4\n",
    "out": "1 2 3 4\n4\n",
    "files": {}
   },
   {
    "stdin": "5\n7 7 7 7 7\n",
    "out": "7\n1\n",
    "files": {}
   },
   {
    "stdin": "4\n1 2 3 4\n",
    "out": "1 2 3 4\n4\n",
    "files": {}
   },
   {
    "stdin": "1\n0\n",
    "out": "0\n1\n",
    "files": {}
   },
   {
    "stdin": "7\n-1 3 -1 0 3 5 0\n",
    "out": "-1 3 0 5\n4\n",
    "files": {}
   }
  ],
  "luu_y": "print(set(ds)) có thể đổi thứ tự và in kèm dấu { }, sai định dạng. Muốn dùng set: thêm set da_gap để kiểm tra nhanh, list để giữ thứ tự."
 },
 "3.5": {
  "code": "n = int(input())\ndiem = {}\nfor i in range(n):\n    ten, d = input().split()\n    diem[ten] = float(d)\ncan_tra = input().strip()\nif can_tra in diem:\n    print(f\"{diem[can_tra]:.2f}\")\nelse:\n    print(\"KHONG_CO\")\n",
  "file": "Bai3.5.py",
  "tests": [
   {
    "stdin": "3\nAn 8\nBinh 6\nAn 9\nAn\n",
    "out": "9.00\n",
    "files": {}
   },
   {
    "stdin": "2\nAn 7\nBinh 5\nCuong\n",
    "out": "KHONG_CO\n",
    "files": {}
   },
   {
    "stdin": "1\nMai 10\nMai\n",
    "out": "10.00\n",
    "files": {}
   },
   {
    "stdin": "3\nA 5\nB 6\nC 7\nB\n",
    "out": "6.00\n",
    "files": {}
   },
   {
    "stdin": "2\nX 8.5\nX 9.5\nX\n",
    "out": "9.50\n",
    "files": {}
   }
  ],
  "luu_y": "Viết thẳng diem[can_tra] khi tên không có sẽ gây KeyError. Luôn kiểm tra bằng in hoặc dùng get."
 },
 "3.6": {
  "code": "def doi_xung(s):\n    s = s.replace(\" \", \"\").lower()\n    return s == s[::-1]\n\n\nvan_ban = input()\nif doi_xung(van_ban):\n    print(\"DOI_XUNG\")\nelse:\n    print(\"KHONG_DOI_XUNG\")\n",
  "file": "Bai3.6.py",
  "tests": [
   {
    "stdin": "aba\n",
    "out": "DOI_XUNG\n",
    "files": {}
   },
   {
    "stdin": "Python\n",
    "out": "KHONG_DOI_XUNG\n",
    "files": {}
   },
   {
    "stdin": "Nam co Nam con\n",
    "out": "KHONG_DOI_XUNG\n",
    "files": {}
   },
   {
    "stdin": "abba\n",
    "out": "DOI_XUNG\n",
    "files": {}
   },
   {
    "stdin": "Toi di hoc\n",
    "out": "KHONG_DOI_XUNG\n",
    "files": {}
   }
  ],
  "luu_y": ""
 },
 "3.7": {
  "code": "s = input()\nnguyen_am = 0\nphu_am = 0\nkhac = 0\nfor ky_tu in s:\n    if ky_tu.isalpha():\n        if ky_tu.lower() in \"aeiou\":\n            nguyen_am += 1\n        else:\n            phu_am += 1\n    else:\n        khac += 1\nprint(nguyen_am, phu_am, khac)\n",
  "file": "Bai3.7.py",
  "tests": [
   {
    "stdin": "Hello World\n",
    "out": "3 7 1\n",
    "files": {}
   },
   {
    "stdin": "PYTHON\n",
    "out": "1 5 0\n",
    "files": {}
   },
   {
    "stdin": "12345\n",
    "out": "0 0 5\n",
    "files": {}
   },
   {
    "stdin": "Tin hoc dai cuong 2025\n",
    "out": "6 8 8\n",
    "files": {}
   },
   {
    "stdin": "aeiou AEIOU\n",
    "out": "10 0 1\n",
    "files": {}
   }
  ],
  "luu_y": ""
 },
 "3.8": {
  "code": "cau = input()\ntu = cau.split()\ndai_nhat = tu[0]\nfor t in tu:\n    if len(t) > len(dai_nhat):\n        dai_nhat = t\nchuan = []\nfor t in tu:\n    chuan.append(t[0].upper() + t[1:].lower())\nprint(len(tu))\nprint(dai_nhat)\nprint(\" \".join(chuan))\n",
  "file": "Bai3.8.py",
  "tests": [
   {
    "stdin": "tin hoc dai cuong\n",
    "out": "4\ncuong\nTin Hoc Dai Cuong\n",
    "files": {}
   },
   {
    "stdin": "PYTHON la thu vi\n",
    "out": "4\nPYTHON\nPython La Thu Vi\n",
    "files": {}
   },
   {
    "stdin": "   mot      hai ba\n",
    "out": "3\nmot\nMot Hai Ba\n",
    "files": {}
   },
   {
    "stdin": "hello\n",
    "out": "1\nhello\nHello\n",
    "files": {}
   },
   {
    "stdin": "lap trinh huong doi tuong\n",
    "out": "5\ntrinh\nLap Trinh Huong Doi Tuong\n",
    "files": {}
   }
  ],
  "luu_y": ""
 },
 "3.9": {
  "code": "n = int(input())\nso = list(map(int, input().split()))\ntang = True\ngiam = True\nfor i in range(1, n):\n    if so[i] <= so[i - 1]:\n        tang = False\n    if so[i] >= so[i - 1]:\n        giam = False\nif tang:\n    print(\"TANG\")\nelif giam:\n    print(\"GIAM\")\nelse:\n    print(\"KHONG\")\n",
  "file": "Bai3.9.py",
  "tests": [
   {
    "stdin": "5\n1 2 3 4 5\n",
    "out": "TANG\n",
    "files": {}
   },
   {
    "stdin": "4\n9 7 3 1\n",
    "out": "GIAM\n",
    "files": {}
   },
   {
    "stdin": "5\n1 3 2 4 5\n",
    "out": "KHONG\n",
    "files": {}
   },
   {
    "stdin": "1\n7\n",
    "out": "TANG\n",
    "files": {}
   },
   {
    "stdin": "3\n5 5 5\n",
    "out": "KHONG\n",
    "files": {}
   }
  ],
  "luu_y": ""
 },
 "3.10": {
  "code": "a = input().split()\nb = input().split()\na = [int(x) for x in a]\nb = [int(x) for x in b]\ni = 0\nj = 0\nket_qua = []\nwhile i < len(a) and j < len(b):\n    if a[i] <= b[j]:\n        ket_qua.append(a[i])\n        i += 1\n    else:\n        ket_qua.append(b[j])\n        j += 1\nwhile i < len(a):\n    ket_qua.append(a[i])\n    i += 1\nwhile j < len(b):\n    ket_qua.append(b[j])\n    j += 1\nprint(\" \".join(map(str, ket_qua)))\n",
  "file": "Bai3.10.py",
  "tests": [
   {
    "stdin": "1 3 5\n2 4 6\n",
    "out": "1 2 3 4 5 6\n",
    "files": {}
   },
   {
    "stdin": "1 2 3\n4 5 6\n",
    "out": "1 2 3 4 5 6\n",
    "files": {}
   },
   {
    "stdin": "\n1 2 3\n",
    "out": "1 2 3\n",
    "files": {}
   },
   {
    "stdin": "5\n1 9\n",
    "out": "1 5 9\n",
    "files": {}
   },
   {
    "stdin": "1 4 4 7\n2 4 8\n",
    "out": "1 2 4 4 4 7 8\n",
    "files": {}
   }
  ],
  "luu_y": ""
 },
 "3.11": {
  "code": "n = int(input())\nso = list(map(int, input().split()))\ntong = sum(so) - max(so) - min(so)\nprint(f\"{tong / (n - 2):.2f}\")\n",
  "file": "Bai3.11.py",
  "tests": [
   {
    "stdin": "3\n1 2 3\n",
    "out": "2.00\n",
    "files": {}
   },
   {
    "stdin": "5\n10 2 8 4 6\n",
    "out": "6.00\n",
    "files": {}
   },
   {
    "stdin": "4\n5 5 5 5\n",
    "out": "5.00\n",
    "files": {}
   },
   {
    "stdin": "6\n1 1 1 9 9 9\n",
    "out": "5.00\n",
    "files": {}
   },
   {
    "stdin": "3\n-5 0 5\n",
    "out": "0.00\n",
    "files": {}
   }
  ],
  "luu_y": ""
 },
 "3.12": {
  "code": "n = int(input())\ndanh_sach = list(map(int, input().split()))\ndem_chan = 0\nfor x in danh_sach:\n    if x % 2 == 0:\n        dem_chan += 1\ndanh_sach.sort()\nprint(sum(danh_sach))\nprint(max(danh_sach))\nprint(dem_chan)\nprint(\" \".join(map(str, danh_sach)))\n",
  "file": "Bai3.12.py",
  "tests": [
   {
    "stdin": "5\n5 3 8 1 9\n",
    "out": "26\n9\n1\n1 3 5 8 9\n",
    "files": {}
   },
   {
    "stdin": "1\n42\n",
    "out": "42\n42\n1\n42\n",
    "files": {}
   },
   {
    "stdin": "6\n-4 7 0 -1 2 2\n",
    "out": "6\n7\n4\n-4 -1 0 2 2 7\n",
    "files": {}
   },
   {
    "stdin": "4\n10 20 30 40\n",
    "out": "100\n40\n4\n10 20 30 40\n",
    "files": {}
   },
   {
    "stdin": "3\n-5 -7 -9\n",
    "out": "-21\n-5\n0\n-9 -7 -5\n",
    "files": {}
   }
  ],
  "luu_y": ""
 },
 "3.13": {
  "code": "n = int(input())\ndanh_sach = list(map(int, input().split()))\nk = int(input())\nvi_tri = []\nfor i in range(n):\n    if danh_sach[i] == k:\n        vi_tri.append(str(i))\nif len(vi_tri) == 0:\n    print(\"KHONG_TIM_THAY\")\nelse:\n    print(\" \".join(vi_tri))\n",
  "file": "Bai3.13.py",
  "tests": [
   {
    "stdin": "5\n1 2 3 2 1\n2\n",
    "out": "1 3\n",
    "files": {}
   },
   {
    "stdin": "5\n1 2 3 4 5\n9\n",
    "out": "KHONG_TIM_THAY\n",
    "files": {}
   },
   {
    "stdin": "4\n7 7 7 7\n7\n",
    "out": "0 1 2 3\n",
    "files": {}
   },
   {
    "stdin": "1\n0\n0\n",
    "out": "0\n",
    "files": {}
   },
   {
    "stdin": "6\n-3 5 -3 8 -3 5\n-3\n",
    "out": "0 2 4\n",
    "files": {}
   }
  ],
  "luu_y": ""
 }
});
