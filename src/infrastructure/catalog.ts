import type { Product } from "../domain/catalog.ts";
export const products: Product[] = [
  {
    id: "fridge",
    name: "Tủ lạnh Panasonic 188 lít",
    category: "Điện lạnh",
    price: 2350000,
    condition: "95%",
    location: "Dương Đông",
    description: "Tủ hai cửa, ngăn đá trên. Mặt bên có vết xước nhẹ.",
  },
  {
    id: "washer",
    name: "Máy giặt LG Inverter 9 kg",
    category: "Gia dụng",
    price: 3200000,
    condition: "90%",
    location: "An Thới",
    description: "Máy cửa trước, kèm ống cấp và xả nước. Vỏ hơi ngả màu.",
  },
  {
    id: "chair",
    name: "Ghế sofa đơn bọc vải",
    category: "Nội thất",
    price: 850000,
    condition: "95%",
    location: "Cửa Lấp",
    description: "Chân gỗ, đệm vải màu vàng. Bề ngang 78 cm.",
  },
  {
    id: "tv",
    name: "Smart TV Samsung 43 inch",
    category: "Điện tử",
    price: 2900000,
    condition: "92%",
    location: "Dương Đông",
    description: "Màn hình 4K, kèm điều khiển và chân đế. Không có giá treo.",
  },
];
