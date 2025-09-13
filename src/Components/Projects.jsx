const projects = [
  { title: "AI Driver Drowsiness Detection", link: "#", desc: "AI-based system for detecting driver fatigue." },
  { title: "Telemedicine App", link: "#", desc: "Healthcare app for rural patients and doctors." },
  { title: "Rooftop Farming Dashboard", link: "#", desc: "Smart agriculture platform with market prices." }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-12">Projects</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <div key={i} className="p-6 bg-white shadow-lg rounded-xl hover:scale-105 transition">
              <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
              <p className="text-gray-600 mb-4">{p.desc}</p>
              <a href={p.link} className="text-blue-600 hover:underline">View Project</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
