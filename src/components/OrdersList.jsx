export default function OrdersList({
  orders,
  currentPage,
  totalPages,
  onPageChange,
  totalFiltered,
}) {
  const getStatusMeta = (status) => {
    switch (status) {
      case "جديد":
      case "new":
        return { className: "status-new", dotColor: "#0284c7" };
      case "في الطريق":
      case "on_the_way":
        return { className: "status-transit", dotColor: "#d97706" };
      case "تم التوصيل":
      case "delivered":
        return { className: "status-delivered", dotColor: "#16a34a" };
      default:
        return { className: "", dotColor: "#64748b" };
    }
  };

  const getInitials = (name) => {
    const parts = name.trim().split(" ");
    return parts[0]?.[0] || "ز";
  };

  const formatAmount = (amount) => `${Number(amount).toLocaleString("ar-YE")} ر.ي`;

  const formatDate = (isoString) => {
    if (!isoString) return "";
    return isoString.split("T")[0];
  };

  return (
    <div className="orders-section">
      {/* عرض الكمبيوتر: رأس جدول كحلي غامق بنص أبيض وعناوين ثابتة */}
      <div className="desktop-table-container desktop-only">
        <div className="table-header-row">
          <div className="col-id">رقم الطلب</div>
          <div className="col-customer">اسم الزبون</div>
          <div className="col-amount">المبلغ</div>
          <div className="col-date">التاريخ</div>
          <div className="col-status">الحالة</div>
        </div>

        <div className="table-rows-stack">
          {orders.map((order) => {
            const statusText = order.status_ar || order.status;
            const statusMeta = getStatusMeta(statusText);
            return (
              <div key={order.id} className="order-row-card">
                <div className="col-id">
                  <span className="id-chip">#{order.id}</span>
                </div>

                <div className="col-customer customer-cell">
                  <span className="avatar-circle" aria-hidden="true">
                    {getInitials(order.customer)}
                  </span>
                  <span className="customer-title">{order.customer}</span>
                </div>

                <div className="col-amount amount-cell">
                  {formatAmount(order.total)}
                </div>

                <div className="col-date date-cell" dir="ltr">
                  {formatDate(order.created_at)}
                </div>

                <div className="col-status">
                  <span className={`status-pill ${statusMeta.className}`}>
                    <span
                      className="status-dot"
                      style={{ backgroundColor: statusMeta.dotColor }}
                    ></span>
                    {statusText}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* عرض الجوال: بطاقات متجاوبة مريحة */}
      <div className="mobile-cards-stack mobile-only">
        {orders.map((order) => {
          const statusText = order.status_ar || order.status;
          const statusMeta = getStatusMeta(statusText);
          return (
            <article key={order.id} className="mobile-order-card">
              <div className="m-card-header">
                <span className="id-chip">#{order.id}</span>
                <span className={`status-pill ${statusMeta.className}`}>
                  <span
                    className="status-dot"
                    style={{ backgroundColor: statusMeta.dotColor }}
                  ></span>
                  {statusText}
                </span>
              </div>

              <div className="m-card-body">
                <span className="avatar-circle" aria-hidden="true">
                  {getInitials(order.customer)}
                </span>
                <h2 className="customer-title">{order.customer}</h2>
              </div>

              <div className="m-card-footer">
                <span className="amount-cell">{formatAmount(order.total)}</span>
                <span className="date-cell" dir="ltr">{formatDate(order.created_at)}</span>
              </div>
            </article>
          );
        })}
      </div>

      {/* شريط ترقيم الصفحات */}
      {totalPages > 1 && (
        <nav className="pagination-bar" aria-label="التنقل بين صفحات الطلبات">
          <span className="pagination-info">
            عرض {orders.length} من أصل {totalFiltered} طلب
          </span>
          <div className="pagination-buttons">
            <button
              type="button"
              className="page-nav-btn"
              disabled={currentPage === 1}
              onClick={() => onPageChange(currentPage - 1)}
            >
              السابق
            </button>
            {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
              <button
                key={page}
                type="button"
                className={`page-num-btn ${currentPage === page ? "active" : ""}`}
                onClick={() => onPageChange(page)}
              >
                {page}
              </button>
            ))}
            <button
              type="button"
              className="page-nav-btn"
              disabled={currentPage === totalPages}
              onClick={() => onPageChange(currentPage + 1)}
            >
              التالي
            </button>
          </div>
        </nav>
      )}
    </div>
  );
}
