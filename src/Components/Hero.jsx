export default function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center text-center" id="home">
      <img src="/Profiles.jpg" alt="profile" className="w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 rounded-full shadow-lg mb-6" />
      <h1 className="text-4xl font-bold mb-2">Hi, I'm Ansh Raj 👋</h1>
      <p className="text-lg text-gray-600 mb-4">Full Stack Developer | Problem Solver</p>
      <a href="#projects" className="px-6 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700">
        View My Work
      </a>
    </section>
  );
}
