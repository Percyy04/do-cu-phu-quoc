export const phone = "0982631746";
export const displayPhone = phone.replace(/(\d{4})(\d{3})(\d{3})/, "$1.$2.$3");
export const telephone = `tel:${phone}`;
export function normalizePhone(raw: string): string {
  return raw.replace(/\D/g, "");
}
export function zaloUrl(raw: string): string {
  return `https://zalo.me/${normalizePhone(raw)}`;
}
export const zalo = zaloUrl(phone);
export const geo = {
  latitude: 10.23723316192627,
  longitude: 103.98365783691406,
};
export const map = `https://www.google.com/maps/search/?api=1&query=${geo.latitude},${geo.longitude}`;
export const address = "Ấp 7, Cây Thông Ngoài, Đặc khu Phú Quốc";
