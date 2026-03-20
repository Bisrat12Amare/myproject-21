import { Code2, Rocket, Users, Award } from "lucide-react";

export function About() {
  const stats = [
    { icon: Code2, label: "Projects Completed", value: "50+" },
    { icon: Users, label: "Happy Clients", value: "30+" },
    { icon: Rocket, label: "Years Experience", value: "5+" },
    { icon: Award, label: "Awards Won", value: "10+" },
  ];

  return (
    <section id="about" className="py-20 bg-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            About <span className="text-orange-500">Me</span>
          </h2>
          <div className="w-20 h-1 bg-orange-500 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Image */}
          <div className="relative">
            <div className="absolute inset-0 bg-orange-500/20 rounded-2xl transform rotate-3"></div>
            <img
              src="https://images.unsplash.com/photo-1546514714-df0ccc50d7bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3b3Jrc3BhY2UlMjBkZXZlbG9wZXJ8ZW58MXx8fHwxNzcyNzMzODkwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Developer workspace"
              className="rounded-2xl w-full h-96 object-cover relative z-10 shadow-2xl"
            />
          </div>

          {/* Content */}
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-white">
              Fullstack Developer & Problem Solver
            </h3>
            <p className="text-gray-400 leading-relaxed">
              I'm a passionate fullstack web developer with expertise in both
              frontend and backend technologies. I love turning complex problems
              into simple, beautiful, and intuitive solutions.
            </p>
            <p className="text-gray-400 leading-relaxed">
              With a strong foundation in HTML, CSS, JavaScript, and React on
              the frontend, combined with Node.js and Python on the backend, I
              build complete web applications that are both performant and
              user-friendly.
            </p>
            <p className="text-gray-400 leading-relaxed">
              I'm constantly learning and adapting to new technologies to stay
              at the forefront of web development. Whether it's crafting
              pixel-perfect UIs or architecting robust backend systems, I'm
              committed to delivering excellence.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <div className="px-4 py-2 bg-zinc-800 rounded-full text-orange-500 border border-orange-500/20">
                Clean Code
              </div>
              <div className="px-4 py-2 bg-zinc-800 rounded-full text-orange-500 border border-orange-500/20">
                Fast Learner
              </div>
              <div className="px-4 py-2 bg-zinc-800 rounded-full text-orange-500 border border-orange-500/20">
                Team Player
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 bg-black/50 rounded-xl border border-zinc-800 hover:border-orange-500/50 transition-all duration-300"
            >
              <stat.icon className="w-10 h-10 text-orange-500 mx-auto mb-4" />
              <div className="text-3xl font-bold text-white mb-2">
                {stat.value}
              </div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
