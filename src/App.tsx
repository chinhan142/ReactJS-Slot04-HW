import { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import './App.css';

interface FormValues {
  fullName: string;
  email: string;
  employmentStatus: string;
  currentCompany: string;
}

function App() {
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);

  // Cấu hình Yup Schema với điều kiện động dựa trên employmentStatus
  const validationSchema = Yup.object().shape({
    fullName: Yup.string()
      .min(2, 'Họ tên phải từ 2 ký tự trở lên')
      .required('Họ tên là bắt buộc'),
    email: Yup.string()
      .email('Email không hợp lệ')
      .required('Email là bắt buộc'),
    employmentStatus: Yup.string()
      .required('Vui lòng chọn trạng thái việc làm'),
    currentCompany: Yup.string().when('employmentStatus', {
      is: 'employed',
      then: (schema) => schema.required('Tên công ty hiện tại là bắt buộc khi đã có việc'),
      otherwise: (schema) => schema.notRequired(),
    }),
  });

  const formik = useFormik<FormValues>({
    initialValues: {
      fullName: '',
      email: '',
      employmentStatus: 'looking_for_job', // mặc định là đang tìm việc
      currentCompany: '',
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      // Khi chọn "looking_for_job", xóa dữ liệu currentCompany trước khi submit
      const dataToSubmit = {
        ...values,
        currentCompany: values.employmentStatus === 'employed' ? values.currentCompany : '',
      };
      setSubmittedData(dataToSubmit);
    },
  });

  // Reset form và dữ liệu đã submit
  const handleReset = () => {
    formik.resetForm();
    setSubmittedData(null);
  };

  return (
    <div className="container">
      <div className="form-card">
        <h2 className="title">Đăng Ký Thông Tin Ứng Viên</h2>
        <p className="subtitle">Bài tập 7 - Quản lý logic schema phụ thuộc</p>

        {!submittedData ? (
          <form onSubmit={formik.handleSubmit} noValidate>
            {/* Họ và tên */}
            <div className="form-group">
              <label htmlFor="fullName">Họ và tên <span className="required">*</span></label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                className={`form-input ${formik.touched.fullName && formik.errors.fullName ? 'error-border' : ''}`}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.fullName}
                placeholder="Nguyễn Văn A"
              />
              {formik.touched.fullName && formik.errors.fullName && (
                <span className="error-message">{formik.errors.fullName}</span>
              )}
            </div>

            {/* Email */}
            <div className="form-group">
              <label htmlFor="email">Email <span className="required">*</span></label>
              <input
                id="email"
                name="email"
                type="email"
                className={`form-input ${formik.touched.email && formik.errors.email ? 'error-border' : ''}`}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.email}
                placeholder="example@gmail.com"
              />
              {formik.touched.email && formik.errors.email && (
                <span className="error-message">{formik.errors.email}</span>
              )}
            </div>

            {/* Trạng thái việc làm */}
            <div className="form-group">
              <label htmlFor="employmentStatus">Trạng thái việc làm <span className="required">*</span></label>
              <select
                id="employmentStatus"
                name="employmentStatus"
                className="form-select"
                onChange={(e) => {
                  formik.handleChange(e);
                  // Nếu đổi sang Đang tìm việc thì clear lỗi và value của Công ty hiện tại
                  if (e.target.value !== 'employed') {
                    formik.setFieldValue('currentCompany', '');
                  }
                }}
                onBlur={formik.handleBlur}
                value={formik.values.employmentStatus}
              >
                <option value="looking_for_job">Đang tìm việc</option>
                <option value="employed">Đã có việc</option>
              </select>
            </div>

            {/* Công ty hiện tại (Chỉ hiển thị khi đã có việc) */}
            {formik.values.employmentStatus === 'employed' && (
              <div className="form-group fade-in">
                <label htmlFor="currentCompany">Tên công ty hiện tại <span className="required">*</span></label>
                <input
                  id="currentCompany"
                  name="currentCompany"
                  type="text"
                  className={`form-input ${formik.touched.currentCompany && formik.errors.currentCompany ? 'error-border' : ''}`}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.currentCompany}
                  placeholder="Nhập tên công ty của bạn"
                />
                {formik.touched.currentCompany && formik.errors.currentCompany && (
                  <span className="error-message">{formik.errors.currentCompany}</span>
                )}
              </div>
            )}

            <button type="submit" className="submit-btn">
              Gửi đăng ký
            </button>
          </form>
        ) : (
          <div className="success-card">
            <div className="success-icon">✓</div>
            <h3>Gửi thông tin thành công!</h3>
            <div className="result-details">
              <p><strong>Họ tên:</strong> {submittedData.fullName}</p>
              <p><strong>Email:</strong> {submittedData.email}</p>
              <p>
                <strong>Trạng thái:</strong>{' '}
                {submittedData.employmentStatus === 'employed' ? 'Đã có việc' : 'Đang tìm việc'}
              </p>
              {submittedData.employmentStatus === 'employed' && (
                <p><strong>Công ty hiện tại:</strong> {submittedData.currentCompany}</p>
              )}
            </div>
            <button onClick={handleReset} className="reset-btn">
              Nhập lại form
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
