import { address, displayPhone } from "../contact.ts";

export const slides = [
  {
    title: "Mua bán & Thu mua đồ cũ uy tín tại Phú Quốc",
    description:
      "Điện lạnh, nội thất, gia dụng và điện tử đã qua sử dụng. Xem ảnh thật, giá công khai, kiểm tra trực tiếp trước khi mua.",
    action: "Xem hàng thanh lý",
    path: "/san-pham",
    image: "/banner.webp",
  },
  {
    title: "Thu mua đồ cũ tận nơi – Báo giá nhanh qua Zalo",
    description:
      "Nhận thu mua trọn gói nhà ở, phòng trọ, quán ăn, khách sạn và homestay trên toàn đảo Phú Quốc.",
    action: "Gửi đồ cần thanh lý",
    path: "/thu-mua",
    image: "/repair.webp",
  },
  {
    title: "Hàng điện lạnh, gia dụng chọn lọc độ mới cao",
    description:
      "Tủ lạnh, máy giặt, máy lạnh Inverter được kiểm tra kỹ hoạt động trước khi giao tới tay khách hàng.",
    action: "Xem tủ lạnh cũ",
    path: "/san-pham?category=" + encodeURIComponent("Tủ lạnh cũ"),
    image: "/fridge.webp",
  },
] as const;

export const serviceCards = [
  {
    title: "Thu Mua & Bán Tủ Lạnh Cũ",
    image: "/fridge.webp",
    path: "/san-pham?category=" + encodeURIComponent("Tủ lạnh cũ"),
    summary:
      "Chuyên thu mua lại tủ lạnh cũ, tủ đông, tủ mát các hãng Panasonic, Aqua, Toshiba, Samsung tận nhà tại Phú Quốc.",
    points: [
      "Thu mua tủ lạnh cũ giá cao, báo giá qua Zalo",
      "Bán tủ lạnh cũ độ mới 90%–95%, test lạnh trực tiếp",
      "Hỗ trợ vận chuyển tận nơi toàn đảo Phú Quốc",
    ],
  },
  {
    title: "Thu Mua & Bán Máy Giặt Cũ",
    image: "/washer.webp",
    path: "/san-pham?category=" + encodeURIComponent("Máy giặt cũ"),
    summary:
      "Thu mua và thanh lý máy giặt cửa trước, cửa trên từ 7kg – 12kg của LG, Electrolux, Samsung, Toshiba, Aqua.",
    points: [
      "Thu mua máy giặt cũ tận nơi, tự lo bốc xếp",
      "Bán máy giặt cũ kèm đủ ống cấp, ống xả theo máy",
      "Thử chế độ giặt – vắt êm ái trước khi nhận",
    ],
  },
  {
    title: "Thu Mua & Bán Máy Lạnh Cũ",
    image: "/repair.webp",
    path: "/san-pham?category=" + encodeURIComponent("Máy lạnh cũ"),
    summary:
      "Thu mua máy lạnh cũ 1HP – 2HP Daikin, Panasonic, LG và cung cấp máy lạnh Inverter tiết kiệm điện.",
    points: [
      "Hỗ trợ tháo dỡ máy lạnh gọn gàng tại nhà",
      "Báo giá thu mua minh bạch trước khi tháo máy",
      "Tư vấn công suất máy phù hợp diện tích phòng",
    ],
  },
  {
    title: "Thu Mua & Bán Đồ Gia Dụng Cũ",
    image: "/tip3.webp",
    path: "/san-pham?category=" + encodeURIComponent("Đồ gia dụng"),
    summary:
      "Thu mua lại bếp từ, lò vi sóng, nồi cơm, quạt, máy lọc nước và đồ dùng sinh hoạt gia đình còn tốt.",
    points: [
      "Nhận mua từ món lẻ đến trọn bộ đồ phòng trọ",
      "Kiểm tra nguồn điện, hoạt động an toàn trước khi bán",
      "Xem giá niêm yết theo từng món",
    ],
  },
  {
    title: "Thu Mua & Bán Nội Thất, Bàn Ghế Cũ",
    image: "/chair.webp",
    path: "/san-pham?category=" + encodeURIComponent("Bàn ghế & Sofa cũ"),
    summary:
      "Bàn ghế gỗ, sofa, giường tủ, quầy kệ gia đình, quán ăn, quán cà phê và homestay tại Phú Quốc.",
    points: [
      "Khung gỗ chắc chắn, vệ sinh sạch sẽ",
      "Hỗ trợ tháo lắp, vận chuyển linh hoạt",
      "Nhận thanh lý số lượng lớn trọn gói",
    ],
  },
  {
    title: "Thu Mua Tivi, Điện Tử & Thanh Lý Trọn Gói",
    image: "/tv.webp",
    path: "/san-pham?category=" + encodeURIComponent("Tivi & Điện tử"),
    summary:
      "Thu mua Smart TV, loa, thiết bị điện tử và nhận thanh lý trọn gói nhà hàng, quán ăn, khách sạn, homestay.",
    points: [
      "Có mặt khảo sát nhanh tại Dương Đông, An Thới...",
      "Thỏa thuận giá rõ ràng, thanh toán một lần",
      "Tự lo bốc xếp và vận chuyển sạch sẽ",
    ],
  },
] as const;

export const priceGuideRows = [
  {
    category: "Tủ lạnh cũ",
    item: "Tủ lạnh 150L – 250L (Panasonic, Aqua, Toshiba...)",
    sellRange: "1.800.000 ₫ – 3.500.000 ₫",
    buyRange: "Định giá theo đời máy & độ mới",
  },
  {
    category: "Máy giặt cũ",
    item: "Máy giặt cửa trên / cửa trước 7kg – 10kg (LG, Toshiba...)",
    sellRange: "1.800.000 ₫ – 3.800.000 ₫",
    buyRange: "Thu mua tận nhà, tự tháo lắp",
  },
  {
    category: "Máy lạnh cũ",
    item: "Máy lạnh Inverter 1HP – 2HP (Daikin, Panasonic, LG...)",
    sellRange: "3.500.000 ₫ – 6.500.000 ₫",
    buyRange: "Hỗ trợ tháo dỡ gọn gàng tại chỗ",
  },
  {
    category: "Tủ đông - Tủ mát cũ",
    item: "Tủ đông Sanaky, Alaska, tủ mát trưng bày quán ăn",
    sellRange: "2.800.000 ₫ – 5.500.000 ₫",
    buyRange: "Thu mua tận quán, thanh toán 1 lần",
  },
  {
    category: "Đồ gia dụng",
    item: "Bếp từ, lò vi sóng, quạt, đồ dùng phòng trọ & gia đình",
    sellRange: "300.000 ₫ – 1.800.000 ₫",
    buyRange: "Mua lẻ hoặc gom trọn bộ phòng",
  },
  {
    category: "Bàn ghế & Sofa cũ",
    item: "Sofa, bàn ăn, bàn ghế quán ăn / cà phê / homestay",
    sellRange: "500.000 ₫ – 3.500.000 ₫",
    buyRange: "Báo giá nhanh khi gửi ảnh Zalo",
  },
  {
    category: "Giường - Tủ quần áo cũ",
    item: "Giường gỗ, tủ quần áo 2–3 cánh, kệ tivi gia đình",
    sellRange: "1.000.000 ₫ – 3.200.000 ₫",
    buyRange: "Hỗ trợ tháo lắp, vận chuyển tận nhà",
  },
  {
    category: "Tivi & Điện tử",
    item: "Smart TV 32–55 inch, loa và thiết bị gia đình",
    sellRange: "1.500.000 ₫ – 4.500.000 ₫",
    buyRange: "Kiểm tra thực tế, thanh toán ngay",
  },
  {
    category: "Đồ quán ăn & Nhà hàng",
    item: "Bàn ghế inox, bếp công nghiệp, quầy kệ thanh lý",
    sellRange: "Theo lô hoặc bán lẻ từng món",
    buyRange: "Khảo sát trong ngày, gom trọn gói",
  },
  {
    category: "Đồ khách sạn & Homestay",
    item: "Tủ lạnh mini, giường nệm, nội thất phòng nghỉ",
    sellRange: "Từ 800.000 ₫ / món trở lên",
    buyRange: "Thu mua trọn gói toàn bộ phòng",
  },
] as const;

export const advantages = [
  {
    title: "Kiểm tra kỹ từng sản phẩm",
    body: "Mỗi món điện lạnh, gia dụng, nội thất đều được kiểm tra tình trạng thực tế và ghi rõ độ mới trước khi đăng bán.",
    image: "/tip0.webp",
  },
  {
    title: "Giá cả công khai, minh bạch",
    body: "Niêm yết giá bán rõ ràng trên website. Thu mua định giá sát tình trạng thực tế, không ép giá khách hàng.",
    image: "/tip1.webp",
  },
  {
    title: "Phục vụ nhanh toàn đảo Phú Quốc",
    body: "Hỗ trợ xem hàng trực tiếp, giao nhận và thu mua tận nơi tại Dương Đông, An Thới, Cửa Lấp, Hàm Ninh, Gành Dầu.",
    image: "/tip2.webp",
  },
] as const;

export const processSteps = [
  {
    step: "1. Tiếp nhận yêu cầu",
    body: `Khách chọn món trên web hoặc gửi ảnh đồ cần thanh lý qua Zalo / Hotline ${displayPhone}.`,
  },
  {
    step: "2. Tư vấn & Báo giá",
    body: "Cửa hàng xác nhận tình trạng còn hàng, báo giá công khai hoặc định giá sơ bộ nhanh chóng.",
  },
  {
    step: "3. Xem hàng / Thu mua tận nơi",
    body: "Khách ghé cửa hàng kiểm tra trực tiếp hoặc nhân viên đến tận nhà xem đồ tại Phú Quốc.",
  },
  {
    step: "4. Bàn giao & Hỗ trợ",
    body: "Chốt giá minh bạch, hỗ trợ giao nhận – lắp đặt và đồng hành hỗ trợ khách sau mua bán.",
  },
] as const;

export const whyUsPoints = [
  `Địa chỉ rõ ràng tại ${address} — khách đến xem đồ trực tiếp thoải mái.`,
  "Xem ảnh, độ mới và mô tả tình trạng trên từng trang sản phẩm.",
  "So sánh giá từng món với tình trạng, phụ kiện và chi phí giao nhận.",
  "Thu mua đa dạng từ 1 món lẻ đến thanh lý trọn gói quán ăn, khách sạn.",
  "Gọi hoặc nhắn Zalo để xác nhận giờ mở cửa và đặt lịch xem đồ.",
  "Thống nhất rõ chi phí vận chuyển và tháo lắp trước khi giao nhận.",
] as const;

export const serviceAreas = [
  "Phường Dương Đông",
  "Phường An Thới",
  "Xã Cửa Dương – Cây Thông Ngoài",
  "Xã Dương Tơ – Cửa Lấp",
  "Xã Hàm Ninh – Bãi Vòng",
  "Xã Cửa Cạn – Gành Dầu – Bãi Thơm",
] as const;

export const faqs = [
  [
    "Tôi có thể đến xem đồ trực tiếp tại Phú Quốc không?",
    `Có. Bạn nên gọi hoặc nhắn Zalo ${displayPhone} để xác nhận món còn hàng trước khi ghé ${address}.`,
  ],
  [
    "Giá và tình trạng đồ cũ trên web có minh bạch không?",
    "Mỗi món đều ghi rõ giá bán, phần trăm độ mới, trạng thái còn hàng hay giữ chỗ và khu vực để bạn tham khảo trước khi hẹn xem.",
  ],
  [
    "Muốn thanh lý đồ cũ tại Phú Quốc thì gửi thông tin thế nào?",
    "Bạn chỉ cần chụp ảnh món đồ, nêu tình trạng sử dụng và khu vực rồi gửi qua mục Thu mua hoặc nhắn Zalo. Cửa hàng sẽ liên hệ hẹn xem và định giá.",
  ],
  [
    "Đặt hàng trên web xong sẽ xác nhận như thế nào?",
    "Bạn thêm món vào giỏ hàng rồi bấm Thanh toán — hệ thống sẽ sao chép sẵn tin nhắn chi tiết giỏ hàng và mở Zalo để bạn dán gửi thẳng cho chủ cửa hàng.",
  ],
] as const;

export const processFaqs = [
  ...faqs,
  [
    "Chi phí vận chuyển và tháo lắp tính như thế nào?",
    "Tùy loại đồ, khoảng cách khu vực tại Phú Quốc và điều kiện tháo lắp (ví dụ máy lạnh hoặc tủ lớn ở lầu cao), cửa hàng sẽ báo rõ và thống nhất với bạn trước khi giao nhận.",
  ],
  [
    "Tôi muốn thanh lý nhiều món cho quán ăn hoặc homestay thì làm sao?",
    `Bạn chụp ảnh tổng thể và danh sách các món chính gửi qua Zalo ${displayPhone} hoặc mục Thu mua để cửa hàng trao đổi và hẹn lịch xem trực tiếp tại chỗ.`,
  ],
] as const;
