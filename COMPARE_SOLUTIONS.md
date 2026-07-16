# BÁO CÁO PHÂN TÍCH ĐA GIẢI PHÁP: LOGIC SCHEMA PHỤ THUỘC (BÀI TẬP 7)

Yêu cầu bài tập: Xây dựng form tuyển dụng có trường "Trạng thái việc làm" (Đã có việc / Đang tìm việc). 
- Nếu chọn "Đã có việc": Hiển thị thêm trường "Công ty hiện tại" và bắt buộc nhập.
- Nếu chọn "Đang tìm việc": Ẩn trường này và Schema bỏ qua lỗi (không bắt buộc).

Dưới đây là 2 giải pháp xử lý logic kiểm duyệt động này:

---

## GIẢI PHÁP 1: Sử dụng hàm validate thủ công trong Formik / React Hook Form

### Cách hoạt động:
Ở giải pháp này, chúng ta không định nghĩa toàn bộ logic kiểm tra thông qua Schema cố định. Thay vào đó, ta sử dụng một hàm kiểm chuẩn tự viết (custom validate function) nhận vào các giá trị hiện tại của form và trả về đối tượng chứa thông báo lỗi.

### Code minh họa (Formik):
```javascript
const validate = values => {
  const errors = {};
  if (!values.employmentStatus) {
    errors.employmentStatus = 'Vui lòng chọn trạng thái việc làm';
  }
  
  if (values.employmentStatus === 'employed') {
    if (!values.currentCompany) {
      errors.currentCompany = 'Tên công ty hiện tại là bắt buộc khi đã có việc';
    }
  }
  return errors;
};
```

### Ưu điểm:
- Rất linh hoạt và dễ hiểu, không cần học cú pháp đặc biệt của thư viện Validation (Yup).
- Dễ dàng debug bằng `console.log()` ngay trong hàm.

### Nhược điểm:
- Viết code dài dòng khi form có nhiều trường kiểm chuẩn khác nhau.
- Mất đi tính đồng bộ nếu các trường khác đã dùng Yup để validate.

---

## GIẢI PHÁP 2: Sử dụng hàm .when() của thư viện Yup (Khuyên dùng)

### Cách hoạt động:
Yup cung cấp phương thức `.when()` cho phép cấu hình một thuộc tính kiểm chuẩn dựa trên giá trị của một hoặc nhiều thuộc tính khác trong cùng Schema.

### Code minh họa:
```javascript
const validationSchema = Yup.object().shape({
  employmentStatus: Yup.string().required('Vui lòng chọn trạng thái việc làm'),
  currentCompany: Yup.string().when('employmentStatus', {
    is: 'employed',
    then: (schema) => schema.required('Tên công ty là bắt buộc khi đã có việc'),
    otherwise: (schema) => schema.notRequired()
  })
});
```

### Ưu điểm:
- Giữ toàn bộ quy tắc validate tập trung tại một nơi (Schema).
- Code ngắn gọn, chuyên nghiệp và đồng bộ.

### Nhược điểm:
- Cần hiểu cú pháp của Yup (như hàm `.when()`, phương thức `then` và `otherwise`).

---

## KẾT LUẬN & PHƯƠNG ÁN LỰA CHỌN
Em lựa chọn **Giải pháp 2 (Sử dụng hàm .when() của Yup)** để triển khai vào bài tập này, vì nó giúp code React gọn gàng hơn, tách biệt hoàn toàn phần xử lý giao diện và phần logic kiểm chuẩn dữ liệu (validation schema).
