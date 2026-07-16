import { useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import type { SubmitHandler } from 'react-hook-form';
import './App.css';

interface Item {
  name: string;
  price: number;
}

interface FormValues {
  planName: string;
  items: Item[];
}

function App() {
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      planName: '',
      items: [{ name: '', price: 0 }] // Bắt đầu với 1 món đồ mặc định
    }
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'items'
  });

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    // Kiểm tra bẫy dữ liệu: Không cho phép submit nếu mảng rỗng (0 món đồ)
    if (!data.items || data.items.length === 0) {
      setSubmitError("Hệ thống không cho phép lưu kế hoạch khi danh sách món đồ trống!");
      setSubmittedData(null);
      return;
    }

    setSubmitError(null);
    setSubmittedData(data);
  };

  return (
    <div className="container">
      <h1 className="title">Lập Kế Hoạch Chi Tiêu</h1>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        {/* Nhập tên kế hoạch chi tiêu */}
        <div className="form-group">
          <label className="form-label" htmlFor="planName">
            Tên kế hoạch chi tiêu:
          </label>
          <input
            id="planName"
            type="text"
            className="form-input"
            placeholder="Ví dụ: Mua đồ dùng cá nhân tháng 7"
            {...register('planName', {
              required: "Vui lòng nhập tên kế hoạch chi tiêu"
            })}
          />
          {errors.planName && (
            <span className="error-text">{errors.planName.message}</span>
          )}
        </div>

        {/* Khai báo danh sách món đồ cần mua */}
        <div className="items-container">
          <div className="items-header">
            <h3 className="items-title">Danh sách món đồ cần mua</h3>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                append({ name: '', price: 0 });
                setSubmitError(null); // Ẩn lỗi mảng trống nếu người dùng thêm đồ
              }}
            >
              + Thêm món đồ
            </button>
          </div>

          {/* Hiển thị lỗi hệ thống khi danh sách trống */}
          {submitError && (
            <div className="error-banner">
              ⚠️ {submitError}
            </div>
          )}

          {fields.length === 0 ? (
            <div className="empty-state">
              Danh sách trống. Vui lòng nhấn nút "Thêm món đồ" để bắt đầu!
            </div>
          ) : (
            fields.map((field, index) => (
              <div key={field.id} className="item-row">
                {/* Trường nhập Tên món đồ */}
                <div className="item-field">
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Tên món đồ (ví dụ: Sách, Bút...)"
                    {...register(`items.${index}.name` as const, {
                      required: "Tên món đồ không được để trống"
                    })}
                  />
                  {errors.items?.[index]?.name && (
                    <span className="error-text">
                      {errors.items[index]?.name?.message}
                    </span>
                  )}
                </div>

                {/* Trường nhập Giá tiền */}
                <div className="item-field item-price-field">
                  <input
                    type="number"
                    className="form-input"
                    placeholder="Giá tiền"
                    {...register(`items.${index}.price` as const, {
                      required: "Giá tiền không được để trống",
                      valueAsNumber: true,
                      min: {
                        value: 1000,
                        message: "Giá tiền tối thiểu là 1,000 VNĐ"
                      }
                    })}
                  />
                  {errors.items?.[index]?.price && (
                    <span className="error-text">
                      {errors.items[index]?.price?.message}
                    </span>
                  )}
                </div>

                {/* Nút Xóa món đồ */}
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={() => remove(index)}
                  title="Xóa dòng này"
                >
                  Xóa
                </button>
              </div>
            ))
          )}
        </div>

        {/* Nút Submit Form */}
        <button type="submit" className="btn btn-primary btn-submit">
          Lưu Kế Hoạch Chi Tiêu
        </button>
      </form>

      {/* Hiển thị kết quả JSON sau khi Submit thành công */}
      {submittedData && (
        <div className="output-container">
          <h4 className="output-title">Dữ liệu Kế Hoạch (JSON Output):</h4>
          <pre className="output-pre">
            {JSON.stringify(submittedData, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}

export default App;
