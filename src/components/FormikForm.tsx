import { useRef, useEffect } from 'react';
import { useFormik } from 'formik';

export default function FormikForm() {
  const renderCount = useRef(0);
  renderCount.current += 1;
  
  // In bài tập 8, yêu cầu đặt console.log ở thân component
  console.log(`Rendered Component FormikForm: ${renderCount.current}`);

  useEffect(() => {
    const badge = document.getElementById('formik-renders-badge');
    if (badge) {
      badge.textContent = renderCount.current.toString();
    }
  });

  const formik = useFormik({
    initialValues: {
      fullName: '',
      email: '',
      phoneNumber: '',
      address: '',
      notes: '',
    },
    onSubmit: (values) => {
      alert(`[Formik Submit] Dữ liệu gửi đi:\n${JSON.stringify(values, null, 2)}`);
    },
  });

  return (
    <div className="form-card">
      <div className="form-header">
        <h3 className="form-title">Formik Form (Controlled)</h3>
        <span className="badge formik-badge">
          Renders: <strong id="formik-renders-badge">0</strong>
        </span>
      </div>
      
      <p className="form-desc">
        Mọi thay đổi trên ô nhập liệu (keystroke) sẽ cập nhật state của Formik và kích hoạt re-render lại toàn bộ component.
      </p>

      <form onSubmit={formik.handleSubmit} className="student-form">
        <div className="form-group">
          <label htmlFor="formik-fullName">Họ và tên</label>
          <input
            id="formik-fullName"
            name="fullName"
            type="text"
            onChange={formik.handleChange}
            value={formik.values.fullName}
            placeholder="Nguyễn Văn A"
          />
        </div>

        <div className="form-group">
          <label htmlFor="formik-email">Email</label>
          <input
            id="formik-email"
            name="email"
            type="email"
            onChange={formik.handleChange}
            value={formik.values.email}
            placeholder="email@example.com"
          />
        </div>

        <div className="form-group">
          <label htmlFor="formik-phoneNumber">Số điện thoại</label>
          <input
            id="formik-phoneNumber"
            name="phoneNumber"
            type="text"
            onChange={formik.handleChange}
            value={formik.values.phoneNumber}
            placeholder="0987654321"
          />
        </div>

        <div className="form-group">
          <label htmlFor="formik-address">Địa chỉ</label>
          <input
            id="formik-address"
            name="address"
            type="text"
            onChange={formik.handleChange}
            value={formik.values.address}
            placeholder="Hà Nội, Việt Nam"
          />
        </div>

        <div className="form-group">
          <label htmlFor="formik-notes">Ghi chú</label>
          <textarea
            id="formik-notes"
            name="notes"
            onChange={formik.handleChange}
            value={formik.values.notes}
            placeholder="Nhập ghi chú thêm..."
            rows={3}
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-submit btn-formik">
            Submit (Formik)
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => formik.resetForm()}
          >
            Reset Form
          </button>
        </div>
      </form>

      <div className="current-values">
        <h4>State hiện tại (Realtime):</h4>
        <pre>{JSON.stringify(formik.values, null, 2)}</pre>
      </div>
    </div>
  );
}
