import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import AuthText from "../../constants/AuthText";

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    // const res = await loginUser(data);
    // dispatch(loginSuccess(res.data));
    // navigate("/dashboard");

    console.log(data);
  };

  return (
    <section className="min-h-screen bg-orange-50">

      <div className="max-w-7xl mx-auto min-h-screen flex items-center justify-between gap-10 px-10">

        {/* Left Side */}
        <div className="w-1/2">
          <AuthText message="Login Here"/>
        </div>

        {/* Right Side */}
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

          <h1 className="text-3xl font-bold text-center text-black">
            Welcome Back
          </h1>

          <p className="text-black text-center">
            Login to your account
          </p>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mt-4 space-y-5"
          >
            {/* Email */}
            <div>
              <label className="block mb-2 font-medium">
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
              <label className="block mb-2 font-medium">
                Password
              </label>

              <input
                type="password"
                placeholder="Enter Password"
                {...register("password", {
                  required: "Password is required",
                })}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
              />

              {errors.password && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div className="flex justify-end">
              <Link
                to="/forgot-password"
                className="text-orange-500 hover:text-orange-600"
              >
                Forgot Password?
              </Link>
            </div>

            <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-semibold transition"
            >
              Login
            </button>

            <p className="text-center text-gray-600">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="text-orange-500 font-semibold hover:text-orange-600"
              >
                Register
              </Link>
            </p>

          </form>

        </div>

      </div>

    </section>
  );
};

export default Login;