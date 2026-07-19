import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import AuthText from "../../constants/AuthText";
import { registerUser } from "../../services/auth";
import { useNavigate } from "react-router-dom";
const Register = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();
  const navigate = useNavigate();
  const password = watch("password");

  const onSubmit = async (data) => {
    await registerUser(data);
    navigate("/login");

    console.log(data);
  };

  return (
    <section className="min-h-screen bg-orange-50">
      <div className="max-w-7xl mx-auto min-h-screen flex items-center justify-between gap-10 px-10 py-6">

        {/* Left Side */}
        <div className="w-1/2">
          <AuthText message="Create Your Account" />
        </div>

        {/* Right Side */}
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 pt-4">

          <h1 className="text-3xl font-bold text-center text-black">
            Create Account
          </h1>

          <p className="text-black text-center ">
            Start building your portfolio
          </p>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mt-4 space-y-5"
          >

            {/* Full Name */}
            <div>
              <label className="block mb-2 font-medium text-black">
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter Full Name"
                {...register("fullName", {
                  required: "Full Name is required",
                })}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
              />

              {errors.fullName && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.fullName.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block mb-2 font-medium text-black">
                Email
              </label>

              <input
                type="email"
                placeholder="Enter Email"
                {...register("email", {
                  required: "Email is required",
                })}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
              />

              {errors.email && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block mb-2 font-medium text-black">
                Password
              </label>

              <input
                type="password"
                placeholder="Enter Password"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Minimum 6 characters",
                  },
                })}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
              />

              {errors.password && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block mb-2 font-medium text-black">
                Confirm Password
              </label>

              <input
                type="password"
                placeholder="Confirm Password"
                {...register("confirmPassword", {
                  required: "Confirm Password is required",
                  validate: (value) =>
                    value === password || "Passwords do not match",
                })}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
              />

              {errors.confirmPassword && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-semibold transition"
            >
              Create Account
            </button>

            <p className="text-center text-black">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-orange-500 font-semibold hover:text-orange-600"
              >
                Login
              </Link>
            </p>

          </form>

        </div>

      </div>
    </section>
  );
};

export default Register;