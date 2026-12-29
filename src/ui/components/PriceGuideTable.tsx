import { priceGuideRows } from "../data/storeContent.ts";
import { catalogPath, onRouteClick } from "../storeRoutes.ts";

export function PriceGuideTable({
  href,
  onNavigate,
  linkCategories = true,
}: {
  href?: (path: string) => string;
  onNavigate?: (path: string) => void;
  linkCategories?: boolean;
}) {
  return (
    <div className="bt-price-table-wrap">
      <table className="bt-price-table">
        <thead>
          <tr>
            <th>Danh mục</th>
            <th>Sản phẩm nhận mua / bán</th>
            <th>Giá bán tham khảo</th>
            <th>Thu mua tận nơi</th>
          </tr>
        </thead>
        <tbody>
          {priceGuideRows.map((row) => {
            const target = catalogPath("", row.category);
            return (
              <tr key={row.category}>
                <td>
                  {linkCategories && href && onNavigate ? (
                    <a
                      className="bt-green-link"
                      href={href(target)}
                      onClick={(event) => onRouteClick(onNavigate, target, event)}
                    >
                      {row.category}
                    </a>
                  ) : (
                    <b>{row.category}</b>
                  )}
                </td>
                <td>{row.item}</td>
                <td className="bt-price-col">{row.sellRange}</td>
                <td>{row.buyRange}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
