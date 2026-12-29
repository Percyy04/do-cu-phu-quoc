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
    title: "Bảng giá bán & thu mua đồ cũ Phú Quốc 2026 (Máy lạnh, Tủ lạnh, Máy giặt)",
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
    imageAlt: "Dịch vụ thu mua máy lạnh cũ Phú Quốc tận nơi giá cao",
    date: "26/12/2026",
    title: "Thu mua máy lạnh cũ Phú Quốc tận nhà – Tháo dỡ gọn, báo giá nhanh",
    summary:
      "Cần bán thanh lý điều hòa? Dịch vụ thu mua máy lạnh cũ Phú Quốc tận nơi tại Dương Đông, An Thới, Bãi Trường. Hỗ trợ tháo lắp gọn gàng, thanh toán liền tay.",
    sections: [
      {
        heading: "Nhận thu mua những dòng máy lạnh cũ nào tại Phú Quốc?",
        body: "Thu mua đồ cũ Trần Thảo nhận mua hầu hết các dòng máy lạnh dân dụng và thương mại đang sử dụng tại hộ gia đình, nhà nghỉ, khách sạn và văn phòng trên đảo Phú Quốc:",
        bullets: [
          "Máy lạnh treo tường 1HP, 1.5HP, 2HP dòng Inverter và Mono (Daikin, Panasonic, LG, Samsung, Aqua, Toshiba, Casper)",
          "Máy lạnh tủ đứng, máy lạnh âm trần quán cà phê, nhà hàng trả mặt bằng",
          "Máy lạnh còn chạy tốt, máy dư công suất cần đổi máy mới hoặc máy hư nhẹ cần thanh lý",
        ],
      },
      {
        heading: "Quy trình thu mua máy lạnh cũ tận nơi trong ngày",
        body: "Khách hàng tại Phú Quốc không cần tự tìm thợ tháo máy trước — đội ngũ của cửa hàng sẽ trực tiếp xử lý trọn gói:",
        bullets: [
          "Bước 1: Chụp ảnh dàn lạnh, dàn nóng và tem công suất gửi qua Zalo 0982.631.746",
          "Bước 2: Nhận khung giá thu mua minh bạch theo hãng và tình trạng máy",
          "Bước 3: Hẹn giờ đến tận nhà kiểm tra, khóa gas, tháo dỡ an toàn không làm bẩn tường",
          "Bước 4: Thanh toán 100% tiền mặt hoặc chuyển khoản ngay trước khi vận chuyển đi",
        ],
      },
      {
        heading: "Khu vực hỗ trợ thu mua máy lạnh cũ tại Phú Quốc",
        body: "Chúng tôi có mặt nhanh trong ngày tại Phường Dương Đông, Phường An Thới, Cây Thông Ngoài, Cửa Lấp, Bãi Trường, Hàm Ninh, Cửa Cạn và Gành Dầu. Với khách sạn hoặc nhà trọ thanh lý từ 3 bộ trở lên, cửa hàng ưu tiên lịch tháo dỡ linh hoạt cả cuối tuần.",
      },
      {
        heading: "Mẹo để bán máy lạnh cũ tại Phú Quốc được giá tốt hơn",
        body: "Trước khi hẹn thợ qua xem, bạn nên giữ lại remote zin, bật cho máy chạy thử vài phút để kiểm tra độ lạnh và không tự ý cắt ống đồng nếu chưa cần thiết. Máy còn đủ dàn nóng – dàn lạnh đồng bộ luôn được định giá cao nhất.",
      },
    ],
    faqs: [
      [
        "Máy lạnh bị xì gas hoặc không lạnh nữa cửa hàng có thu mua không?",
        "Có. Cửa hàng vẫn thu mua máy lạnh lỗi nhẹ hoặc xì gas tùy tình trạng bo mạch và máy nén (block).",
      ],
      [
        "Cửa hàng có tự tháo máy lạnh trên lầu cao không?",
        "Có, cửa hàng tự lo phần tháo dỡ và vận chuyển. Bạn chỉ cần báo trước vị trí dàn nóng để thợ chuẩn bị thang và đồ nghề phù hợp.",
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
    imageAlt: "Thu mua tủ lạnh cũ Phú Quốc giá tốt tại nhà",
    date: "24/12/2026",
    title: "Thu mua tủ lạnh cũ Phú Quốc tận nơi – Mua cả tủ đông, tủ mát quán ăn",
    summary:
      "Dịch vụ thu mua tủ lạnh cũ Phú Quốc tận nhà, mua lại tủ lạnh gia đình, tủ đông, tủ mát trưng bày quán ăn. Báo giá nhanh qua Zalo, tự lo vận chuyển.",
    sections: [
      {
        heading: "Các loại tủ lạnh, tủ đông, tủ mát được thu mua tại Phú Quốc",
        body: "Người dân chuyển nhà, đổi tủ dung tích lớn hơn hoặc quán ăn sang mặt bằng tại Phú Quốc có thể thanh lý nhanh các dòng tủ sau:",
        bullets: [
          "Tủ lạnh mini 90L – 120L dùng cho phòng trọ, homestay, khách sạn",
          "Tủ lạnh gia đình 2 cánh 150L – 350L (Panasonic, Aqua, Toshiba, Samsung, Sharp, LG)",
          "Tủ lạnh Side-by-Side, tủ ngăn đá dưới đời mới Inverter",
          "Tủ đông 1 ngăn / 2 ngăn (Sanaky, Alaska, Darling) và tủ mát cánh kính quán nước, tạp hóa",
        ],
      },
      {
        heading: "Vì sao dân Phú Quốc ưu tiên gọi cửa hàng thu mua tận nhà?",
        body: "Tủ lạnh và tủ đông khá cồng kềnh, khó tự chở bằng xe máy. Khi gọi Thu mua đồ cũ Trần Thảo, bạn không phải tốn tiền thuê xe ba gác hay lo khiêng vác nặng nhọc — cửa hàng kiểm tra xong là tự bốc xếp và thanh toán dứt điểm tại chỗ.",
      },
      {
        heading: "Cách chụp ảnh gửi Zalo để được định giá chính xác nhất",
        body: "Để tránh chênh lệch giá khi nhân viên qua xem thực tế, bạn nên gửi kèm 3 thông tin ngắn gọn:",
        bullets: [
          "Ảnh mặt trước tủ và ảnh mở cửa bên trong (khay kính, ngăn đá, gioăng cao su)",
          "Ảnh tem thông số dán bên hông hoặc trong ngăn mát (ghi dung tích lít và model)",
          "Tình trạng thực tế: tủ đang cắm điện lạnh bình thường hay để kho lâu ngày",
        ],
      },
    ],
    faqs: [
      [
        "Tôi ở An Thới hoặc Gành Dầu có được thu mua tủ lạnh tận nơi không?",
        "Có. Cửa hàng phục vụ toàn đảo Phú Quốc, chỉ cần gửi ảnh và vị trí qua Zalo để hẹn khung giờ thuận tiện.",
      ],
      [
        "Tủ lạnh mất một khay nhựa bên trong có bán lại được không?",
        "Vẫn thu mua bình thường, cửa hàng chỉ trừ nhẹ phần phụ kiện thiếu theo đúng thực tế.",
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
    imageAlt: "Thu mua máy giặt cũ Phú Quốc cửa trước và cửa trên tận nhà",
    date: "22/12/2026",
    title: "Thu mua máy giặt cũ Phú Quốc tận nhà – Cửa trước, cửa trên giá hợp lý",
    summary:
      "Cần thanh lý máy giặt cũ tại Phú Quốc? Thu mua đồ cũ Trần Thảo nhận mua máy giặt cửa trên, cửa trước 7kg–12kg tận nơi, tháo ống gọn gàng, thanh toán ngay.",
    sections: [
      {
        heading: "Nhận thu mua máy giặt cũ gia đình và tiệm giặt ủi Phú Quốc",
        body: "Tại Phú Quốc, nhu cầu nâng cấp từ máy giặt cửa trên sang máy giặt cửa trước Inverter hoặc thanh lý máy phòng trọ rất phổ biến. Cửa hàng nhận thu mua đa dạng các dòng máy:",
        bullets: [
          "Máy giặt cửa trên (lồng đứng) 7kg – 11kg của Toshiba, Aqua, Sanyo, Panasonic, Sharp",
          "Máy giặt cửa trước (lồng ngang) Inverter 8kg – 12kg của LG, Electrolux, Samsung",
          "Máy sấy quần áo thông hơi, ngưng tụ của gia đình và homestay",
        ],
      },
      {
        heading: "Kiểm tra gì khi định giá máy giặt cũ?",
        body: "Khi đến tận nhà kiểm tra tại Dương Đông hay các xã lân cận, cửa hàng đánh giá công khai dựa trên 4 điểm chính để hai bên dễ thống nhất:",
        bullets: [
          "Bo mạch và phím bấm còn nhạy, không báo lỗi cấp/xả nước",
          "Chế độ vắt chạy êm, lồng giặt không rung lắc mạnh hay kêu bạc đạn lớn",
          "Vỏ ngoài và chân đế chưa bị mục gỉ nặng do ẩm hoặc hơi muối biển",
          "Còn đầy đủ ống cấp nước và ống xả kèm theo máy",
        ],
      },
      {
        heading: "Gửi ảnh báo giá nhanh – Dọn máy sạch sẽ trong 1 lần hẹn",
        body: "Bạn chỉ cần gửi ảnh máy giặt và khu vực ở Phú Quốc qua mục Thu mua trên website hoặc Zalo 0982.631.746. Sau khi chốt giá, nhân viên sẽ khóa van nước, tháo ống gọn gàng và thanh toán ngay tại nhà.",
      },
    ],
    faqs: [
      [
        "Máy giặt cũ bị rỉ nhẹ phần chân vỏ có thu mua không?",
        "Có. Do khí hậu biển Phú Quốc nên vỏ máy hay bị ố nhẹ, miễn lồng giặt và bo mạch còn tốt cửa hàng vẫn thu mua giá hợp lý.",
      ],
      [
        "Có đổi máy giặt cũ lấy máy giặt dung tích lớn hơn không?",
        "Có. Bạn có thể chọn mẫu đang bán tại cửa hàng rồi bù phần chênh lệch sau khi định giá máy cũ.",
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
    title: "Thanh lý đồ cũ quán ăn, nhà hàng, homestay Phú Quốc trọn gói trong ngày",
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
    title: "Kinh nghiệm mua tủ lạnh cũ Phú Quốc bền đẹp: 5 điểm nhất định phải kiểm tra",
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
    title: "Mua máy lạnh cũ Phú Quốc: Nên chọn Inverter hay máy thường để tiết kiệm điện?",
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
    title: "Mua máy giặt cũ Phú Quốc cho gia đình & phòng trọ: Chọn cửa trên hay cửa trước?",
    summary:
      "Hướng dẫn chọn mua máy giặt cũ Phú Quốc phù hợp ngân sách: so sánh máy cửa trên gọn rẻ và máy cửa trước Inverter vắt khô, kèm mẹo kiểm tra lồng giặt.",
    sections: [
      {
        heading: "Phòng trọ & ngân sách tiết kiệm: Chọn máy giặt cửa trên 7kg–8kg",
        body: "Với người đi làm hoặc sinh viên thuê trọ tại Dương Đông, An Thới, máy giặt cửa trên (Toshiba, Aqua, Sharp) giá chỉ khoảng 1.800.000 ₫ – 2.400.000 ₫ là lựa chọn tối ưu: kích thước gọn, ít kén chỗ đặt, dễ thêm đồ giữa chừng và phụ tùng thay thế sẵn.",
      },
      {
        heading: "Gia đình 3–5 người & mùa mưa Phú Quốc: Chọn máy cửa trước Inverter",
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
    imageAlt: "Cách chọn mua đồ gia dụng và nội thất cũ chất lượng tại Phú Quốc",
    date: "08/12/2026",
    title: "Cách chọn mua đồ gia dụng, nội thất cũ Phú Quốc bền đẹp, vừa nhà",
    summary:
      "Bí quyết mua đồ gia dụng và nội thất cũ Phú Quốc (bàn ghế gỗ, sofa, bếp từ, kệ tủ) vừa không gian, khung chắc chắn và tối ưu chi phí vận chuyển.",
    sections: [
      {
        heading: "Đo kích thước phòng và lối đi trước khi chọn bàn ghế, sofa cũ",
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
        heading: "Kiểm tra đồ gia dụng điện (bếp từ, lò vi sóng, TV) trước khi chốt",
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
    imageAlt: "Cách bảo quản máy lạnh tủ lạnh máy giặt cũ tại vùng biển Phú Quốc",
    date: "03/12/2026",
    title: "Cách bảo quản máy lạnh, tủ lạnh, máy giặt cũ bền lâu tại vùng biển Phú Quốc",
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
