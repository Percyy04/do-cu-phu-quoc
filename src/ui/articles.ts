export type ArticleSection = {
  heading: string;
  body: string;
  bullets?: readonly string[];
};

export type Article = {
  slug: string;
  category: "Bảng giá" | "Thu mua" | "Kinh nghiệm mua" | "Bảo quản";
  keyword: string;
  image: string;
  imageAlt: string;
  date: string;
  title: string;
  summary: string;
  sections: readonly ArticleSection[];
  faqs: readonly (readonly [string, string])[];
  action: readonly [string, string];
  relatedSlugs: readonly string[];
};

export const articles: readonly Article[] = [
  {
    slug: "bang-gia-ban-va-thu-mua-do-cu-phu-quoc",
    category: "Bảng giá",
    keyword: "bảng giá đồ cũ Phú Quốc",
    image: "/tip3.webp",
    imageAlt: "Bảng giá bán và thu mua đồ cũ tại Phú Quốc mới nhất 2026",
    date: "28/12/2026",
    title:
      "Bảng giá bán & thu mua đồ cũ Phú Quốc 2026 (Máy lạnh, Tủ lạnh, Máy giặt)",
    summary:
      "Cập nhật bảng giá đồ cũ Phú Quốc 2026: khung giá bán thanh lý và giá thu mua máy lạnh, tủ lạnh, máy giặt, đồ gia dụng tận nơi tại Dương Đông, An Thới.",
    sections: [
      {
        heading: "Bảng giá bán đồ cũ thanh lý tham khảo tại Phú Quốc",
        body: "Tại Thu mua đồ cũ Trần Thảo (Ấp 7, Cây Thông Ngoài), mọi sản phẩm đều được kiểm tra hoạt động thực tế và niêm yết giá rõ ràng trước khi khách ghé xem. So với mua mới, chọn đồ cũ tuyển chọn giúp hộ gia đình và phòng trọ tại Phú Quốc tiết kiệm từ 40% đến 60% chi phí.",
        bullets: [
          "Tủ lạnh cũ (150L – 250L Panasonic, Aqua, Toshiba): từ 1.800.000 ₫ – 3.500.000 ₫",
          "Máy giặt cũ cửa trên / cửa trước (7kg – 10kg LG, Toshiba): từ 1.800.000 ₫ – 3.800.000 ₫",
          "Máy lạnh cũ Inverter (1HP – 2HP Daikin, Panasonic, LG): từ 3.500.000 ₫ – 6.500.000 ₫",
          "Đồ gia dụng & nội thất cũ (bếp từ, bàn ghế, sofa, kệ): từ 300.000 ₫ – 2.500.000 ₫",
        ],
      },
      {
        heading: "Khung giá thu mua đồ cũ tận nơi tại Phú Quốc",
        body: "Nếu gia đình, nhà trọ hay quán ăn cần thanh lý đồ không còn sử dụng, cửa hàng nhận thu mua tận nơi khắp Dương Đông, An Thới, Cửa Lấp, Hàm Ninh và Gành Dầu. Mức giá thu mua phụ thuộc trực tiếp vào tình trạng thực tế chứ không áp giá đồng loạt.",
        bullets: [
          "Đồ còn mới 85%–95%, chạy êm, đủ phụ kiện: thu mua giá cao sát thị trường",
          "Đồ sử dụng lâu, trầy xước vỏ hoặc cần vệ sinh bảo dưỡng: định giá minh bạch ngay tại chỗ",
          "Thanh lý số lượng lớn (homestay, quán ăn, phòng trọ): ưu tiên giá trọn gói tốt hơn mua lẻ",
        ],
      },
      {
        heading: "4 yếu tố quyết định giá bán và giá thu mua đồ cũ",
        body: "Hiểu rõ cách định giá giúp người dân Phú Quốc dễ ước lượng ngân sách khi mua hoặc chủ động thương lượng khi cần bán thanh lý:",
        bullets: [
          "Thương hiệu & công nghệ: dòng Inverter (Daikin, Panasonic, LG) luôn giữ giá tốt hơn dòng thường",
          "Độ mới ngoại hình: đặc biệt ở vùng biển Phú Quốc, vỏ máy chưa rỉ sét và gioăng cửa còn kín có giá trị cao hơn rõ rệt",
          "Tình trạng vận hành: máy lạnh còn lạnh sâu, tủ lạnh đông đá nhanh, máy giặt vắt êm không kêu bạc đạn",
          "Điều kiện vận chuyển: tầng trệt hay tầng lầu, khu vực trung tâm Dương Đông hay Bắc/Nam đảo",
        ],
      },
      {
        heading: "Cách nhận báo giá nhanh trong 5 phút qua Zalo",
        body: "Thay vì mất công chở đồ đi hỏi nhiều nơi, bạn chỉ cần chụp 2–3 tấm ảnh (mặt trước, tem thông số và chỗ trầy nếu có) rồi gửi qua Zalo 0982.631.746. Thu mua đồ cũ Trần Thảo sẽ phản hồi khung giá ngay và hẹn giờ đến tận nhà kiểm tra.",
      },
    ],
    faqs: [
      [
        "Giá bán đồ cũ tại Phú Quốc trên web đã bao gồm vận chuyển chưa?",
        "Giá đăng trên web là giá bán tại cửa hàng ở Cây Thông Ngoài. Chi phí giao hàng hoặc tháo lắp tận nơi tại Dương Đông, An Thới sẽ được báo rõ ràng trước khi chốt.",
      ],
      [
        "Gửi ảnh báo giá thu mua qua Zalo có mất phí khảo sát không?",
        "Hoàn toàn miễn phí. Hai bên xem ảnh, thống nhất khung giá dự kiến rồi cửa hàng mới hẹn qua kiểm tra trực tiếp.",
      ],
    ],
    action: ["Xem danh mục & giá bán mới nhất", "/san-pham"],
    relatedSlugs: [
      "thu-mua-may-lanh-cu-phu-quoc-gia-cao",
      "thu-mua-tu-lanh-cu-phu-quoc-tan-noi",
      "thu-mua-may-giat-cu-phu-quoc-tan-nha",
    ],
  },
  {
    slug: "thu-mua-may-lanh-cu-phu-quoc-gia-cao",
    category: "Thu mua",
    keyword: "thu mua máy lạnh cũ Phú Quốc",
    image: "/repair.webp",
    imageAlt: "Ảnh minh họa máy lạnh",
    date: "26/12/2026",
    title: "Thu mua máy lạnh cũ Phú Quốc: cần gửi ảnh gì?",
    summary:
      "Gửi ảnh dàn nóng, dàn lạnh, tem model, tình trạng hoạt động và khu vực qua Zalo 0982631746 để cửa hàng trao đổi về giá và hẹn xem.",
    sections: [
      {
        heading: "Cần chụp những gì khi bán máy lạnh cũ?",
        body: "Chụp toàn bộ dàn lạnh và dàn nóng, tem model nếu tiếp cận an toàn, cùng ảnh remote và phần trầy hoặc hỏng nhìn thấy được. Ghi rõ máy còn làm lạnh hay đang báo lỗi.",
      },
      {
        heading: "Giá máy lạnh cũ phụ thuộc vào gì?",
        body: "Cửa hàng xem hãng, model, độ lạnh, tình trạng dàn nóng và dàn lạnh, cùng điều kiện tháo dỡ. Thông tin qua ảnh giúp trao đổi ban đầu. Giá cuối cùng được thống nhất sau khi kiểm tra.",
      },
      {
        heading: "Cách hẹn xem tại Phú Quốc",
        body: "Gửi thông tin qua Zalo kèm khu vực và vị trí đặt dàn nóng. Nếu máy lắp trên cao, báo trước để hai bên thống nhất cách kiểm tra và tháo dỡ. Không cần tự tháo máy trước khi hỏi.",
      },
    ],
    faqs: [
      [
        "Máy lạnh đang báo lỗi có thể gửi hỏi giá không?",
        "Có thể gửi ảnh và mã lỗi để cửa hàng xem tình trạng. Việc nhận mua và giá cụ thể phụ thuộc kết quả kiểm tra.",
      ],
    ],
    action: ["Gửi yêu cầu thu mua máy lạnh", "/thu-mua"],
    relatedSlugs: [
      "mua-may-lanh-cu-phu-quoc-nen-chon-inverter-hay-thuong",
      "bang-gia-ban-va-thu-mua-do-cu-phu-quoc",
      "cach-bao-quan-may-lanh-tu-lanh-cu-vung-bien-phu-quoc",
    ],
  },
  {
    slug: "thu-mua-tu-lanh-cu-phu-quoc-tan-noi",
    category: "Thu mua",
    keyword: "thu mua tủ lạnh cũ Phú Quốc",
    image: "/fridge.webp",
    imageAlt: "Ảnh minh họa tủ lạnh",
    date: "24/12/2026",
    title: "Thu mua tủ lạnh cũ Phú Quốc: cách hẹn xem và định giá",
    summary:
      "Gửi ảnh mặt ngoài, bên trong và tem dung tích của tủ, kèm tình trạng làm lạnh và khu vực tại Phú Quốc. Cửa hàng xem thông tin để trao đổi và hẹn kiểm tra.",
    sections: [
      {
        heading: "Chụp ảnh tủ lạnh trước khi gửi",
        body: "Chụp mặt trước, bên trong, gioăng cửa và tem có model hoặc dung tích. Nếu thiếu khay, rạn ngăn kéo hoặc có vết gỉ, chụp riêng chi tiết đó.",
      },
      {
        heading: "Mô tả tình trạng hoạt động",
        body: "Cho biết tủ còn làm lạnh hay đã ngừng sử dụng, ngăn nào gặp vấn đề và từng sửa chữa chưa nếu bạn biết. Tủ đông hoặc tủ mát cũng có thể gửi thông tin để hỏi.",
      },
      {
        heading: "Hẹn kiểm tra và thống nhất vận chuyển",
        body: "Gửi khu vực tại Phú Quốc và lưu ý về lối lấy hàng hoặc tầng lầu. Hỏi trước về việc bốc xếp, phí phát sinh và cách giao nhận. Hai bên thống nhất giá sau khi xem tình trạng thực tế.",
      },
    ],
    faqs: [
      [
        "Tủ lạnh thiếu một khay có hỏi thu mua được không?",
        "Bạn có thể gửi ảnh và nói rõ khay nào bị thiếu. Cửa hàng kiểm tra tình trạng tổng thể trước khi xác nhận có nhận mua hay không.",
      ],
    ],
    action: ["Gửi thông tin tủ lạnh cần bán", "/thu-mua"],
    relatedSlugs: [
      "kinh-nghiem-mua-tu-lanh-cu-phu-quoc",
      "bang-gia-ban-va-thu-mua-do-cu-phu-quoc",
      "thanh-ly-do-cu-quan-an-homestay-phu-quoc",
    ],
  },
  {
    slug: "thu-mua-may-giat-cu-phu-quoc-tan-nha",
    category: "Thu mua",
    keyword: "thu mua máy giặt cũ Phú Quốc",
    image: "/washer.webp",
    imageAlt: "Ảnh minh họa máy giặt cửa trước",
    date: "22/12/2026",
    title: "Thu mua máy giặt cũ Phú Quốc: thông tin cần chuẩn bị",
    summary:
      "Gửi ảnh máy giặt, tem model hoặc khối lượng giặt, tình trạng cấp xả nước và chế độ vắt. Kèm khu vực và thông tin vị trí đặt máy để hẹn xem.",
    sections: [
      {
        heading: "Máy giặt cần chụp những góc nào?",
        body: "Chụp máy từ bên ngoài, bảng điều khiển, lồng giặt và tem model. Cho biết máy cửa trên hay cửa trước, còn ống cấp nước và ống xả hay không.",
      },
      {
        heading: "Tình trạng nào ảnh hưởng đến giá?",
        body: "Nêu rõ máy có báo lỗi, không xả nước, rung mạnh khi vắt hoặc rỉ vỏ không. Khối lượng giặt, phụ kiện và tình trạng thực tế đều là thông tin cần khi định giá.",
      },
      {
        heading: "Trao đổi lịch kiểm tra và cách lấy đồ",
        body: "Gửi ảnh và khu vực qua Zalo 0982631746. Báo trước nếu máy ở trên lầu hoặc không dễ tiếp cận van nước. Hai bên thống nhất giá và phương án tháo, vận chuyển sau khi kiểm tra.",
      },
    ],
    faqs: [
      [
        "Máy giặt bị rỉ vỏ có gửi hỏi giá được không?",
        "Bạn có thể gửi ảnh phần rỉ cùng mô tả máy còn chạy được hay không. Cửa hàng xem tình trạng rồi trao đổi nếu có thể thu mua.",
      ],
    ],
    action: ["Gửi ảnh máy giặt cần thanh lý", "/thu-mua"],
    relatedSlugs: [
      "mua-may-giat-cu-phu-quoc-cho-gia-dinh-phong-tro",
      "bang-gia-ban-va-thu-mua-do-cu-phu-quoc",
      "cach-bao-quan-may-lanh-tu-lanh-cu-vung-bien-phu-quoc",
    ],
  },
  {
    slug: "thanh-ly-do-cu-quan-an-homestay-phu-quoc",
    category: "Thu mua",
    keyword: "thanh lý đồ cũ quán ăn khách sạn Phú Quốc",
    image: "/banner.webp",
    imageAlt: "Thanh lý đồ cũ trọn gói quán ăn nhà hàng homestay tại Phú Quốc",
    date: "20/12/2026",
    title:
      "Thanh lý đồ cũ quán ăn, nhà hàng, homestay Phú Quốc trọn gói trong ngày",
    summary:
      "Cần trả mặt bằng nhanh? Dịch vụ thanh lý đồ cũ quán ăn, khách sạn, homestay tại Phú Quốc thu mua trọn gói bàn ghế, tủ đông, máy lạnh, đồ bếp — thanh toán 1 lần.",
    sections: [
      {
        heading: "Trọn gói hạng mục thu mua cho quán ăn, cà phê & homestay",
        body: "Với đặc thù kinh doanh du lịch tại Phú Quốc, khi sang nhượng hoặc cải tạo mặt bằng, chủ quán thường cần giải phóng đồ nhanh trong 1–2 ngày. Thu mua đồ cũ Trần Thảo nhận gom trọn gói thay vì chỉ chọn vài món lẻ:",
        bullets: [
          "Điện lạnh kinh doanh: máy lạnh, tủ đông, tủ mát trưng bày nước giải khát, tủ lạnh mini phòng nghỉ",
          "Nội thất quán & phòng: bàn ghế gỗ, bàn ghế inox, sofa tiếp khách, giường tủ, quầy tính tiền",
          "Đồ gia dụng & thiết bị bếp: bếp từ, bếp công nghiệp, lò vi sóng, Smart TV, quạt công nghiệp",
        ],
      },
      {
        heading: "Lợi ích khi thanh lý trọn gói thay vì đăng bán lẻ từng món",
        body: "Đăng bán lẻ từng món thường mất 2–4 tuần và dễ sót lại những món cồng kềnh sát ngày trả mặt bằng. Thanh lý trọn gói giúp bạn:",
        bullets: [
          "Khảo sát 1 lần, báo giá tổng minh bạch theo danh sách từng hạng mục",
          "Chủ động đúng ngày bàn giao mặt bằng cho chủ nhà mà không tốn thêm tiền thuê tháng mới",
          "Không phải lo nhân công tháo máy lạnh, khuân vác bàn ghế hay thuê xe vận chuyển",
        ],
      },
      {
        heading: "Quy trình khảo sát nhanh tại Dương Đông, Bãi Trường, An Thới",
        body: "Chủ quán chỉ cần quay 1 đoạn video ngắn hoặc chụp toàn cảnh không gian gửi qua Zalo 0982.631.746. Cửa hàng sẽ sắp xếp qua khảo sát trực tiếp trong ngày, thống nhất giá và dọn gọn sạch sẽ.",
      },
    ],
    faqs: [
      [
        "Thời gian dọn thanh lý trọn gói một quán ăn hoặc homestay mất bao lâu?",
        "Tùy quy mô, thường hoàn tất trong 1 buổi đến 1 ngày sau khi hai bên chốt giá.",
      ],
      [
        "Thanh toán tiền mặt hay chuyển khoản khi thu mua số lượng lớn?",
        "Cửa hàng hỗ trợ cả tiền mặt và chuyển khoản ngân hàng 100% trước khi xe chở hàng rời đi.",
      ],
    ],
    action: ["Đặt lịch khảo sát thanh lý trọn gói", "/thu-mua"],
    relatedSlugs: [
      "bang-gia-ban-va-thu-mua-do-cu-phu-quoc",
      "thu-mua-tu-lanh-cu-phu-quoc-tan-noi",
      "thu-mua-may-lanh-cu-phu-quoc-gia-cao",
    ],
  },
  {
    slug: "kinh-nghiem-mua-tu-lanh-cu-phu-quoc",
    category: "Kinh nghiệm mua",
    keyword: "mua tủ lạnh cũ Phú Quốc",
    image: "/tip0.webp",
    imageAlt: "Kinh nghiệm kiểm tra khi mua tủ lạnh cũ tại Phú Quốc",
    date: "18/12/2026",
    title:
      "Kinh nghiệm mua tủ lạnh cũ Phú Quốc bền đẹp: 5 điểm nhất định phải kiểm tra",
    summary:
      "Muốn mua tủ lạnh cũ Phú Quốc tiết kiệm mà vẫn dùng bền nhiều năm? Xem ngay checklist 5 bước kiểm tra gioăng cửa, độ lạnh, block máy và cách vận chuyển chuẩn.",
    sections: [
      {
        heading: "1. Đo trước chỗ đặt tủ và lối mang vào nhà",
        body: "Trước khi ghé cửa hàng xem tủ lạnh cũ, bạn hãy đo chiều rộng, chiều sâu và chiều cao chỗ đặt tại phòng trọ hoặc bếp. Đừng quên chừa thêm 5–10 cm hai bên hông và phía sau để tủ tản nhiệt tốt trong thời tiết nóng ẩm của Phú Quốc.",
      },
      {
        heading: "2. Kiểm tra gioăng cửa và vỏ tủ (đặc biệt ở vùng biển)",
        body: "Gioăng cao su bị hở là nguyên nhân hàng đầu khiến tủ lạnh cũ hao điện và đọng nước. Hãy kẹp một tờ giấy vào mép cửa rồi đóng lại — nếu kéo ra thấy có lực giữ nhẹ là gioăng còn kín. Đồng thời quan sát kỹ phần chân tủ và mặt sau xem có bị mục gỉ do hơi muối biển không.",
      },
      {
        heading: "3. Hẹn xem tủ khi đang cắm điện chạy ổn định",
        body: "Một chiếc tủ lạnh cũ chất lượng cần đạt đủ độ lạnh ở cả hai ngăn và vận hành êm ái:",
        bullets: [
          "Ngăn đá đông cứng đều, có hơi lạnh tỏa rõ khi mở cửa",
          "Ngăn mát lạnh dịu, không có mùi hôi mốc hay đọng nước dưới đáy",
          "Máy nén (block) phía sau chạy êm, không rung giật mạnh hay phát tiếng lạch cạch bất thường",
        ],
      },
      {
        heading: "4. Lưu ý quan trọng sau khi vận chuyển tủ lạnh về nhà",
        body: "Sau khi chở tủ lạnh cũ về đến nhà, tuyệt đối không cắm điện ngay. Hãy đặt tủ đứng yên từ 4 đến 6 tiếng để dầu và gas trong block ổn định lại rồi mới cắm điện chạy không tải khoảng 1–2 tiếng trước khi bỏ thực phẩm vào.",
      },
    ],
    faqs: [
      [
        "Gia đình 2–3 người ở Phú Quốc nên mua tủ lạnh cũ bao nhiêu lít?",
        "Dung tích 160L – 220L (như Panasonic 188L hoặc Aqua 212L) là vừa đẹp, đủ trữ đồ ăn 3–5 ngày mà vẫn tiết kiệm điện.",
      ],
      [
        "Có được cắm điện test tủ lạnh trực tiếp tại Thu mua đồ cũ Trần Thảo không?",
        "Có. Bạn có thể ghé Ấp 7, Cây Thông Ngoài kiểm tra tủ đang chạy thực tế trước khi quyết định mua.",
      ],
    ],
    action: [
      "Xem tủ lạnh cũ đang bán",
      "/san-pham?category=" + encodeURIComponent("Tủ lạnh cũ"),
    ],
    relatedSlugs: [
      "bang-gia-ban-va-thu-mua-do-cu-phu-quoc",
      "thu-mua-tu-lanh-cu-phu-quoc-tan-noi",
      "cach-bao-quan-may-lanh-tu-lanh-cu-vung-bien-phu-quoc",
    ],
  },
  {
    slug: "mua-may-lanh-cu-phu-quoc-nen-chon-inverter-hay-thuong",
    category: "Kinh nghiệm mua",
    keyword: "mua máy lạnh cũ Phú Quốc",
    image: "/tip1.webp",
    imageAlt: "Tư vấn mua máy lạnh cũ Phú Quốc chọn Inverter hay máy thường",
    date: "15/12/2026",
    title:
      "Mua máy lạnh cũ Phú Quốc: Nên chọn Inverter hay máy thường để tiết kiệm điện?",
    summary:
      "So sánh máy lạnh cũ Inverter và máy thường khi mua tại Phú Quốc. Cách chọn đúng công suất 1HP, 1.5HP theo diện tích phòng và mẹo kiểm tra trước khi lắp.",
    sections: [
      {
        heading: "Khi nào nên mua máy lạnh cũ Inverter tại Phú Quốc?",
        body: "Thời tiết Phú Quốc nắng nóng quanh năm, nhiều gia đình và phòng trọ bật điều hòa từ 8–12 tiếng mỗi ngày (nhất là ban đêm). Trong trường hợp này, máy lạnh cũ Inverter (Daikin, Panasonic, LG) tiết kiệm từ 30%–45% tiền điện hàng tháng, máy chạy êm và ít gây khô họng.",
      },
      {
        heading: "Khi nào máy lạnh thường (Mono) lại hợp lý hơn?",
        body: "Nếu bạn lắp cho phòng ăn, phòng làm việc chỉ bật 2–3 tiếng/ngày hoặc cần làm lạnh cực nhanh cho không gian hay mở cửa, máy thường giá mua ban đầu mềm hơn và chi phí sửa chữa bo mạch về sau cũng rẻ hơn.",
      },
      {
        heading: "Cách chọn công suất máy lạnh cũ chuẩn theo diện tích phòng",
        body: "Chọn thiếu công suất khiến máy chạy liên tục vừa tốn điện vừa nhanh hỏng block:",
        bullets: [
          "Phòng dưới 15 m² (phòng trọ, phòng ngủ nhỏ): chọn máy lạnh cũ 1 HP (9.000 BTU)",
          "Phòng từ 15 – 20 m² (phòng ngủ lớn, phòng khách nhỏ): chọn máy lạnh cũ 1.5 HP (12.000 BTU)",
          "Phòng từ 20 – 30 m² (quán ăn nhỏ, phòng khách rộng): chọn máy lạnh cũ 2 HP (18.000 BTU)",
        ],
      },
      {
        heading: "Kiểm tra gì trước khi chốt mua máy lạnh cũ?",
        body: "Hãy xem kỹ dàn tản nhiệt nhôm/đồng có bị dập lá nhôm hay ăn mòn muối biển không, hỏi rõ giá bán đã gồm ống đồng – dây điện – công lắp đặt chưa để chủ động tổng chi phí.",
      },
    ],
    faqs: [
      [
        "Máy lạnh cũ Inverter dùng ở Phú Quốc có dễ hỏng bo mạch không?",
        "Nếu lắp đặt đúng kỹ thuật, có aptomat riêng và vệ sinh định kỳ 4–6 tháng/lần thì máy Inverter của Daikin, Panasonic chạy rất bền nhiều năm.",
      ],
      [
        "Giá máy lạnh cũ 1HP Inverter tại Phú Quốc khoảng bao nhiêu?",
        "Các mẫu tuyển chọn độ mới 90%–95% thường dao động từ 3.500.000 ₫ đến 4.900.000 ₫ tùy hãng và đời máy.",
      ],
    ],
    action: [
      "Xem máy lạnh cũ đang bán",
      "/san-pham?category=" + encodeURIComponent("Máy lạnh cũ"),
    ],
    relatedSlugs: [
      "thu-mua-may-lanh-cu-phu-quoc-gia-cao",
      "bang-gia-ban-va-thu-mua-do-cu-phu-quoc",
      "cach-bao-quan-may-lanh-tu-lanh-cu-vung-bien-phu-quoc",
    ],
  },
  {
    slug: "mua-may-giat-cu-phu-quoc-cho-gia-dinh-phong-tro",
    category: "Kinh nghiệm mua",
    keyword: "mua máy giặt cũ Phú Quốc",
    image: "/washer.webp",
    imageAlt: "Hướng dẫn mua máy giặt cũ Phú Quốc cho gia đình và phòng trọ",
    date: "12/12/2026",
    title:
      "Mua máy giặt cũ Phú Quốc cho gia đình & phòng trọ: Chọn cửa trên hay cửa trước?",
    summary:
      "Hướng dẫn chọn mua máy giặt cũ Phú Quốc phù hợp ngân sách: so sánh máy cửa trên gọn rẻ và máy cửa trước Inverter vắt khô, kèm mẹo kiểm tra lồng giặt.",
    sections: [
      {
        heading:
          "Phòng trọ & ngân sách tiết kiệm: Chọn máy giặt cửa trên 7kg–8kg",
        body: "Với người đi làm hoặc sinh viên thuê trọ tại Dương Đông, An Thới, máy giặt cửa trên (Toshiba, Aqua, Sharp) giá chỉ khoảng 1.800.000 ₫ – 2.400.000 ₫ là lựa chọn tối ưu: kích thước gọn, ít kén chỗ đặt, dễ thêm đồ giữa chừng và phụ tùng thay thế sẵn.",
      },
      {
        heading:
          "Gia đình 3–5 người & mùa mưa Phú Quốc: Chọn máy cửa trước Inverter",
        body: "Mùa mưa Phú Quốc độ ẩm cao khiến quần áo lâu khô. Máy giặt cửa trước 8.5kg – 10kg (LG, Electrolux, Samsung) có tốc độ vắt cao giúp đồ ráo nước nhanh hơn hẳn, giặt sạch và ít làm xoắn rách quần áo.",
      },
      {
        heading: "4 bước test máy giặt cũ chuẩn trước khi nhận hàng",
        body: "Khi đến xem máy tại cửa hàng, bạn nên kiểm tra nhanh các mục sau:",
        bullets: [
          "Dùng tay xoay lồng giặt xem có mượt không, lắng nghe tiếng ổ bi (bạc đạn)",
          "Kiểm tra gioăng cao su cửa (với máy cửa trước) xem có bị rách hay mốc cứng không",
          "Thử chế độ cấp nước, xả nước và chạy thử chu trình vắt 2–3 phút",
          "Xác nhận đầy đủ ống cấp nước, ống xả và chân kê nếu nền nhà tắm hay ẩm ướt",
        ],
      },
    ],
    faqs: [
      [
        "Mua máy giặt cũ có sẵn dây cấp nước và ống xả không?",
        "Các mẫu máy giặt cũ tại Thu mua đồ cũ Trần Thảo đều ghi rõ phụ kiện đi kèm ngay trên trang chi tiết sản phẩm.",
      ],
      [
        "Phòng trọ áp lực nước yếu có dùng được máy giặt cửa trước cũ không?",
        "Nếu nước quá yếu nên chọn máy cửa trên hoặc lắp thêm bơm tăng áp mini để máy cấp nước ổn định không báo lỗi.",
      ],
    ],
    action: [
      "Xem máy giặt cũ đang bán",
      "/san-pham?category=" + encodeURIComponent("Máy giặt cũ"),
    ],
    relatedSlugs: [
      "thu-mua-may-giat-cu-phu-quoc-tan-nha",
      "bang-gia-ban-va-thu-mua-do-cu-phu-quoc",
      "cach-bao-quan-may-lanh-tu-lanh-cu-vung-bien-phu-quoc",
    ],
  },
  {
    slug: "chon-mua-do-gia-dung-noi-that-cu-phu-quoc",
    category: "Kinh nghiệm mua",
    keyword: "mua đồ gia dụng nội thất cũ Phú Quốc",
    image: "/tip2.webp",
    imageAlt:
      "Cách chọn mua đồ gia dụng và nội thất cũ chất lượng tại Phú Quốc",
    date: "08/12/2026",
    title: "Cách chọn mua đồ gia dụng, nội thất cũ Phú Quốc bền đẹp, vừa nhà",
    summary:
      "Bí quyết mua đồ gia dụng và nội thất cũ Phú Quốc (bàn ghế gỗ, sofa, bếp từ, kệ tủ) vừa không gian, khung chắc chắn và tối ưu chi phí vận chuyển.",
    sections: [
      {
        heading:
          "Đo kích thước phòng và lối đi trước khi chọn bàn ghế, sofa cũ",
        body: "Nhiều khách mua bàn ăn hoặc sofa cũ về nhưng lại bị vướng cửa phòng trọ hoặc cầu thang hẹp. Hãy đo trước chiều rộng cửa ra vào, hành lang và chừa khoảng kéo ghế tối thiểu 60–70 cm để sinh hoạt thoải mái.",
      },
      {
        heading: "Cách kiểm tra nội thất gỗ và ghế bọc vải đã qua sử dụng",
        body: "Đồ nội thất gỗ cũ nếu chọn kỹ thường rất chắc chắn và có giá rẻ hơn một nửa so với hàng mới:",
        bullets: [
          "Lắc nhẹ khung bàn, chân ghế để kiểm tra độ vững, xem các mối nối ốc vít có lỏng không",
          "Soi kỹ mặt dưới gỗ xem có dấu hiệu ẩm mốc hay mối mọt không",
          "Với ghế sofa bọc vải, kiểm tra độ đàn hồi của đệm ngồi và ưu tiên loại tháo vỏ giặt được",
        ],
      },
      {
        heading:
          "Kiểm tra đồ gia dụng điện (bếp từ, lò vi sóng, TV) trước khi chốt",
        body: "Luôn cắm điện thử trực tiếp tại cửa hàng: bếp từ phải nhận nồi nhanh và quạt tản nhiệt chạy đều; Smart TV kiểm tra kỹ màn hình không bị sọc kẻ, điểm chết và thử bắt Wi-Fi vào YouTube mượt mà.",
      },
    ],
    faqs: [
      [
        "Cửa hàng có bán lẻ từng món như 1 cái ghế sofa hay 1 bếp từ không?",
        "Có. Bạn có thể mua lẻ từng món hoặc gom nhiều món cùng lúc để tiết kiệm phí giao hàng một chuyến.",
      ],
      [
        "Tôi muốn giữ trước món nội thất để chiều ghé xem có được không?",
        "Bạn thêm món vào giỏ hàng rồi bấm Thanh toán Zalo hoặc gọi 0982.631.746 để cửa hàng xác nhận còn hàng và giữ món giúp bạn.",
      ],
    ],
    action: [
      "Xem bàn ghế & nội thất cũ",
      "/san-pham?category=" + encodeURIComponent("Bàn ghế & Sofa cũ"),
    ],
    relatedSlugs: [
      "bang-gia-ban-va-thu-mua-do-cu-phu-quoc",
      "thanh-ly-do-cu-quan-an-homestay-phu-quoc",
      "kinh-nghiem-mua-tu-lanh-cu-phu-quoc",
    ],
  },
  {
    slug: "cach-bao-quan-may-lanh-tu-lanh-cu-vung-bien-phu-quoc",
    category: "Bảo quản",
    keyword: "bảo quản đồ điện lạnh Phú Quốc",
    image: "/tip3.webp",
    imageAlt:
      "Cách bảo quản máy lạnh tủ lạnh máy giặt cũ tại vùng biển Phú Quốc",
    date: "03/12/2026",
    title:
      "Cách bảo quản máy lạnh, tủ lạnh, máy giặt cũ bền lâu tại vùng biển Phú Quốc",
    summary:
      "Khí hậu biển Phú Quốc nhiều hơi muối dễ làm rỉ vỏ và ăn mòn dàn lạnh. Áp dụng 4 mẹo bảo quản đơn giản giúp đồ điện lạnh cũ chạy êm, tiết kiệm điện nhiều năm.",
    sections: [
      {
        heading: "Vì sao đồ điện lạnh ở Phú Quốc nhanh xuống cấp hơn đất liền?",
        body: "Sống gần biển (Dương Đông, An Thới, Bãi Trường, Hàm Ninh), không khí có độ ẩm cao kèm hơi muối mặn. Nếu đặt máy sát nền ẩm hoặc ít vệ sinh, dàn tản nhiệt máy lạnh và chân vỏ máy giặt rất dễ bị oxy hóa, rỉ sét và làm giảm tuổi thọ bo mạch.",
      },
      {
        heading: "1. Vệ sinh lưới lọc máy lạnh 1–2 tháng/lần",
        body: "Bụi mịn kết hợp ẩm biển bám dày trên lưới lọc khiến máy lạnh yếu lạnh và tốn điện hơn 20%–30%. Bạn có thể tự tháo lưới lọc rửa nước sạch mỗi tháng và gọi vệ sinh tổng thể dàn nóng – dàn lạnh mỗi 4–6 tháng.",
      },
      {
        heading: "2. Kê chân đế cao cho máy giặt và tủ lạnh",
        body: "Một bộ chân đế nhựa/inox giá rất rẻ nhưng giúp bảo vệ phần gầm máy khỏi nước đọng và hơi ẩm cực kỳ hiệu quả:",
        bullets: [
          "Đặt máy giặt nơi có mái che, thoáng gió, tránh tạt nước trực tiếp vào bảng điều khiển",
          "Lau khô gioăng cửa máy giặt sau khi giặt xong để tránh mốc đen",
          "Không kê tủ lạnh sát tường ẩm hay cạnh bếp gas nóng",
        ],
      },
      {
        heading: "3. Dùng nguồn điện ổn định cho thiết bị công suất lớn",
        body: "Nên lắp aptomat (CB) riêng cho máy lạnh và cắm tủ lạnh trực tiếp vào ổ cắm chắc chắn (tránh cắm chung nhiều thiết bị công suất cao trên ổ nối mỏng) để bảo vệ bo mạch Inverter hoạt động bền bỉ.",
      },
    ],
    faqs: [
      [
        "Bao lâu nên vệ sinh máy lạnh một lần tại Phú Quốc?",
        "Với hộ gia đình dùng hàng ngày, nên rửa lưới lọc mỗi 1–2 tháng và vệ sinh tổng thể định kỳ 4–6 tháng/lần.",
      ],
      [
        "Nếu máy cũ dùng lâu muốn đổi máy mới hơn thì cửa hàng có thu lại không?",
        "Có. Thu mua đồ cũ Trần Thảo nhận thu mua lại tận nhà tại Phú Quốc khi bạn có nhu cầu nâng cấp.",
      ],
    ],
    action: ["Xem đồ cũ đang bán tại cửa hàng", "/san-pham"],
    relatedSlugs: [
      "kinh-nghiem-mua-tu-lanh-cu-phu-quoc",
      "mua-may-lanh-cu-phu-quoc-nen-chon-inverter-hay-thuong",
      "mua-may-giat-cu-phu-quoc-cho-gia-dinh-phong-tro",
    ],
  },
];
