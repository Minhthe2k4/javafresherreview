# Tóm tắt Kiến thức Dự án Spring Boot E-Commerce (sb-ecommerce)

Tài liệu này tóm tắt toàn bộ cấu trúc dự án, các chủ đề cốt lõi đã triển khai, cũng như tình trạng hiện tại của tính năng giở hàng (Cart) trong dự án **sb-ecommerce**. 

Bản Word chính thức đã được xuất ra tại địa chỉ:
**`e:\JavaFresherReview\Day36\sb-ecommerce\Spring_Boot_Ecommerce_Summary_Prompt.docx`**

---

## I. KIẾN TRÚC LAYERS TRONG DỰ ÁN

Dự án áp dụng mô hình phân lớp chuẩn (**Layered Architecture**) cho phép phân định rõ ràng các trách nhiệm của mã nguồn:

```mermaid
graph TD
    Client[Client Browser / Postman] -->|HTTP Request| Controller[Controller Layer]
    Controller -->|DTO| Service[Service Layer]
    Service -->|Entities| Repository[Repository Layer]
    Repository -->|SQL Queries| DB[(H2 InMemory Database)]
    MyGlobalExceptionHandler[MyGlobalExceptionHandler @RestControllerAdvice] -.->|Intercepts Exceptions| Controller
```

1. **Model (Entities)**: Biểu diễn các đối tượng thực tế trong Cơ sở dữ liệu thông qua JPA Mapping.
2. **Repository**: Kế thừa `JpaRepository` cung cấp tầng truy xuất dữ liệu rảnh tay cùng các query methods tự sinh.
3. **Service (Business Layer)**: Chứa logic cốt lõi của ứng dụng, ném Exceptions nghiệp vụ và thực hiện mapping thông tin qua `ModelMapper`.
4. **Controller (API Endpoints)**: Nhận điều hướng HTTP Requests, cấu hình `@Valid` kiểm tra tham số, phân quyền và xuất phản hồi dưới dạng `ResponseEntity`.
5. **Payload (DTOs)**: Trung chuyển dữ liệu an toàn lựa chọn, loại bỏ rủi ro tuần hoàn dữ liệu khi serialize quan hệ JPA.
6. **Global Exception Handler**: Bắt lỗi và chuẩn hóa JSON thông báo lỗi trả về cho Client.

---

## II. DANH SÁCH KIẾN THỨC VÀ CHỨC NĂNG ĐÃ TRIỂN KHAI

### 1. Phân tích JPA Entity & Relationships
Các bảng và sơ đồ quan hệ nghiệp vụ giữa các lớp thực tế:
- **Category & Product (Một-Nhiều)**: `@OneToMany(mappedBy = "category")` trong Category phối hợp `@ManyToOne` ở Product. Category định nghĩa phương thức `addProduct(Product product)` để giữ cấu trúc tham chiếu hai chiều đồng nhất.
- **User & Role / Address (Nhiều-Nhiều)**: Quan hệ đa-đa thông qua hai bảng liên kết trung gian là `@JoinTable` (`UserRole` và `UserAddress`).
- **User & Product (Một-Nhiều)**: Thiết lập quan hệ đại diện Seller đóng vai trò đăng bán danh sách sản phẩm.
- **User & Cart (Một-Một)**: User sở hữu một liên kết giỏ hàng duy nhất (`@OneToOne`).
- **Cart & CartItem / Product (Một-Nhiều & Nhiều-Một)**: Giỏ hàng nắm giữ danh sách các mặt hàng CartItem, mỗi CartItem trỏ tới một Product để tính toán số lượng (`quantity`) cùng đơn giá thực tế.

### 2. DTO Pattern & ModelMapper
- Cấu hình Bean `ModelMapper` tại `AppConfig` để chuyển đổi thực thể database sang DTO dễ dàng.
- **Ưu điểm**:
  - Tách biệt hiển thị và lưu trữ.
  - Ngăn chặn lỗi vòng lặp tuần tự (`StackOverflowError` / `Circular Dependency`) phát sinh từ vòng lặp ánh xạ của các quan hệ hai chiều.

### 3. Phân trang (Pagination) & Sắp xếp (Sorting)
- Triển khai sử dụng `Pageable`, `PageRequest` và `Sort` trên Repository.
- Quản trị các tham số qua các hằng số cụ thể trong `AppConstants` (`PAGE_NUMBER`, `PAGE_SIZE`, `SORT_CATEGORIES_BY`, `SORT_PRODUCTS_BY`, `SORT_CATEGORIES_DIRECTION`).
- Đóng gói dữ liệu ra client bằng các Response Wrapper: `CategoryResponse`, `ProductResponse` cung cấp đầy đủ thông tin nội dung danh sách kèm thông số bổ trợ (`totalPages`, `totalElements`, `lastPage`, v.v.).

### 4. Kiểm soát lỗi toàn cục (Global Exception Handling)
- `@RestControllerAdvice` trong class `MyGlobalExceptionHandler` quản lý ngoại lệ tập trung:
  - `MethodArgumentNotValidException`: Xử lý khi xác thực validator dữ liệu đầu vào thất bại, trả về chi tiết Map chứa lỗi theo từng trường với mã Http 400.
  - `ResourceNotFoundException`: Ngoại lệ tự thiết lập, xuất chuỗi thông báo dạng `"{Resource} not found with {field}: {value}"` dưới mã Http 404.
  - `APIException`: Định danh lỗi nghiệp vụ chung (như tạo danh mục bị trùng tên), trả mã Http 400.
  - Tất cả các lỗi ném ra đều được chuyển đổi về định dạng DTO `APIResponse` đồng bộ: `{ "message": "Thông tin lỗi", "status": false }`.

### 5. Xác thực và Phân quyền với Spring Security & Cookie-based JWT
- Bộ lọc `WebSecurityConfig` thiết lập chế độ Stateless.
- Mật khẩu người dùng được mã hóa an toàn thông qua mã hóa BCrypt (`BCryptPasswordEncoder`).
- **Cookie JWT**: Token được gửi về trình duyệt thông qua Cookie của HTTP thay vì trả về Header Token thông thường để tăng tính an toàn bảo mật. Đón và phân tích token tự động qua filter `AuthTokenFilter`.
- Tách biệt vai trò người dùng hệ thống (`ROLE_USER`, `ROLE_SELLER`, `ROLE_ADMIN`).
- Khởi chạy seed dữ liệu cơ bản tự động (`ROLE`, `user1`, `seller1`, `admin`...) bằng `CommandLineRunner` hỗ trợ phát triển.

### 6. Trạng thái chức năng Giỏ hàng (Cart)
Các file nghiệp vụ của Giỏ hàng bao gồm `CartController.java`, `CartService.java`, và `CartServiceImpl.java` hiện tại đang bị **comment out toàn bộ** hoặc để trống. Tính năng quản lý giỏ hàng này chưa hoàn thiện, rất thích hợp làm đối tượng bài tập thực hành.

---

## III. MASTER PROMPT GỬI CHO AI KHÁC ĐỂ TẠO BÀI TẬP

Dưới đây là nội dung Master Prompt bằng tiếng Việt được thiết kế tối ưu cho các LLMs khác (Gemini, ChatGPT, Claude) để tự động sinh bài tập thực hành sát sườn với mã nguồn hiện tại của dự án:

```markdown
[MASTER PROMPT]

Bạn là một Chuyên gia Đào tạo Lập trình Java Spring Boot cấp cao. Tôi cung cấp cho bạn thông tin cấu trúc mã nguồn và tóm tắt kiến thức của dự án Spring Boot E-Commerce backend (sb-ecommerce) của tôi ở phía trên.

Nhiệm vụ của bạn là dựa vào tài liệu này để tạo ra một bộ bài tập thực hành lập trình chi tiết. Yêu cầu bộ bài tập như sau:

1. Mục tiêu: Giúp tôi củng cố và thực hành nâng cao các chủ đề: REST API, DTO Mapping (ModelMapper), Phân trang/Sắp xếp, Xử lý lỗi toàn cục, Validation, File Upload, và Spring Security Cookie-based JWT.

2. Cấu trúc bộ bài tập: Hãy sinh ra 3 cấp độ bài tập:
   - Cấp độ Dễ (Easy - Nâng cấp nhỏ): Các bài tập thêm validator, sửa đổi hằng số, tối ưu hóa các class trả về thông tin đơn giản.
   - Cấp độ Trung bình (Medium - Hoàn thiện tính năng Cart): Yêu cầu viết hoàn thiện chức năng giỏ hàng đang bị comment-out. Chỉ dẫn chi tiết cách build Endpoint 'POST /carts/products/{productId}/quantity/{quantity}', cách truy vấn User đang đăng nhập từ Security Context để liên kết giỏ hàng, viết logic gán thực thể CartItem và cập nhật totalPrice của Cart.
   - Cấp độ Khó (Hard - Mở rộng kiến trúc): Thêm bảo mật nâng cao cho Cart (ví dụ: Seller không thể thêm các sản phẩm chính họ bán vào giỏ hàng) hoặc thiết lập tính năng Thanh toán/Đặt hàng (Order & OrderItem) trừ số lượng tồn kho và xóa giỏ hàng khi đặt hàng thành công.

3. Yêu cầu cung cấp kèm: 
   - Mô tả nghiệp vụ chi tiết (Requirements).
   - Gợi ý thiết kế logic hoặc các class cần tạo (Design Hints).
   - Các ca kiểm thử thử nghiệm (Test Cases) qua Postman để tôi tự chạy đánh giá hiệu quả giải bài tập.

Hãy tạo bộ bài tập này bằng tiếng Việt một cách rõ ràng và chuyên nghiệp nhất!
```
