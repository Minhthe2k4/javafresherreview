import "./App.css";
import { useState } from "react";
import { z } from "zod";

function RegistrationForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    agreeTerm: false,
    gender: "Nam",
    role: "developer",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const registrationSchema = z.object({
    name: z.string().min(2, "Họ tên phải tối thiểu có hai ký tự"),
    email: z.string().email("Email không hợp lệ"),
    agreeTerm: z
      .boolean()
      .refine((value) => value === true, "Phải đồng ý với điều khoản"),
    gender: z.enum(["Nam", "Nữ"]),
    role: z.enum(["developer", "tester", "designer", "manager"]),
  });

  const handleChange = (e) => {
    // e (Event): Khi người dùng gõ phím, chọn option hoặc bấm checkbox, React sẽ truyền vào một đối tượng sự kiện gọi là e.
    // e.target: Chính là thẻ HTML cụ thể mà người dùng đang tương tác (ví dụ: ô input nhập email, hoặc checkbox đồng ý điều khoản).
    //Represent for: const name = e.target.name; //Name of input type (name = "...")
    // const value = e.target.value; //Value of input type  (value = "...")
    // const type = e.target.type; //Type of input type (type = "checkbox,...")
    // const checked = e.target.checked; //Checked of input type (checked = true/false)
    const { name, type, checked, value } = e.target;

    //[name]: Nó không phải là mảng, mà là cú pháp của JavaScript để đặt tên key động
    //Ví dụ: Nếu name = "email", thì [name] sẽ trở thành "email"
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: type === "checkbox" ? checked : value,
    }));
    setIsSubmitted(false);
  };

  const handleSummit = (e) => {
    e.preventDefault();

    const result = registrationSchema.safeParse(formData);

    if (!result.success) {
      setErrors(result.error.flatten().fieldErrors);
      setIsSubmitted(false);
    } else {
      setErrors({});
      setIsSubmitted(true);
      console.log("Thành công:", result.data);
    }
  };

  return (
    <div className="registration-form">
      <h1>Registration form</h1>

      <form onSubmit={handleSummit} style={{ border: "1px solid black" }}>
        <label htmlFor="name">Họ tên</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Nhập họ tên"
        />
        {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
        <br />
        <label htmlFor="email">Email</label>
        <input
          type="text"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Nhập email"
        />
        {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
        <br />
        <input
          type="checkbox"
          id="checkbox"
          name="agreeTerm"
          checked={formData.agreeTerm}
          onChange={handleChange}
        />
        <label htmlFor="checkbox">Đồng ý với điều khoản</label>
        {errors.agreeTerm && <p style={{ color: "red" }}>{errors.agreeTerm}</p>}
        <br />
        <label htmlFor="gender">Giới tính</label>
        <br />
        <input
          type="radio"
          id="male"
          name="gender"
          value="Nam"
          checked={formData.gender === "Nam"}
          onChange={handleChange}
        />{" "}
        Nam
        <input
          type="radio"
          id="female"
          name="gender"
          value="Nữ"
          checked={formData.gender === "Nữ"}
          onChange={handleChange}
        />{" "}
        Nữ
        {errors.gender && <p style={{ color: "red" }}>{errors.gender}</p>}
        <br />
        <label htmlFor="role">Vai trò</label>
        <select
          id="role"
          name="role"
          value={formData.role}
          onChange={handleChange}
        >
          <option value="developer">Developer</option>
          <option value="tester">Tester</option>
          <option value="designer">Designer</option>
          <option value="manager">Manager</option>
        </select>
        {errors.role && <p style={{ color: "red" }}>{errors.role}</p>}
        <br />
        <button type="submit">Đăng ký</button>
        {isSubmitted === true && (
          <p style={{ color: "green" }}>Đăng ký thành công</p>
        )}
      </form>
    </div>
  );
}

export default RegistrationForm;
