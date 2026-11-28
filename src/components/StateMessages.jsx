export function LoadingState() {
  return (
    <div className="empty-card" role="status">
      <div className="loader-ring" aria-hidden="true"></div>
      <h3>جاري تحميل الطلبات...</h3>
      <p>نجهز لك قائمة طلبات التوصيل الآن.</p>
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="empty-card is-error" role="alert">
      <div className="empty-emoji">⚠️</div>
      <h3>تعذّر تحميل البيانات</h3>
      <p>{message || "حدث خطأ غير متوقع أثناء جلب الطلبات."}</p>
      <button type="button" className="primary-action-btn" onClick={onRetry}>
        إعادة المحاولة
      </button>
    </div>
  );
}

export function EmptySearchState({ query, onReset }) {
  return (
    <div className="empty-card">
      <div className="empty-emoji">🔍</div>
      <h3>لا توجد نتائج مطابقة</h3>
      <p>لم نجد أي طلب باسم الزبون «{query}».</p>
      <button type="button" className="primary-action-btn" onClick={onReset}>
        عرض جميع الطلبات
      </button>
    </div>
  );
}
