/*
  هاد الملف انعمل من لوحة التحكم (admin.html). الأسهل تعدّل من هناك.

  id       رقم الشوت على دريبل
  img      الصورة الأصلية (بتطلع بالعرض المكبّر)
  thumb    صورة الواجهة (اختياري): رابط، أو مسار دريبل، أو img/thumbs/name.jpg
  pos      نقطة التركيز بالقص، مثلاً "30% 60%"
  zoom     تكبير الثمبنيل، مثلاً 1.3
  title    الاسم
  cat      القسم: brand | pack | motion | print | misc
  size     "m" عادي | "l" كبير | "xl" بعرض الصفحة
  featured رقم = ترتيبه بـ "مشاريع مختارة" (الأول بيطلع كبير)
  fit      "contain" = بلا قص
  hidden   true = مخفي عن الموقع بس محفوظ

  ترتيب السطور داخل كل قسم = ترتيب العرض على الموقع.
*/
window.SHOTS = [
  /* ───── هويات وشعارات ───── */
  { id: 25862115, img: "42799914/file/original-f308b37b0db9dbb09099e77a13d811d5.jpg", title: "Ministry of Hajj and Umrah", cat: "brand", size: "l", featured: 5 },
  { id: 25861965, img: "42799361/file/original-4d4e6534cedb9c3336a6ff6a8013cc3e.jpg", title: "Ministry of Hajj and Umrah", cat: "brand" },
  { id: 25861962, img: "42799355/file/original-78cf575caf3ceaceee63e942a8514239.jpg", title: "Ministry of Hajj and Umrah", cat: "brand" },
  { id: 27951984, img: "49850036/file/201c0d334da4bccc4962bac6f4a5e01d.png", pos: "88% 51%", zoom: 1.6, title: "InJoy Toys", cat: "brand" },
  { id: 25864367, img: "42807722/file/original-8e038eca08516cd2f4ad78bd4ec4f4c8.jpg", title: "ATIC Center Guideline", cat: "brand", size: "l", featured: 4 },
  { id: 25861944, img: "42799307/file/original-a7f67057f525783d71cc707099ec292c.jpg", pos: "48% 0%", title: "Dahab Sweets", cat: "brand" },
  { id: 25861935, img: "42799287/file/original-caf35f7c9a4bd898947700c623752475.jpg", pos: "91% 28%", zoom: 1.9, title: "Alhadaf Club", cat: "brand" },
  { id: 25865308, img: "42810702/file/original-b608ddffd42d064858c01e0681c1ef86.jpg", pos: "39% 51%", zoom: 1.9, title: "Rittaj Services", cat: "brand", featured: 7 },
  { id: 25861958, img: "42799345/file/original-25f1252c894014cf057e21614677b0c2.jpg", pos: "53% 0%", title: "Rittaj Services", cat: "brand", featured: 3 },
  { id: 25865273, img: "42810541/file/original-7738a086e8c8bdc311f47aa7a4af0a1a.jpg", title: "Fly Rittaj", cat: "brand" },
  { id: 25868348, img: "42821015/file/original-bddf4c30dc3a12f2adbe42c4a93740cb.jpg", title: "جامعة بيروت الإسلامية", cat: "brand" },
  { id: 25867367, img: "42817617/file/original-3fa78503e17fdeb74eb07e4e0054d4e7.jpg", title: "MECPI", cat: "brand" },
  { id: 25867362, img: "42817596/file/original-90fc512b6c5ecd6a7d9f9034591c1684.jpg", title: "Module 360", cat: "brand", featured: 1 },
  { id: 25864467, img: "42808015/file/original-f329199a70f14ed2c4932c7f355dd9e4.jpg", title: "M360", cat: "brand" },
  { id: 25864413, img: "42807858/file/original-8616da1cbe41908fbcb3e66ff36ed0d4.jpg", title: "Innovation Journey", cat: "brand" },
  { id: 25864344, img: "42807617/file/original-81a8a445f7e8a4bdc51eefcf4d3abda8.jpg", pos: "58% 0%", title: "Education Community", cat: "brand" },
  { id: 25861912, img: "42799225/file/original-750f3b771abe847ca99158ff3f470066.jpg", pos: "53% 0%", zoom: 1.6, title: "وَتواصوا بالحقْ", cat: "brand", featured: 2 },
  { id: 25862123, img: "42799939/file/original-afd6fed52bbf36eaf17587e0ecc3000a.jpg", title: "Bold Line", cat: "brand" },
  { id: 25864705, img: "42808741/file/original-4bd07c45909d25728d770e9839c21116.jpg", title: "Sample Logo", cat: "brand", featured: 6 },

  /* ───── تغليف ───── */
  { id: 25884989, img: "42871665/file/original-d174754910d397793151fa204c377a83.jpg", title: "Packaging", cat: "pack", size: "l" },
  { id: 25884985, img: "42871656/file/original-0a75271b553d9c77c5193db466995e03.jpg", title: "Packaging", cat: "pack" },
  { id: 25884981, img: "42871648/file/original-2c0ac289d96522d79771c59e672053b4.jpg", title: "Packaging", cat: "pack" },
  { id: 25868374, img: "42821088/file/original-2a300d0caedffa43a3c1a3594dc7c9e5.jpg", title: "Packaging", cat: "pack" },
  { id: 25868361, img: "42821045/file/original-37eb58e7ea79a70c7aaf421c431a660f.jpg", title: "Packaging", cat: "pack" },
  { id: 25868359, img: "42821038/file/original-31abf24c2e98249362187dbdf8e78d16.jpg", title: "Packaging", cat: "pack" },
  { id: 25868357, img: "42821033/file/original-74a2783f1bf3e0840ec07d3895df746d.jpg", title: "Packaging", cat: "pack" },
  { id: 25868356, img: "42821031/file/original-ff0a4085024ac210b9d2144d676f82fd.jpg", title: "Packaging", cat: "pack" },
  { id: 25868354, img: "42821027/file/original-8cd415a8ae3e1ed67023e09eda491723.jpg", title: "Packaging", cat: "pack" },
  { id: 25868352, img: "42821023/file/original-969aedd8e5f4bc9fcbfde9f80ce44daf.jpg", title: "Packaging", cat: "pack" },
  { id: 25868351, img: "42821021/file/original-1568e91cc23a697bb82b37bef26d8207.jpg", title: "Packaging", cat: "pack" },
  { id: 25868350, img: "42821019/file/original-fee093a9482baad54471d044b0927a30.jpg", title: "Packaging", cat: "pack" },

  /* ───── موشن ───── */
  { id: 26268723, img: "44082284/file/original-203ee1f1ba32031b52aa6d78ab8e4b18.png", title: "RoboGeex AI Challenge 2025", cat: "motion", size: "l" },
  { id: 26268719, img: "44082275/file/still-1f6507362a7e761a7146ab2844c90562.png", title: "Level UP", cat: "motion" },
  { id: 26268682, img: "44082060/file/original-b3c6d0cd5c7c454cf6f8303f5fcef501.jpg", title: "Varbergas Moske", cat: "motion" },
  { id: 26268689, img: "44082103/file/still-95b05844abc2f115d19cbe3abf232652.png", title: "Varbergas Moske (inverted)", cat: "motion" },
  { id: 26268675, img: "44082022/file/original-d98dfd9bbc28c03ff7429821aa82be4c.jpg", title: "inable:tech", cat: "motion" },
  { id: 26268678, img: "44082050/file/still-22dc24551e90d3c8b4c150fd94a68272.png", title: "inable:tech (inverted)", cat: "motion" },

  /* ───── مطبوعات وسوشيال ───── */
  { id: 27952037, img: "49850328/file/6eaf6c9e2c8c0df4538da311f9c0b497.jpg", title: "Ziggy Guide", cat: "print", size: "l", fit: "contain" },
  { id: 27952026, img: "49850272/file/4c3c5a4c8645e83ceb44ca5f9b5613fa.jpg", title: "Banner", cat: "print" },
  { id: 27951991, img: "49850074/file/8815a33f5c2b16bae3e3f5edd57ec49c.jpg", title: "Texpo Banner", cat: "print" },
  { id: 27952010, img: "49850132/file/093d2170d8886c0b08b68a46a7aedf7d.png", title: "RoboGeex in Syria Center", cat: "print" },
  { id: 27952007, img: "49850117/file/d17dd92ef8a2af7140de592836e5b24a.jpg", title: "معرض دمشق الدولي", cat: "print" },
  { id: 25862008, img: "42799512/file/original-d84672ffeed8651b9d921892e635dc47.jpg", title: "Book Cover", cat: "print" },

  /* ───── متفرقات ───── */
  { id: 26280665, img: "44120694/file/5302054af84a27911c30a41fd50d2523.png", title: "Comics Before AI", cat: "misc", size: "l" },
  { id: 25862006, img: "42799505/file/original-8ddd320b508edbc0ab716baee21f1847.jpg", title: "Ziggy and Memo", cat: "misc" },
  { id: 25885066, img: "42871894/file/original-ad37520365e8f0411ee2b49dc6da884e.jpg", title: "Stickers", cat: "misc" },
  { id: 25885061, img: "42871885/file/original-d8f46778e8c73adcfa2a7a864b1b7720.jpg", title: "Stickers", cat: "misc" },
  { id: 26280647, img: "44120650/file/original-5d51baa4a25fc7e3fb228cd9f85db400.jpg", title: "My Students' Project", cat: "misc" },
  { id: 26280642, img: "44120637/file/original-060a9e7dfe821422e438dbfd79411e0b.png", title: "My Students' Project", cat: "misc" },
  { id: 26280633, img: "44120604/file/original-a0caa3c66214a2bd14d4a1353e177e98.png", title: "My Students' Project", cat: "misc" }
];
