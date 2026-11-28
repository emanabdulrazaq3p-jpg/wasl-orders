import { useState, useEffect, useMemo, useCallback } from "react";
import Header from "./components/Header";
import Controls from "./components/Controls";
import OrdersList from "./components/OrdersList";
import { LoadingState, ErrorState, EmptySearchState } from "./components/StateMessages";
import "./App.css";

const ITEMS_PER_PAGE = 8;

export default function App() {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("date");
  const [sortOrder, setSortOrder] = useState("desc");
  const [currentPage, setCurrentPage] = useState(1);

  const fetchOrders = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/orders.json");
      if (!response.ok) {
        throw new Error(`فشل جلب البيانات (رمز الحالة: ${response.status})`);
      }
      const data = await response.json();
      const ordersList = Array.isArray(data) ? data : data.orders || [];
      setOrders(ordersList);
    } catch (err) {
      setError(
        err.message || "تعذّر الاتصال ببيانات الطلبات. يرجى التحقق من الشبكة والمحاولة مرة أخرى."
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleSortChange = (field) => {
    if (sortBy === field) {
      setSortOrder((prev) => (prev === "desc" ? "asc" : "desc"));
    } else {
      setSortBy(field);
      setSortOrder("desc");
    }
    setCurrentPage(1);
  };

  const filteredAndSortedOrders = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filtered = orders.filter((order) =>
      (order.customer || "").toLowerCase().includes(normalizedQuery)
    );

    return [...filtered].sort((a, b) => {
      let comparison = 0;
      if (sortBy === "amount") {
        comparison = Number(a.total) - Number(b.total);
      } else if (sortBy === "date") {
        comparison = new Date(a.created_at) - new Date(b.created_at);
      }
      return sortOrder === "asc" ? comparison : -comparison;
    });
  }, [orders, searchQuery, sortBy, sortOrder]);

  const totalPages = Math.ceil(filteredAndSortedOrders.length / ITEMS_PER_PAGE);
  const paginatedOrders = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredAndSortedOrders.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredAndSortedOrders, currentPage]);

  return (
    <div className="dashboard-layout">
      <Header totalCount={orders.length} />

      <main className="container dashboard-body">
        <div className="page-heading">
          <h2>سجل الطلبات</h2>
          <p>ابحث عن طلبات الزبائن ورتّبها بسهولة حسب التاريخ أو المبلغ</p>
        </div>

        <Controls
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
          sortBy={sortBy}
          sortOrder={sortOrder}
          onSortChange={handleSortChange}
        />

        {isLoading ? (
          <LoadingState />
        ) : error ? (
          <ErrorState message={error} onRetry={fetchOrders} />
        ) : filteredAndSortedOrders.length === 0 ? (
          <EmptySearchState
            query={searchQuery}
            onReset={() => handleSearchChange("")}
          />
        ) : (
          <OrdersList
            orders={paginatedOrders}
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            totalFiltered={filteredAndSortedOrders.length}
          />
        )}
      </main>
    </div>
  );
}
