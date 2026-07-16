import { useEffect, useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import './App.css';

// Interface cho form values
interface StudentScoreInput {
  score: string;
}

interface FormValues {
  maMonHoc: string;
  siso: string;
  students: StudentScoreInput[];
}

// Interface cho kết quả submission
interface StudentScoreFormatted {
  studentId: string;
  score: number;
}

interface GradeStats {
  average: number;
  max: number;
  min: number;
  passed: number;
  failed: number;
  passRate: number;
}

interface SubmissionResult {
  maMonHoc: string;
  siso: number;
  students: StudentScoreFormatted[];
  stats: GradeStats;
}

// Định nghĩa Yup validation schema
const validationSchema = yup.object().shape({
  maMonHoc: yup.string()
    .required('Mã môn học là bắt buộc')
    .matches(/^[A-Z0-9]+$/, 'Mã môn học chỉ gồm chữ cái viết hoa và số, không chứa khoảng trắng hoặc kí tự đặc biệt'),
  siso: yup.string()
    .required('Sĩ số là bắt buộc')
    .test('isValidSiso', 'Sĩ số không hợp lệ', (value) => {
      if (!value) return false;
      const num = Number(value);
      // Bẫy dữ liệu: Sĩ số phải là số nguyên, lớn hơn 0 và không quá 100
      return Number.isInteger(num) && num > 0 && num <= 100;
    }),
  students: yup.array().of(
    yup.object().shape({
      score: yup.string()
        .required('Bắt buộc nhập điểm')
        .test('isValidScore', 'Điểm phải từ 0.0 đến 10.0', (value) => {
          if (value === undefined || value === null || value === '') return false;
          // Hỗ trợ cả dấu phẩy của người Việt (7,5 -> 7.5)
          const normalized = value.replace(',', '.');
          const num = Number(normalized);
          return !isNaN(num) && num >= 0 && num <= 10;
        })
    })
  )
});

function App() {
  const [result, setResult] = useState<SubmissionResult | null>(null);

  // Khởi tạo useForm từ react-hook-form kết hợp yup resolver
  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    trigger,
    formState: { errors }
  } = useForm<FormValues>({
    resolver: yupResolver(validationSchema) as any,
    defaultValues: {
      maMonHoc: '',
      siso: '',
      students: []
    },
    mode: 'onChange' // Validate real-time để người dùng thấy lỗi ngay lập tức
  });

  // Sử dụng useFieldArray để quản lý danh sách ô điểm động
  const { fields, append, remove, replace } = useFieldArray({
    control,
    name: 'students'
  });

  // Theo dõi giá trị Sĩ số để điều chỉnh số lượng input điểm thi
  const sisoValue = watch('siso');
  const sisoNum = parseInt(sisoValue, 10);
  const isSisoValid = !isNaN(sisoNum) && sisoNum > 0 && Number.isInteger(sisoNum);

  useEffect(() => {
    // Nếu sĩ số hợp lệ thì tự động tạo/bớt các ô điểm tương ứng
    if (isSisoValid) {
      const currentCount = fields.length;
      const targetCount = Math.min(sisoNum, 100); // Giới hạn tối đa 100 học sinh để tránh lag

      if (targetCount > currentCount) {
        // Thêm các ô nhập điểm còn thiếu
        for (let i = currentCount; i < targetCount; i++) {
          append({ score: '' });
        }
      } else if (targetCount < currentCount) {
        // Xóa bớt các ô thừa
        for (let i = currentCount - 1; i >= targetCount; i--) {
          remove(i);
        }
      }
    } else {
      // Bẫy dữ liệu: Sĩ số <= 0 hoặc trống -> Khóa mảng nhập điểm, xóa hết các trường đang có
      if (fields.length > 0) {
        replace([]);
      }
    }
  }, [sisoValue, isSisoValid, fields.length, append, remove, replace]);

  // Xử lý khi Submit form thành công
  const onSubmitHandler = (data: FormValues) => {
    const formattedStudents = data.students.map((s, index) => ({
      studentId: `SV${String(index + 1).padStart(2, '0')}`,
      score: parseFloat(s.score.replace(',', '.'))
    }));

    const scoresOnly = formattedStudents.map(s => s.score);
    const total = scoresOnly.reduce((sum, val) => sum + val, 0);
    const average = total / scoresOnly.length;
    const max = Math.max(...scoresOnly);
    const min = Math.min(...scoresOnly);
    const passed = formattedStudents.filter(s => s.score >= 5.0).length;
    const failed = formattedStudents.length - passed;

    setResult({
      maMonHoc: data.maMonHoc.toUpperCase(),
      siso: formattedStudents.length,
      students: formattedStudents,
      stats: {
        average: Number(average.toFixed(2)),
        max,
        min,
        passed,
        failed,
        passRate: Number(((passed / formattedStudents.length) * 100).toFixed(1))
      }
    });
  };

  // Reset form
  const handleReset = () => {
    setValue('maMonHoc', '');
    setValue('siso', '');
    replace([]);
    setResult(null);
  };

  // Tự động chuyển đổi Mã môn học sang chữ in hoa khi người dùng gõ
  const handleMaMonHocChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const uppercaseVal = e.target.value.toUpperCase();
    setValue('maMonHoc', uppercaseVal);
    trigger('maMonHoc');
  };

  return (
    <div className="lms-kiosk">
      <header className="lms-header">
        <h1>Mini LMS - Kiosk Quản lý Chấm điểm</h1>
        <p className="subtitle">Hệ thống nhập điểm cuối kỳ dành cho Giảng viên (Đảm bảo kiểm chuẩn Yup Schema)</p>
      </header>

      <div className="lms-layout">
        {/* CỘT TRÁI: FORM NHẬP LIỆU */}
        <section className="form-section shadow-box">
          <h2 className="section-title">Thông tin bảng điểm</h2>
          
          <form onSubmit={handleSubmit(onSubmitHandler)} noValidate>
            <div className="form-group">
              <label htmlFor="maMonHoc">Mã môn học <span className="required">*</span></label>
              <input
                id="maMonHoc"
                type="text"
                placeholder="Ví dụ: PRF192, MAD101"
                {...register('maMonHoc')}
                onChange={handleMaMonHocChange}
                className={errors.maMonHoc ? 'input-error' : ''}
              />
              {errors.maMonHoc && (
                <span className="error-message">{errors.maMonHoc.message}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="siso">Số lượng sinh viên dự thi (Sĩ số) <span className="required">*</span></label>
              <input
                id="siso"
                type="text"
                placeholder="Nhập số nguyên lớn hơn 0"
                {...register('siso')}
                className={errors.siso ? 'input-error' : ''}
              />
              {errors.siso && (
                <span className="error-message">{errors.siso.message}</span>
              )}
            </div>

            {/* MẢNG DANH SÁCH ĐIỂM THI */}
            <div className="score-list-container">
              <label className="list-label">Danh sách điểm thành phần</label>
              
              {!isSisoValid ? (
                // TRẠNG THÁI KHÓA (Sĩ số <= 0 hoặc trống)
                <div className="locked-panel">
                  <div className="lock-icon">🔒</div>
                  <p className="lock-title">Mảng nhập điểm đang khóa</p>
                  <p className="lock-desc">
                    {sisoValue && Number(sisoValue) <= 0 
                      ? 'Sĩ số không hợp lệ. Vui lòng nhập sĩ số > 0 để mở khóa.' 
                      : 'Vui lòng nhập sĩ số hợp lệ ở trên để khởi tạo danh sách nhập điểm.'}
                  </p>
                </div>
              ) : (
                // TRẠNG THÁI MỞ KHÓA (Hiển thị các ô nhập điểm tương ứng)
                <div className="scores-grid-wrapper">
                  <p className="hint-text">Đã mở khóa. Vui lòng nhập điểm (từ 0.0 đến 10.0) cho từng sinh viên:</p>
                  <div className="scores-grid">
                    {fields.map((field, index) => (
                      <div key={field.id} className="score-input-card">
                        <div className="student-label">Sinh viên {String(index + 1).padStart(2, '0')}</div>
                        <input
                          type="text"
                          placeholder="0.0 - 10.0"
                          {...register(`students.${index}.score` as const)}
                          className={errors.students?.[index]?.score ? 'input-error score-field' : 'score-field'}
                        />
                        {errors.students?.[index]?.score && (
                          <span className="field-error-message">
                            {errors.students[index]?.score?.message}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* NÚT THAO TÁC */}
            <div className="form-actions">
              <button 
                type="submit" 
                className="btn-submit"
                disabled={!isSisoValid || fields.length === 0}
              >
                💾 Xác nhận & Lưu điểm
              </button>
              <button 
                type="button" 
                className="btn-reset" 
                onClick={handleReset}
              >
                🔄 Reset Form
              </button>
            </div>
          </form>
        </section>

        {/* CỘT PHẢI: LƯU ĐỒ TƯƠNG TÁC & KẾT QUẢ THỐNG KÊ */}
        <section className="side-section">
          {/* LƯU ĐỒ TƯƠNG TÁC (Yêu cầu đánh giá bài tập 10) */}
          <div className="flowchart-card shadow-box">
            <h2 className="section-title">Lưu đồ tương tác (Flowchart)</h2>
            <p className="flowchart-desc">Theo dõi luồng xử lý tương tác giữa ô Sĩ số và việc render danh sách điểm:</p>
            
            <div className="flowchart">
              {/* Bước 1 */}
              <div className="flow-step active-step">
                <span className="step-num">1</span>
                <span className="step-text">Nhập Sĩ số vào Form</span>
              </div>
              <div className="flow-arrow">⬇️</div>

              {/* Bước 2 - Điều kiện */}
              <div className={`flow-decision ${sisoValue !== '' ? 'checking' : ''}`}>
                <span className="step-text">Kiểm tra: Sĩ số &gt; 0?</span>
              </div>
              
              <div className="flow-split">
                {/* Nhánh Sai */}
                <div className={`flow-branch left-branch ${(!isSisoValid && sisoValue !== '') ? 'branch-active-red' : ''}`}>
                  <div className="flow-arrow-horizontal">⬅️ Sai (Sĩ số &le; 0)</div>
                  <div className="flow-step error-step">
                    <span className="step-icon">❌</span>
                    <span className="step-text">Báo lỗi: "Sĩ số không hợp lệ" & Khóa mảng nhập điểm</span>
                  </div>
                </div>

                {/* Nhánh Đúng */}
                <div className={`flow-branch right-branch ${(isSisoValid) ? 'branch-active-green' : ''}`}>
                  <div className="flow-arrow-horizontal">Đúng (Sĩ số &gt; 0) ➡️</div>
                  <div className="flow-step success-step">
                    <span className="step-icon">✔️</span>
                    <span className="step-text">Khởi tạo và mở khóa {isSisoValid ? sisoNum : 'N'} ô điểm</span>
                  </div>
                </div>
              </div>

              {/* Bước 3 */}
              <div className="flow-arrow">⬇️</div>
              <div className={`flow-step ${isSisoValid ? 'active-step' : ''}`}>
                <span className="step-num">3</span>
                <span className="step-text">Nhập điểm (0 - 10) & Submit</span>
              </div>
            </div>
          </div>

          {/* KẾT QUẢ THỐNG KÊ (Khi submit thành công) */}
          {result && (
            <div className="result-card shadow-box">
              <h2 className="section-title">📊 Kết quả thống kê học phần</h2>
              <div className="result-info">
                <p><strong>Môn học:</strong> <span className="badge">{result.maMonHoc}</span></p>
                <p><strong>Sĩ số:</strong> {result.siso} sinh viên</p>
              </div>

              <div className="stats-grid">
                <div className="stat-item">
                  <span className="stat-label">Điểm trung bình</span>
                  <span className="stat-value text-accent">{result.stats.average}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Tỷ lệ Đạt (≥ 5.0)</span>
                  <span className="stat-value text-green">{result.stats.passRate}%</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Đạt / Trượt</span>
                  <span className="stat-value">{result.stats.passed} / {result.stats.failed}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Cao nhất / Thấp nhất</span>
                  <span className="stat-value">{result.stats.max} / {result.stats.min}</span>
                </div>
              </div>

              <details className="raw-output-details">
                <summary>Xem dữ liệu JSON đầu ra (Submit Output)</summary>
                <pre className="code-block">
                  {JSON.stringify(result, null, 2)}
                </pre>
              </details>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default App;
