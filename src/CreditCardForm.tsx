import { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';

// 1. Định nghĩa Validation Schema sử dụng Yup
const creditCardValidationSchema = Yup.object({
  fullName: Yup.string()
    .trim()
    .min(2, 'Họ tên không hợp lệ (phải từ 2 ký tự trở lên)')
    .required('Họ tên là bắt buộc'),
  cccd: Yup.string()
    .matches(/^\d{12}$/, 'Số CCCD phải chứa đúng 12 chữ số')
    .required('Số CCCD là bắt buộc'),
  monthlyIncome: Yup.number()
    .typeError('Thu nhập phải là số thực (định dạng số)')
    .required('Thu nhập hàng tháng là bắt buộc')
    .test(
      'is-greater-than-5m',
      'Thu nhập hàng tháng phải lớn hơn 5.000.000đ',
      (value) => value !== undefined && value > 5000000
    ),
});

export default function CreditCardForm() {
  const [submittedData, setSubmittedData] = useState<any | null>(null);

  // 2. Khởi tạo useFormik
  const formik = useFormik({
    initialValues: {
      fullName: '',
      cccd: '',
      monthlyIncome: '',
    },
    validationSchema: creditCardValidationSchema,
    onSubmit: (values) => {
      // Khi validation thành công, hiển thị kết quả
      setSubmittedData(values);
    },
  });

  return (
    <div className="container mx-auto my-12 px-4 relative">
      <div className="flex justify-center">
        <div className="w-full max-w-md">
          <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100">
            
            <div className="relative text-center text-white bg-blue-600 py-8 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1589758438368-0ad531db3366?auto=format&fit=crop&w=800&q=80" 
                alt="Credit Card Banner" 
                className="absolute top-1/2 start-1/2 -translate-x-1/2 -translate-y-1/2 w-100 h-100 opacity-25 object-cover"
              />
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-1">Mở Thẻ Tín Dụng</h3>
                <p className="text-sm opacity-75">Đăng ký trực tuyến nhanh chóng, bảo mật</p>
              </div>
            </div>

            <div className="p-6">
              {/* Gắn handleSubmit của Formik vào form */}
              <form onSubmit={formik.handleSubmit}>
                
                {/* Trường Họ tên */}
                <div className="mb-4">
                  <label htmlFor="fullName" className="block text-sm font-semibold text-gray-600 mb-2">
                    Họ và tên <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    // Gắn value, onChange, onBlur bằng helper getFieldProps của Formik
                    {...formik.getFieldProps('fullName')}
                    className={`w-full px-4 py-2 border rounded-lg outline-none transition focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                      formik.touched.fullName && formik.errors.fullName 
                        ? 'border-red-500 bg-red-50' 
                        : 'border-gray-300'
                    }`}
                    placeholder="Ví dụ: NGUYEN VAN A"
                  />
                  {formik.touched.fullName && formik.errors.fullName && (
                    <div className="text-sm text-red-500 mt-1">
                      {formik.errors.fullName}
                    </div>
                  )}
                </div>

                {/* Trường Số CCCD */}
                <div className="mb-4">
                  <label htmlFor="cccd" className="block text-sm font-semibold text-gray-600 mb-2">
                    Số CCCD <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="cccd"
                    {...formik.getFieldProps('cccd')}
                    className={`w-full px-4 py-2 border rounded-lg outline-none transition focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                      formik.touched.cccd && formik.errors.cccd 
                        ? 'border-red-500 bg-red-50' 
                        : 'border-gray-300'
                    }`}
                    placeholder="Nhập 12 chữ số trên thẻ"
                  />
                  <p className="text-xs text-gray-400 mt-1">
                    Yêu cầu chính xác 12 chữ số.
                  </p>
                  {formik.touched.cccd && formik.errors.cccd && (
                    <div className="text-sm text-red-500 mt-1">
                      {formik.errors.cccd}
                    </div>
                  )}
                </div>

                {/* Trường Thu nhập */}
                <div className="mb-6">
                  <label htmlFor="monthlyIncome" className="block text-sm font-semibold text-gray-600 mb-2">
                    Thu nhập hàng tháng (VND) <span className="text-red-500">*</span>
                  </label>
                  <div className="relative flex rounded-lg shadow-sm">
                    <input
                      type="text"
                      id="monthlyIncome"
                      {...formik.getFieldProps('monthlyIncome')}
                      className={`w-full pl-4 pr-12 py-2 border rounded-lg outline-none transition focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                        formik.touched.monthlyIncome && formik.errors.monthlyIncome 
                          ? 'border-red-500 bg-red-50' 
                          : 'border-gray-300'
                      }`}
                      placeholder="Nhập số tiền thu nhập"
                    />
                    <span className="absolute inset-y-0 right-0 flex items-center pr-4 text-gray-400 bg-gray-50 border-l border-gray-300 rounded-r-lg px-3">
                      đ
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">
                    Yêu cầu thu nhập tối thiểu từ 5.000.000đ trở lên.
                  </p>
                  {formik.touched.monthlyIncome && formik.errors.monthlyIncome && (
                    <div className="text-sm text-red-500 mt-1">
                      {formik.errors.monthlyIncome}
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-3">
                  <button 
                    type="submit" 
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg shadow transition"
                  >
                    Gửi Đăng Ký
                  </button>
                  <button 
                    type="button" 
                    onClick={() => formik.resetForm()}
                    className="w-full bg-transparent hover:bg-gray-50 text-gray-500 hover:text-gray-700 font-medium py-2 px-4 rounded-lg border border-gray-200 transition text-sm"
                  >
                    Xóa Form
                  </button>
                </div>

              </form>
            </div>

          </div>
        </div>
      </div>

      {/* Modal hiển thị dữ liệu gửi đi thành công (Output) */}
      {submittedData && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl border border-gray-100 animate-in fade-in zoom-in duration-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800">Đăng Ký Thành Công!</h3>
            </div>
            
            <p className="text-sm text-gray-600 mb-4">
              Dữ liệu của bạn đã được kiểm duyệt hợp lệ qua Yup Schema và sẵn sàng gửi lên Server:
            </p>

            <div className="bg-gray-50 p-4 rounded-xl mb-6 border border-gray-200 font-mono text-sm text-gray-700">
              <pre>{JSON.stringify(submittedData, null, 2)}</pre>
            </div>

            <button 
              type="button"
              onClick={() => setSubmittedData(null)}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition"
            >
              Đóng
            </button>
          </div>
        </div>
      )}
    </div>
  );
}