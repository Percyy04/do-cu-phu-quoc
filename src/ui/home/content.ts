import { AirVent, Refrigerator, WashingMachine, Wind } from "lucide-react";
export const brand = "Điện lạnh Đảo Ngọc";
export const phone = "0900 000 000";
export const tel = "tel:" + phone.replaceAll(" ", "");
export const zalo = "https://zalo.me/" + phone.replaceAll(" ", "");
export const email = "hotro@daongoc.example";
export const hours = "07:00 – 21:00, cả tuần";
export const services = [
  {
    title: "Sửa máy lạnh",
    icon: AirVent,
    issues: [
      "Máy chạy nhưng không lạnh",
      "Chảy nước ở dàn lạnh",
      "Máy báo lỗi, tự ngắt",
    ],
    price: "200.000 ₫",
    detail:
      "Kỹ thuật viên kiểm tra đường thoát nước, quạt và độ kín của đường ống. Chỉ nạp thêm gas sau khi xác định và xử lý điểm rò.",
  },
  {
    title: "Sửa tủ lạnh",
    icon: Refrigerator,
    issues: [
      "Ngăn mát không lạnh",
      "Tủ đóng tuyết, đọng nước",
      "Máy nén kêu to, chạy liên tục",
    ],
    price: "250.000 ₫",
    detail:
      "Kiểm tra gioăng cửa, cảm biến, hệ thống xả đá và máy nén. Thợ báo riêng chi phí linh kiện trước khi thay.",
  },
  {
    title: "Sửa máy giặt",
    icon: WashingMachine,
    issues: [
      "Không cấp hoặc xả nước",
      "Máy không vắt, rung lắc mạnh",
      "Báo lỗi, không mở được cửa",
    ],
    price: "200.000 ₫",
    detail:
      "Thợ kiểm tra nguồn nước, bơm xả, khóa cửa và độ cân bằng. Sau khi sửa, máy được chạy thử một chu trình cấp, xả và vắt.",
  },
  {
    title: "Vệ sinh máy lạnh",
    icon: Wind,
    issues: [
      "Gió yếu, có mùi khó chịu",
      "Lưới lọc bám nhiều bụi",
      "Máy làm lạnh chậm, tốn điện",
    ],
    price: "150.000 ₫",
    detail:
      "Vệ sinh lưới lọc, dàn nóng, dàn lạnh và thông đường nước xả. Giá mẫu áp dụng với máy treo tường dễ tiếp cận.",
  },
];
export const posts = [
  [
    "Khi nào cần vệ sinh máy lạnh?",
    "18/06/2026",
    "Gió yếu, mùi ẩm và thời gian làm mát lâu hơn là ba dấu hiệu dễ nhận biết.",
    "Tắt máy và ngắt nguồn trước khi kiểm tra lưới lọc theo hướng dẫn của hãng. Nếu lưới sạch mà gió vẫn yếu hoặc máy chảy nước, hãy đặt lịch kiểm tra dàn lạnh.",
  ],
  [
    "Tủ lạnh vẫn chạy nhưng không mát",
    "12/06/2026",
    "Kiểm tra cách xếp đồ và gioăng cửa trước khi gọi thợ.",
    "Chừa khoảng trống trước các khe gió. Kẹp một tờ giấy giữa gioăng và thân tủ rồi đóng cửa. Nếu giấy tuột dễ dàng ở nhiều vị trí, gioăng có thể đã mất độ kín.",
  ],
  [
    "Máy giặt rung mạnh khi vắt phải làm sao?",
    "05/06/2026",
    "Chăn, khăn lớn dồn về một phía có thể khiến lồng giặt mất cân bằng.",
    "Tạm dừng máy, chờ lồng ngừng quay và cửa tự mở rồi dàn đều đồ. Nếu máy vẫn rung trên nền phẳng với tải nhỏ, ngừng sử dụng và gọi thợ.",
  ],
  [
    "Ba điều cần kiểm tra khi mua máy lạnh cũ",
    "28/05/2026",
    "Đừng chỉ nhìn vỏ máy. Hãy kiểm tra tem máy, độ lạnh và chi phí lắp đặt.",
    "Đối chiếu mã dàn nóng với dàn lạnh. Yêu cầu chạy thử và hỏi rõ thời hạn bảo hành. Tính cả ống đồng, giá đỡ và công lắp vào tổng chi phí.",
  ],
];
