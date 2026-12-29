export const articles = [
  {
    slug: "kiem-tra-tu-lanh-cu",
    category: "Kinh nghiệm mua",
    title: "Mua tủ lạnh cũ cần kiểm tra gì?",
    summary:
      "Một vài điểm cần xem trước khi hẹn nhận tủ, từ gioăng cửa đến kích thước và chi phí vận chuyển.",
    sections: [
      [
        "Đo chỗ đặt và lối mang tủ vào",
        "Ghi lại chiều rộng, sâu và cao của vị trí đặt tủ. Đo cả cửa ra vào, hành lang và chỗ quay đầu. Xem hướng mở cửa tủ và chừa khoảng thoáng theo hướng dẫn của hãng.",
      ],
      [
        "Xem gioăng cửa và bên trong",
        "Kiểm tra gioăng có bị rách, chai cứng hoặc hở góc không. Kẹp một tờ giấy vào cửa rồi kéo nhẹ để so độ bám ở vài vị trí. Nhìn thêm mặt kệ, ngăn kéo và các vị trí có vết nứt hay gỉ sét.",
      ],
      [
        "Hẹn xem khi tủ đang chạy",
        "Hỏi người bán có thể cho xem tủ sau khi đã chạy đủ thời gian để ổn định nhiệt không. Kiểm tra riêng ngăn mát và ngăn đá. Hỏi về các lần sửa trước đó, lỗi đã biết và phụ kiện đi kèm.",
      ],
      [
        "Chốt cách giao nhận",
        "Xác nhận giá, phí vận chuyển nếu có và ai phụ trách đưa tủ vào nhà. Sau khi vận chuyển, làm theo hướng dẫn của hãng về thời gian chờ trước khi cắm điện.",
      ],
    ],
    action: [
      "Xem đồ điện lạnh",
      "/san-pham?category=" + encodeURIComponent("Điện lạnh"),
    ],
  },
  {
    slug: "chuan-bi-do-thanh-ly",
    category: "Kinh nghiệm bán",
    title: "Chuẩn bị gì trước khi thanh lý đồ cũ?",
    summary:
      "Gửi đủ ảnh, mô tả và thông tin lấy hàng để cửa hàng dễ hẹn xem và định giá.",
    sections: [
      [
        "Chụp cả món đồ và phần bị lỗi",
        "Chụp mặt trước, mặt sau, các góc và vết trầy hoặc chỗ hư. Với điện máy, thêm ảnh tem model nếu còn đọc được. Tránh để giấy tờ, địa chỉ nhà hoặc thông tin cá nhân lọt vào khung hình.",
      ],
      [
        "Mô tả tình trạng đang sử dụng",
        "Ghi tên món, kích thước hoặc model, thời gian sử dụng ước tính và phụ kiện còn lại. Nêu rõ lỗi đang gặp. Ví dụ, máy giặt vẫn chạy nhưng có tiếng lớn lúc vắt.",
      ],
      [
        "Gửi khu vực và điều kiện lấy đồ",
        "Cho biết khu vực tại Phú Quốc, đồ ở tầng mấy và có cầu thang hẹp hay không. Hai bên sẽ hẹn xem đồ, thống nhất giá và cách giao nhận trước khi bàn giao.",
      ],
    ],
    action: ["Gửi đồ cần bán", "/thu-mua"],
  },
  {
    slug: "chon-noi-that-cu-hop-nha",
    category: "Nội thất",
    title: "Cách chọn bàn ghế cũ vừa nhà, dễ vận chuyển",
    summary:
      "Đo đường vào, xem độ chắc của khung và xác nhận phần tháo lắp trước khi chốt món.",
    sections: [
      [
        "Đo đủ chỗ sử dụng",
        "Ngoài kích thước bàn hoặc ghế, hãy đo khoảng trống để kéo ghế, mở cửa và đi lại. Có thể dùng băng dính đánh dấu trên sàn để hình dung món đồ chiếm bao nhiêu chỗ.",
      ],
      [
        "Kiểm tra khung và bề mặt",
        "Xem chân bàn có cập kênh, mối nối có lỏng hoặc khung có dấu hiệu nứt không. Với ghế bọc, hỏi về vết bẩn, mùi ẩm và khả năng tháo vỏ để vệ sinh. Nếu được, thử ngồi hoặc lắc nhẹ để kiểm tra độ chắc.",
      ],
      [
        "Tính đường mang vào nhà",
        "Hỏi món đồ có tháo chân hoặc tách thành phần được không. Đo điểm hẹp nhất từ cửa đến chỗ đặt và chốt trước ai lo tháo, lắp, khuân đồ.",
      ],
    ],
    action: [
      "Xem nội thất cũ",
      "/san-pham?category=" + encodeURIComponent("Nội thất"),
    ],
  },
] as const;
