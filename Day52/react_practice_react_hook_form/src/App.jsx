import './App.css'
import {useForm} from 'react-hook-form'

function App() {

  const { register, watch, handleSubmit, formState: { errors } } = useForm({ mode: "onChange" });


  const onSubmit = (data) => {
    alert(JSON.stringify(data))
  }



  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-lg ring-1 ring-slate-200"
      >
        <h2 className="mb-6 text-2xl font-bold text-slate-800">Đăng ký</h2>

        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Họ tên</label>
            <input
              {...register("name", {
                required: "Vui lòng nhập họ tên",
              })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />
            {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Email</label>
            <input
              {...register("email", {
                required: "Vui lòng nhập email",
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                  message: "Email không hợp lệ",
                },
              })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />
            {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Số điện thoại</label>
            <input
              {...register("phonenumber", {
                required: "Vui lòng nhập số điện thoại",
                maxLength: {
                  value: 10,
                  message: "Số điện thoại tối đa 10 chữ số",
                },
              })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />
            {errors.phonenumber && (
              <p className="mt-1 text-sm text-red-500">{errors.phonenumber.message}</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Mật khẩu</label>
            <input
              type="password"
              {...register("password", {
                required: "Vui lòng nhập mật khẩu",
                minLength: {
                  value: 6,
                  message: "Mật khẩu tối thiểu 8 ký tự",
                },
              })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />
            {errors.password && <p className="mt-1 text-sm text-red-500">{errors.password.message}</p>}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Xác nhận mật khẩu</label>
            <input
              type="password"
              {...register("confirmpassword", {
                required: "Vui lòng nhập xác nhận mật khẩu",
                minLength: {
                  value: 8,
                  message: "Mật khẩu tối thiểu 8 ký tự",
                },
                validate: {
                  matchPassword: (value) =>
                    value === watch("password") || "Mật khẩu không trùng khớp",
                },
              })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />
            {errors.confirmpassword && (
              <p className="mt-1 text-sm text-red-500">{errors.confirmpassword.message}</p>
            )}
          </div>
        </div>

        <button
          type="submit"
          className="mt-6 w-full rounded-lg bg-blue-600 px-4 py-2.5 font-semibold text-white transition hover:bg-blue-700"
        >
          Send
        </button>
      </form>
    </div>
  )
}

export default App
