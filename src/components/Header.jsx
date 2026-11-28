export default function Header({ totalCount }) {
  return (
    <header className="top-navbar">
      <div className="container navbar-inner">
        <div className="brand-area">
          <div className="brand-icon" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 18H3c-.6 0-1-.4-1-1V7c0-.6.4-1 1-1h10c.6 0 1 .4 1 1v11" />
              <path d="M14 9h4l4 4v4c0 .6-.4 1-1 1h-2" />
              <circle cx="7" cy="18" r="2" />
              <path d="M15 18H9" />
              <circle cx="17" cy="18" r="2" />
            </svg>
          </div>
          <div>
            <h1 className="brand-title">وصّل للتوصيل</h1>
            <span className="brand-location">فرع صنعاء • متابعة الطلبات</span>
          </div>
        </div>

        <div className="stats-pill">
          <span className="pulse-dot" aria-hidden="true"></span>
          <span>إجمالي الطلبات:</span>
          <strong>{totalCount}</strong>
        </div>
      </div>
    </header>
  );
}
