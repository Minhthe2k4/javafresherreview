import fs from 'fs';
import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType } from 'docx';

const doc = new Document({
  sections: [
    {
      properties: {},
      children: [
        new Paragraph({
          text: 'TÀI LIỆU HỌC TẬP REACTTUTORIAL5',
          heading: HeadingLevel.TITLE,
          alignment: AlignmentType.CENTER,
        }),
        new Paragraph({
          children: [
            new TextRun({ text: 'Project: ', bold: true }),
            new TextRun({ text: 'ReactTutorial5' }),
          ],
        }),
        new Paragraph({
          children: [
            new TextRun({ text: 'Chủ đề: ', bold: true }),
            new TextRun({ text: 'React Hook Form và validation form trong React' }),
          ],
        }),
        new Paragraph({ text: '---' }),

        new Paragraph({ text: '1. Mục tiêu của dự án', heading: HeadingLevel.HEADING_1 }),
        new Paragraph({ text: 'Dự án này tập trung vào cách xử lý form trong React bằng React Hook Form, nhằm mục đích học các kỹ năng:' }),
        new Paragraph({ text: '• Đăng ký input bằng register()' }),
        new Paragraph({ text: '• Xử lý submit bằng handleSubmit()' }),
        new Paragraph({ text: '• Hiển thị lỗi validation bằng formState.errors' }),
        new Paragraph({ text: '• Reset form bằng reset()' }),
        new Paragraph({ text: '• Viết validation tùy chỉnh và validation bất đồng bộ' }),
        new Paragraph({ text: '• Kiểm tra lỗi phức tạp như password và confirmPassword' }),

        new Paragraph({ text: '2. Công nghệ sử dụng', heading: HeadingLevel.HEADING_1 }),
        new Paragraph({ text: '• React 19' }),
        new Paragraph({ text: '• Vite' }),
        new Paragraph({ text: '• react-hook-form' }),
        new Paragraph({ text: '• JavaScript ES6+' }),
        new Paragraph({ text: '• JSX và HTML form' }),

        new Paragraph({ text: '3. Phân tích file chính src/App.jsx', heading: HeadingLevel.HEADING_1 }),
        new Paragraph({ text: 'File src/App.jsx là nơi xây dựng form và logic validation của dự án.' }),
        new Paragraph({ text: '3.1. Khởi tạo form với useForm()', heading: HeadingLevel.HEADING_2 }),
        new Paragraph({ text: 'Đoạn mã chính: const { register, handleSubmit, watch, formState: { errors }, reset } = useForm({ mode: "onChange" });' }),
        new Paragraph({ text: 'Giải thích:' }),
        new Paragraph({ text: '• register(): đăng ký input để React Hook Form quản lý giá trị và validation' }),
        new Paragraph({ text: '• handleSubmit(): chạy logic khi form hợp lệ' }),
        new Paragraph({ text: '• watch(): theo dõi giá trị của field hoặc toàn bộ form' }),
        new Paragraph({ text: '• formState.errors: lưu các message lỗi' }),
        new Paragraph({ text: '• reset(): làm mới lại form' }),
        new Paragraph({ text: '• mode: "onChange": validation chạy ngay khi người dùng nhập' }),

        new Paragraph({ text: '3.2. Xử lý submit', heading: HeadingLevel.HEADING_2 }),
        new Paragraph({ text: 'Hàm onSubmit nhận dữ liệu data sau khi form hợp lệ, ví dụ: alert(JSON.stringify(data));' }),
        new Paragraph({ text: 'Giải thích:' }),
        new Paragraph({ text: '• data là object chứa các trường đã nhập' }),
        new Paragraph({ text: '• JSON.stringify(data) chuyển object sang chuỗi JSON để hiển thị hoặc lưu' }),
        new Paragraph({ text: '• alert() giúp kiểm tra nhanh kết quả nhập liệu' }),

        new Paragraph({ text: '3.3. Validation tùy chỉnh', heading: HeadingLevel.HEADING_2 }),
        new Paragraph({ text: 'Project cho thấy cách tạo validation riêng bằng validate:' }),
        new Paragraph({ text: '• validateName(value): nếu value === "admin" thì báo lỗi "Admin is not allowed"' }),
        new Paragraph({ text: '• isNotNumber: kiểm tra tên không được là số' }),
        new Paragraph({ text: '• checkUsername: kiểm tra username đã tồn tại' }),
        new Paragraph({ text: 'Bản chất của validation tùy chỉnh là viết logic theo nghiệp vụ riêng của ứng dụng.' }),

        new Paragraph({ text: '3.4. Validation bất đồng bộ', heading: HeadingLevel.HEADING_2 }),
        new Paragraph({ text: 'Ví dụ trong project dùng async để mô phỏng kiểm tra username trên server:' }),
        new Paragraph({ text: 'await new Promise((resolve) => setTimeout(resolve, 1000));' }),
        new Paragraph({ text: 'return existingUsernames.includes(username);' }),
        new Paragraph({ text: 'Điều này rất quan trọng khi cần kiểm tra dữ liệu ở backend hoặc API mà không làm gián đoạn giao diện.' }),

        new Paragraph({ text: '3.5. Validation theo từng field', heading: HeadingLevel.HEADING_2 }),
        new Paragraph({ text: 'Các rule được áp dụng trong project:' }),
        new Paragraph({ text: '• required: bắt buộc nhập' }),
        new Paragraph({ text: '• minLength: giới hạn độ dài tối thiểu' }),
        new Paragraph({ text: '• pattern: kiểm tra định dạng email' }),
        new Paragraph({ text: '• validate: so sánh password và confirmPassword' }),
        new Paragraph({ text: 'Khi có lỗi, React Hook Form lưu message lỗi vào errors.<field>.message' }),

        new Paragraph({ text: '4. Các kiến thức quan trọng đã học', heading: HeadingLevel.HEADING_1 }),
        new Paragraph({ text: '4.1. Form trong React', heading: HeadingLevel.HEADING_2 }),
        new Paragraph({ text: 'React form có thể xử lý theo 2 cách: state thủ công và dùng thư viện hỗ trợ. Với React Hook Form, code sẽ ngắn gọn, dễ bảo trì hơn và ít lỗi hơn.' }),

        new Paragraph({ text: '4.2. React Hook Form là gì?', heading: HeadingLevel.HEADING_2 }),
        new Paragraph({ text: 'React Hook Form giúp:' }),
        new Paragraph({ text: '• Quản lý giá trị của từng input' }),
        new Paragraph({ text: '• Tự động validate dữ liệu' }),
        new Paragraph({ text: '• Dễ thêm logic kiểm tra đặc biệt' }),
        new Paragraph({ text: '• Giảm lượng code boilerplate' }),

        new Paragraph({ text: '4.3. Validation phổ biến', heading: HeadingLevel.HEADING_2 }),
        new Paragraph({ text: 'Project minh họa nhiều loại validation:' }),
        new Paragraph({ text: '• required: bắt buộc phải nhập' }),
        new Paragraph({ text: '• minLength / maxLength: giới hạn chiều dài' }),
        new Paragraph({ text: '• pattern: kiểm tra định dạng (email, số, regex)' }),
        new Paragraph({ text: '• validate: custom rule theo nghiệp vụ' }),
        new Paragraph({ text: '• async validate: kiểm tra dữ liệu qua API giả lập' }),

        new Paragraph({ text: '4.4. So sánh validation thủ công và dùng hook', heading: HeadingLevel.HEADING_2 }),
        new Paragraph({ text: 'Khi viết form bằng state thủ công, bạn phải tạo state cho từng field và xử lý lỗi riêng. Với React Hook Form, bạn chỉ cần register và validation rules, giúp code dễ đọc hơn rất nhiều.' }),

        new Paragraph({ text: '4.5. watch() và cross-field validation', heading: HeadingLevel.HEADING_2 }),
        new Paragraph({ text: 'watch("password") được dùng để so sánh password và confirmPassword. Đây là ví dụ điển hình của validation phụ thuộc giữa các field trong cùng form.' }),

        new Paragraph({ text: '4.6. Reset form', heading: HeadingLevel.HEADING_2 }),
        new Paragraph({ text: 'reset() được dùng để xóa dữ liệu đã nhập và xóa lỗi. Nó rất hữu ích khi form cần reset sau khi submit thành công hoặc người dùng bấm nút Reset.' }),

        new Paragraph({ text: '5. Ý nghĩa thực tế của project', heading: HeadingLevel.HEADING_1 }),
        new Paragraph({ text: 'Dự án này rất thực tế, ứng dụng cho các tính năng sau:' }),
        new Paragraph({ text: '• Đăng ký tài khoản' }),
        new Paragraph({ text: '• Đăng nhập' }),
        new Paragraph({ text: '• Cập nhật hồ sơ cá nhân' }),
        new Paragraph({ text: '• Đặt hàng / thanh toán' }),
        new Paragraph({ text: '• Quản lý thông tin khách hàng' }),

        new Paragraph({ text: '6. Bài tập luyện thêm', heading: HeadingLevel.HEADING_1 }),
        new Paragraph({ text: '1. Tạo form đăng ký gồm fullName, email, phone, password, confirmPassword.' }),
        new Paragraph({ text: '2. Viết validation email bằng regex và bắt buộc nhập tất cả trường.' }),
        new Paragraph({ text: '3. Thêm async validation kiểm tra username đã tồn tại trong danh sách cố định.' }),
        new Paragraph({ text: '4. Tạo form login với validate email và mật khẩu tối thiểu 6 ký tự.' }),
        new Paragraph({ text: '5. Tạo form cập nhật profile, có chức năng reset và hiển thị thông báo thành công sau submit.' }),
        new Paragraph({ text: '6. Viết form đặt hàng với validate tên, địa chỉ, số điện thoại và tổng tiền tối thiểu.' }),
        new Paragraph({ text: '7. Tạo form đăng ký có checkbox đồng ý điều khoản, bắt buộc tick trước khi submit.' }),
        new Paragraph({ text: '8. Thiết kế form nhiều bước và dùng watch() để xem preview dữ liệu nhập realtime.' }),
        new Paragraph({ text: '9. Tạo form đánh giá sản phẩm với điểm số 1-5 và validate số ngoài phạm vi.' }),
        new Paragraph({ text: '10. Tạo form đổi mật khẩu với validate mật khẩu cũ, mật khẩu mới, confirm mật khẩu mới.' }),

        new Paragraph({ text: '7. Tổng kết', heading: HeadingLevel.HEADING_1 }),
        new Paragraph({ text: 'ReactTutorial5 là một dự án nền tảng giúp người học hiểu rõ cách xử lý form trong React bằng React Hook Form. Những kiến thức quan trọng cần nhớ bao gồm register, handleSubmit, watch, errors, reset, validation rules, async validation và cross-field validation.' }),
        new Paragraph({ text: '8. Ghi chú học tập', heading: HeadingLevel.HEADING_1 }),
        new Paragraph({ text: '• Nên luyện tập với nhiều loại form khác nhau để nhớ cú pháp' }),
        new Paragraph({ text: '• Validation nên có message rõ ràng và dễ hiểu' }),
        new Paragraph({ text: '• Nếu cần kiểm tra dữ liệu ở server thì dùng async validation' }),
        new Paragraph({ text: '• Nên thực hành watch() và so sánh password/confirmPassword' }),
        new Paragraph({ text: '• Reset form cần được dùng đúng lúc để trải nghiệm người dùng tốt hơn' }),

        new Paragraph({ text: 'Tài liệu được tổng hợp dựa trên mã nguồn trong src/App.jsx và kiến thức thực hành của dự án.', italic: true }),
      ],
    },
  ],
});

const outputPath = 'ReactTutorial5_Document.docx';
const buffer = await Packer.toBuffer(doc);
fs.writeFileSync(outputPath, buffer);
console.log(`File Word đã được tạo: ${outputPath}`);
