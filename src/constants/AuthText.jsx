const AuthText = ({message}) => {
  return (
    <div className="flex flex-col justify-center h-full max-w-lg">

      <h1 className="text-5xl font-bold leading-tight text-gray-900">
        Build Your Dream
        <span className="text-orange-500"> Portfolio </span>
        with AI
      </h1>

      <p className="mt-6 text-lg text-gray-600 leading-8">
        Create a professional portfolio in just a few minutes. Showcase your
        projects, skills, experience, and achievements with beautifully designed
        templates powered by AI. <span className="text-orange-500 font-bold">{message}</span>
      </p>

      <button
        className="mt-8 w-fit px-8 py-3 rounded-lg bg-orange-500 text-white font-semibold hover:bg-orange-600 transition duration-300"
      >
        Book a Trial
      </button>

    </div>
  );
};

export default AuthText;