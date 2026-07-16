import { useState, useRef } from 'react';
import { useForm } from 'react-hook-form';

interface BlogFormInput {
  title: string;
  category: string;
  content: string;
}

export default function BlogEditor() {
  const [submittedData, setSubmittedData] = useState<BlogFormInput | null>(null);
  
  // Biến đếm số lần render để chứng minh tính hiệu quả của Uncontrolled Component
  const renderCount = useRef(0);
  renderCount.current += 1;
  
  // Khởi tạo React Hook Form
  const { 
    register, 
    handleSubmit, 
    formState: { errors }, 
    reset 
  } = useForm<BlogFormInput>({
    defaultValues: {
      title: '',
      category: '',
      content: '',
    }
  });

  const onSubmit = (data: BlogFormInput) => {
    setSubmittedData(data);
  };

  const handleReset = () => {
    reset();
    setSubmittedData(null);
  };

  return (
    <div className="container mx-auto my-12 px-4 relative max-w-4xl">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Cột trái: Form soạn thảo */}
        <div className="lg:col-span-2">
          <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-150">
            {/* Header Form */}
            <div className="bg-slate-900 text-white p-6 relative">
              <h3 className="text-xl font-bold mb-1">Soạn Thảo Bài Viết</h3>
              <p className="text-sm opacity-70">Sử dụng Uncontrolled Component (React Hook Form)</p>
              
              {/* Badge hiển thị Render Count */}
              <div className="absolute top-6 right-6 bg-emerald-500 text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1 shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                </span>
                Số lần render: {renderCount.current}
              </div>
            </div>

            {/* Body Form */}
            <div className="p-6">
              <form onSubmit={handleSubmit(onSubmit)}>
                
                {/* Tiêu đề bài viết */}
                <div className="mb-5">
                  <label htmlFor="title" className="block text-sm font-semibold text-gray-700 mb-2">
                    Tiêu đề bài viết <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="title"
                    {...register('title', {
                      required: 'Tiêu đề bài viết là bắt buộc',
                      minLength: {
                        value: 10,
                        message: 'Tiêu đề phải có ít nhất 10 ký tự',
                      },
                    })}
                    className={`w-full px-4 py-2.5 border rounded-lg outline-none transition focus:ring-2 focus:ring-slate-800 focus:border-slate-800 ${
                      errors.title ? 'border-red-500 bg-red-50' : 'border-gray-300'
                    }`}
                    placeholder="Nhập tiêu đề thu hút người đọc..."
                  />
                  {errors.title && (
                    <div className="text-sm text-red-500 mt-1.5 font-medium">
                      {errors.title.message}
                    </div>
                  )}
                </div>

                {/* Danh mục bài viết */}
                <div className="mb-5">
                  <label htmlFor="category" className="block text-sm font-semibold text-gray-700 mb-2">
                    Danh mục bài viết <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="category"
                    {...register('category', {
                      required: 'Vui lòng chọn danh mục bài viết',
                    })}
                    className={`w-full px-4 py-2.5 border rounded-lg outline-none transition focus:ring-2 focus:ring-slate-800 focus:border-slate-800 bg-white ${
                      errors.category ? 'border-red-500 bg-red-50' : 'border-gray-300'
                    }`}
                  >
                    <option value="">-- Chọn danh mục --</option>
                    <option value="Công nghệ">Công nghệ (Technology)</option>
                    <option value="Đời sống">Đời sống (Lifestyle)</option>
                    <option value="Kinh doanh">Kinh doanh (Business)</option>
                    <option value="Giáo dục">Giáo dục (Education)</option>
                  </select>
                  {errors.category && (
                    <div className="text-sm text-red-500 mt-1.5 font-medium">
                      {errors.category.message}
                    </div>
                  )}
                </div>

                {/* Nội dung bài viết */}
                <div className="mb-6">
                  <label htmlFor="content" className="block text-sm font-semibold text-gray-700 mb-2">
                    Nội dung chi tiết <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="content"
                    rows={8}
                    {...register('content', {
                      required: 'Nội dung bài viết là bắt buộc',
                      minLength: {
                        value: 50,
                        message: 'Nội dung quá ngắn (yêu cầu tối thiểu 50 ký tự)',
                      },
                    })}
                    className={`w-full px-4 py-2.5 border rounded-lg outline-none transition focus:ring-2 focus:ring-slate-800 focus:border-slate-800 font-mono text-sm leading-relaxed ${
                      errors.content ? 'border-red-500 bg-red-50' : 'border-gray-300'
                    }`}
                    placeholder="Soạn thảo nội dung bài viết của bạn tại đây (ít nhất 50 ký tự)..."
                  />
                  <div className="flex justify-between items-center mt-1.5">
                    <p className="text-xs text-gray-400">
                      Mẹo: Nhập liệu ở đây sẽ KHÔNG làm tăng số lần render phía trên!
                    </p>
                    {errors.content && (
                      <span className="text-sm text-red-500 font-medium">
                        {errors.content.message}
                      </span>
                    )}
                  </div>
                </div>

                {/* Các nút bấm */}
                <div className="flex gap-4">
                  <button 
                    type="submit" 
                    className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 px-6 rounded-lg shadow-md transition"
                  >
                    Đăng Bài Viết
                  </button>
                  <button 
                    type="button" 
                    onClick={handleReset}
                    className="bg-transparent hover:bg-gray-50 text-gray-500 hover:text-gray-700 font-semibold py-3 px-6 rounded-lg border border-gray-200 transition"
                  >
                    Reset Form
                  </button>
                </div>

              </form>
            </div>
          </div>
        </div>

        {/* Cột phải: Live Preview / Output */}
        <div className="lg:col-span-1">
          <div className="bg-slate-50 border border-dashed border-gray-300 rounded-2xl p-6 h-full flex flex-col justify-between min-h-[300px]">
            <div>
              <h4 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                Xem Trước Output
              </h4>
              <p className="text-sm text-gray-500 mb-4">
                Dữ liệu bài viết hợp lệ khi submit (Output của biểu mẫu):
              </p>
              
              {submittedData ? (
                <div className="space-y-4">
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-150">
                    <span className="inline-block bg-slate-100 text-slate-700 text-xs font-semibold px-2.5 py-1 rounded-md mb-2">
                      {submittedData.category}
                    </span>
                    <h5 className="text-base font-bold text-gray-900 mb-2 leading-tight">
                      {submittedData.title}
                    </h5>
                    <p className="text-sm text-gray-600 line-clamp-3 leading-relaxed break-words font-mono">
                      {submittedData.content}
                    </p>
                  </div>

                  <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-emerald-400 font-mono text-xs overflow-x-auto shadow-inner">
                    <div className="text-gray-400 mb-1">// Dữ liệu JSON gửi đi:</div>
                    <pre>{JSON.stringify(submittedData, null, 2)}</pre>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-gray-400 text-center">
                  <svg className="w-12 h-12 mb-3 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <p className="text-sm">Chưa có dữ liệu bài viết.</p>
                  <p className="text-xs opacity-75 mt-1">Vui lòng điền thông tin hợp lệ và nhấn Đăng Bài Viết.</p>
                </div>
              )}
            </div>

            {submittedData && (
              <div className="mt-6 pt-4 border-t border-gray-200">
                <div className="text-xs text-slate-500 flex items-center gap-1.5 justify-center">
                  <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Đã kiểm chuẩn thành công bằng React Hook Form
                </div>
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
}
