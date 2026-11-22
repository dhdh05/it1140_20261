// CHỈ DÀNH CHO ADMIN (thư mục /admin/ được khoá bằng Cloudflare Access): code mẫu + test case bước 6.
window.GIAI_BAI_CODE = Object.assign(window.GIAI_BAI_CODE || {}, {
 "5.1": {
  "code": "import turtle\n\nn = int(input(\"Nhap so canh: \"))\nt = turtle.Turtle()\nt.speed(5)\n\nfor i in range(n):\n    t.forward(100)\n    t.left(360 / n)\n\nturtle.Screen().exitonclick()\n",
  "file": "Bai5.1.py",
  "tests": [],
  "luu_y": ""
 },
 "5.2": {
  "code": "import matplotlib.pyplot as plt\n\nthang = [1, 2, 3, 4, 5, 6]\ndoanh_thu = [10, 14, 9, 17, 20, 16]\n\nplt.plot(thang, doanh_thu, marker=\"o\")\nplt.title(\"Doanh thu 6 thang dau nam\")\nplt.xlabel(\"Thang\")\nplt.ylabel(\"Doanh thu (trieu dong)\")\nplt.grid(True)\nplt.savefig(\"b1.png\", dpi=120)\nplt.show()\n",
  "file": "Bai5.2.py",
  "tests": [],
  "luu_y": ""
 },
 "5.3": {
  "code": "import turtle\n\nt = turtle.Turtle()\nt.speed(3)\n\n# Hinh vuong canh 80\nfor i in range(4):\n    t.forward(80)\n    t.right(90)\n\n# Tam giac deu canh 80\nt.penup()\nt.goto(150, 0)\nt.pendown()\nfor i in range(3):\n    t.forward(80)\n    t.left(120)\n\n# Hinh chu nhat 120 x 60\nt.penup()\nt.goto(300, 0)\nt.pendown()\nfor i in range(2):\n    t.forward(120)\n    t.right(90)\n    t.forward(60)\n    t.right(90)\n\nturtle.Screen().exitonclick()\n",
  "file": "Bai5.3.py",
  "tests": [],
  "luu_y": ""
 },
 "5.4": {
  "code": "import turtle\n\nt = turtle.Turtle()\nt.speed(5)\n\nfor i in range(6):\n    t.forward(40)\n    t.left(90)\n    t.forward(40)\n    t.right(90)\n\nturtle.Screen().exitonclick()\n",
  "file": "Bai5.4.py",
  "tests": [],
  "luu_y": ""
 },
 "5.5": {
  "code": "import turtle\n\nt = turtle.Turtle()\nt.speed(0)\n\ndo_dai = 5\nfor i in range(40):\n    t.forward(do_dai)\n    t.left(90)\n    do_dai += 5\n\nturtle.Screen().exitonclick()\n",
  "file": "Bai5.5.py",
  "tests": [],
  "luu_y": ""
 },
 "5.6": {
  "code": "import turtle\n\nt = turtle.Turtle()\nt.speed(0)\nmau = [\"red\", \"orange\", \"gold\", \"green\", \"blue\", \"purple\"]\n\nfor i in range(36):\n    t.pencolor(mau[i % len(mau)])\n    for j in range(4):\n        t.forward(100)\n        t.right(90)\n    t.right(10)\n\nturtle.Screen().exitonclick()\n",
  "file": "Bai5.6.py",
  "tests": [],
  "luu_y": ""
 },
 "5.7": {
  "code": "import turtle\n\nt = turtle.Turtle()\nt.speed(0)\n\n\ndef o_vuong(canh):\n    for i in range(4):\n        t.forward(canh)\n        t.right(90)\n\n\nfor hang in range(4):\n    for cot in range(4):\n        t.penup()\n        t.goto(cot * 50, hang * 50)\n        t.pendown()\n        o_vuong(50)\n\nturtle.Screen().exitonclick()\n",
  "file": "Bai5.7.py",
  "tests": [],
  "luu_y": ""
 },
 "5.8": {
  "code": "import matplotlib.pyplot as plt\n\nmon = [\"Toan\", \"Ly\", \"Hoa\", \"Van\", \"Anh\"]\ndiem = [8.5, 7.0, 9.0, 6.5, 8.0]\n\nplt.bar(mon, diem, color=\"skyblue\")\nplt.title(\"Diem cac mon hoc\")\nplt.xlabel(\"Mon hoc\")\nplt.ylabel(\"Diem\")\nplt.ylim(0, 10)\nplt.savefig(\"b2.png\", dpi=120)\nplt.show()\n",
  "file": "Bai5.8.py",
  "tests": [],
  "luu_y": ""
 },
 "5.9": {
  "code": "import matplotlib.pyplot as plt\n\nnhan = [\"Android\", \"iOS\", \"Khac\"]\nty_le = [70, 25, 5]\n\nplt.pie(ty_le, labels=nhan, autopct=\"%1.1f%%\")\nplt.title(\"Thi phan he dieu hanh di dong\")\nplt.savefig(\"b3.png\", dpi=120)\nplt.show()\n",
  "file": "Bai5.9.py",
  "tests": [],
  "luu_y": ""
 },
 "5.10": {
  "code": "import matplotlib.pyplot as plt\n\ngio_hoc = [1, 2, 2, 3, 4, 4, 5, 6, 7, 8]\ndiem = [3, 4, 5, 5, 6, 7, 6, 8, 9, 9]\n\nplt.scatter(gio_hoc, diem, color=\"red\")\nplt.title(\"Quan he giua gio tu hoc va diem thi\")\nplt.xlabel(\"So gio tu hoc\")\nplt.ylabel(\"Diem thi\")\nplt.grid(True)\nplt.savefig(\"b4.png\", dpi=120)\nplt.show()\n",
  "file": "Bai5.10.py",
  "tests": [],
  "luu_y": ""
 },
 "5.11": {
  "code": "import matplotlib.pyplot as plt\n\nx = []\ny2 = []\ny3 = []\ngia_tri = -10\nwhile gia_tri <= 10:\n    x.append(gia_tri)\n    y2.append(gia_tri ** 2)\n    y3.append(gia_tri ** 3)\n    gia_tri += 1\n\nplt.plot(x, y2, label=\"y = x^2\")\nplt.plot(x, y3, label=\"y = x^3\")\nplt.title(\"Do thi ham so bac hai va bac ba\")\nplt.xlabel(\"x\")\nplt.ylabel(\"y\")\nplt.legend()\nplt.grid(True)\nplt.savefig(\"b5.png\", dpi=120)\nplt.show()\n",
  "file": "Bai5.11.py",
  "tests": [],
  "luu_y": ""
 },
 "5.12": {
  "code": "import matplotlib.pyplot as plt\nimport math\n\nx = []\ngia_tri_sin = []\ngia_tri_cos = []\ngoc = 0\nwhile goc <= 360:\n    radian = math.radians(goc)\n    x.append(goc)\n    gia_tri_sin.append(math.sin(radian))\n    gia_tri_cos.append(math.cos(radian))\n    goc += 5\n\nplt.plot(x, gia_tri_sin, label=\"sin\")\nplt.plot(x, gia_tri_cos, label=\"cos\")\nplt.title(\"Do thi ham sin va cos\")\nplt.xlabel(\"Goc (do)\")\nplt.ylabel(\"Gia tri\")\nplt.legend()\nplt.grid(True)\nplt.savefig(\"b6.png\", dpi=120)\nplt.show()\n",
  "file": "Bai5.12.py",
  "tests": [],
  "luu_y": ""
 },
 "5.13": {
  "code": "import matplotlib.pyplot as plt\n\ndiem = [5, 6, 6, 7, 7, 7, 8, 8, 9, 10, 4, 6, 7, 8, 5, 9, 7, 6, 8, 7]\n\nplt.hist(diem, bins=[0, 2, 4, 6, 8, 10], color=\"green\", edgecolor=\"black\")\nplt.title(\"Phan bo diem cua lop\")\nplt.xlabel(\"Khoang diem\")\nplt.ylabel(\"So sinh vien\")\nplt.savefig(\"b7.png\", dpi=120)\nplt.show()\n",
  "file": "Bai5.13.py",
  "tests": [],
  "luu_y": ""
 },
 "5.14": {
  "code": "import matplotlib.pyplot as plt\n\nthang = [1, 2, 3, 4, 5]\ndoanh_thu = [10, 12, 9, 15, 14]\nsan_pham = [\"A\", \"B\", \"C\"]\nso_luong = [5, 9, 4]\n\nhinh, truc = plt.subplots(1, 2, figsize=(10, 4))\ntruc[0].plot(thang, doanh_thu, marker=\"o\")\ntruc[0].set_title(\"Doanh thu theo thang\")\ntruc[0].set_xlabel(\"Thang\")\ntruc[0].set_ylabel(\"Trieu dong\")\ntruc[1].bar(san_pham, so_luong, color=\"orange\")\ntruc[1].set_title(\"So luong san pham\")\ntruc[1].set_xlabel(\"San pham\")\ntruc[1].set_ylabel(\"So luong\")\nplt.tight_layout()\nplt.savefig(\"b8.png\", dpi=120)\nplt.show()\n",
  "file": "Bai5.14.py",
  "tests": [],
  "luu_y": ""
 },
 "5.15": {
  "code": "import matplotlib.pyplot as plt\nimport math\n\nx_tron = []\ny_tron = []\nx_hoa = []\ny_hoa = []\ngoc = 0\nwhile goc <= 360:\n    t = math.radians(goc)\n    x_tron.append(math.cos(t))\n    y_tron.append(math.sin(t))\n    r = math.cos(4 * t)\n    x_hoa.append(r * math.cos(t))\n    y_hoa.append(r * math.sin(t))\n    goc += 1\n\nhinh, truc = plt.subplots(1, 2, figsize=(10, 5))\ntruc[0].plot(x_tron, y_tron)\ntruc[0].set_title(\"Duong tron\")\ntruc[0].set_aspect(\"equal\")\ntruc[1].plot(x_hoa, y_hoa, color=\"purple\")\ntruc[1].set_title(\"Duong hoa hong r = cos(4t)\")\ntruc[1].set_aspect(\"equal\")\nplt.savefig(\"b9.png\", dpi=120)\nplt.show()\n",
  "file": "Bai5.15.py",
  "tests": [],
  "luu_y": ""
 }
});
