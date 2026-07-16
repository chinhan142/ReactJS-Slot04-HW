import FormikForm from './components/FormikForm';
import RHFForm from './components/RHFForm';
import './App.css';

function App() {
  const handleReload = () => {
    // Reload lại trang để reset mọi console log và render count về ban đầu
    window.location.reload();
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <span className="homework-tag">Bài tập 8 - Lớp ReactJS (Giỏi)</span>
        <h1>Báo cáo So sánh Hiệu năng:<br />Controlled Form vs Uncontrolled Form</h1>
        <p className="subtitle">
          Thí nghiệm thực chứng đo lường số lần Re-render giữa <strong>Formik</strong> (Controlled) và <strong>React Hook Form</strong> (Uncontrolled)
        </p>
      </header>

      <div className="instruction-box">
        <h3>💡 Hướng dẫn kiểm thử hiệu năng cho Giảng viên</h3>
        <ol>
          <li>Nhấn nút <strong>F12</strong> trên bàn phím (hoặc chuột phải chọn Inspect) và chuyển sang tab <strong>Console</strong>.</li>
          <li>Nhấn nút <strong>"Reset & Xóa log"</strong> bên dưới để làm sạch bộ đếm và bảng điều khiển.</li>
          <li><strong>Thử nghiệm 1 (Formik):</strong> Click vào một ô nhập bất kỳ bên Formik, gõ liên tục <strong>10 ký tự</strong>. Quan sát số lần log <code>Rendered Component FormikForm</code> tăng lên trong Console và số Render tương ứng trên giao diện (mỗi ký tự gõ tương đương 1 render).</li>
          <li><strong>Thử nghiệm 2 (React Hook Form):</strong> Click vào một ô nhập bất kỳ bên RHF, gõ liên tục <strong>10 ký tự</strong>. Quan sát log <code>Rendered Component RHFForm</code> (sẽ không phát sinh log mới khi gõ phím, giữ nguyên số Render ban đầu).</li>
        </ol>
        <div className="action-bar">
          <button onClick={handleReload} className="btn-reset">
            🔄 Reset & Xóa log trình duyệt
          </button>
        </div>
      </div>

      <main className="comparison-grid">
        <FormikForm />
        <RHFForm />
      </main>

      <section className="diagnostic-section">
        <h2>📊 Bảng So sánh Hiệu năng (Diagnostic Matrix)</h2>
        <div className="table-responsive">
          <table className="diagnostic-table">
            <thead>
              <tr>
                <th>Tiêu chí so sánh</th>
                <th>Formik (Controlled)</th>
                <th>React Hook Form (Uncontrolled)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Cơ chế quản lý state</strong></td>
                <td>Controlled Component (Quản lý qua React State của thư viện)</td>
                <td>Uncontrolled Component (Quản lý trực tiếp qua DOM Ref)</td>
              </tr>
              <tr>
                <td><strong>Số lần Render khi khởi tạo</strong></td>
                <td>1 - 2 lần (do mount & validate initialValues)</td>
                <td>1 lần (khởi tạo mount ban đầu)</td>
              </tr>
              <tr>
                <td><strong>Re-render khi gõ 10 ký tự liên tiếp</strong></td>
                <td>
                  <span className="danger-text"><strong>+10 lần render</strong></span> (Mỗi phím gõ kích hoạt <code>onChange</code> cập nhật state)
                </td>
                <td>
                  <span className="success-text"><strong>0 lần render thêm</strong></span> (Dữ liệu lưu tại DOM node, component không re-render)
                </td>
              </tr>
              <tr>
                <td><strong>Tốc độ xử lý trên Form lớn (100+ fields)</strong></td>
                <td>Có nguy cơ gây giật lag (input lag) do React phải tính toán lại Virtual DOM cho toàn bộ form mỗi khi người dùng gõ.</td>
                <td>Mượt mà và tối ưu, chỉ re-render những phần thực sự thay đổi hoặc khi submit.</td>
              </tr>
              <tr>
                <td><strong>Mức độ dễ tích hợp và viết validation</strong></td>
                <td>Rất dễ dàng nhờ sự đồng bộ của Formik state với UI, tích hợp Yup mượt mà.</td>
                <td>Phức tạp hơn một chút vì dữ liệu nằm ở DOM, cần dùng Register Ref và Watch khi muốn lấy state realtime.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="conclusion-card">
          <h3>📝 Kết luận & Đề xuất Kiến trúc (Từ góc nhìn học viên)</h3>
          <p>
            Qua thực nghiệm, ta thấy rõ <strong>React Hook Form</strong> có ưu thế tuyệt đối về mặt hiệu năng re-render nhờ kiến trúc Uncontrolled. Đối với các dự án lớn như hệ thống quản trị doanh nghiệp (ERP) với hàng trăm trường thông tin nhập liệu động, việc áp dụng React Hook Form là lựa chọn tối ưu nhất để tránh hiện tượng giật/lag.
          </p>
          <p style={{ marginTop: '10px' }}>
            Tuy nhiên, <strong>Formik</strong> vẫn là một thư viện rất tốt cho các form vừa và nhỏ, nơi các tính năng kiểm chuẩn (validation) động và phức tạp cần hiển thị phản hồi ngay lập tức trên giao diện mà không đòi hỏi khắt khe về tài nguyên render.
          </p>
        </div>
      </section>

      <footer className="app-footer-credit">
        <p>Báo cáo bài tập thực hành ReactJS - Axios - Form Performance</p>
      </footer>
    </div>
  );
}

export default App;
