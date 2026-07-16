import { useRef, useEffect } from 'react';
import { useForm } from 'react-hook-form';

export default function RHFForm() {
  const renderCount = useRef(0);
  renderCount.current += 1;

  // In bài tập 8, yêu cầu đặt console.log ở thân component
  console.log(`Rendered Component RHFForm: ${renderCount.current}`);

  useEffect(() => {
    const badge = document.getElementById('rhf-renders-badge');
    if (badge) {
      badge.textContent = renderCount.current.toString();
    }
  });

  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      fullName: '',
      email: '',
      phoneNumber: '',
      address: '',
      notes: '',
    },
  });

  const onSubmit = (data: any) => {
    alert(`[RHF Submit] Dữ liệu gửi đi:\n${JSON.stringify(data, null, 2)}`);
  };

  return (
    <div className="form-card">
      <div className="form-header">
        <h3 className="form-title">React Hook Form (Uncontrolled)</h3>
        <span className="badge rhf-badge">
          Renders: <strong id="rhf-renders-badge">0</strong>
        </span>
      </div>

      <p className="form-desc">
        Sử dụng cơ chế Uncontrolled Component (DOM ref). Việc nhập liệu diễn ra hoàn toàn trực tiếp trên DOM mà không kích hoạt re-render React.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="student-form">
        <div className="form-group">
          <label htmlFor="rhf-fullName">Họ và tên</label>
          <input
            id="rhf-fullName"
            type="text"
            {...register('fullName')}
            placeholder="Nguyễn Văn A"
          />
        </div>

        <div className="form-group">
          <label htmlFor="rhf-email">Email</label>
          <input
            id="rhf-email"
            type="email"
            {...register('email')}
            placeholder="email@example.com"
          />
        </div>

        <div className="form-group">
          <label htmlFor="rhf-phoneNumber">Số điện thoại</label>
          <input
            id="rhf-phoneNumber"
            type="text"
            {...register('phoneNumber')}
            placeholder="0987654321"
          />
        </div>

        <div className="form-group">
          <label htmlFor="rhf-address">Địa chỉ</label>
          <input
            id="rhf-address"
            type="text"
            {...register('address')}
            placeholder="Hà Nội, Việt Nam"
          />
        </div>

        <div className="form-group">
          <label htmlFor="rhf-notes">Ghi chú</label>
          <textarea
            id="rhf-notes"
            {...register('notes')}
            placeholder="Nhập ghi chú thêm..."
            rows={3}
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-submit btn-rhf">
            Submit (RHF)
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => reset()}
          >
            Reset Form
          </button>
        </div>
      </form>

      <div className="current-values">
        <h4>State hiện tại (Realtime):</h4>
        <div className="rhf-placeholder">
          <em>Không tự động re-render để hiển thị state trực tiếp (để giữ số lượng Render = 1). Dữ liệu sẽ hiển thị khi bấm Submit.</em>
        </div>
      </div>
    </div>
  );
}
