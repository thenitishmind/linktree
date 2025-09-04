import { Github, Linkedin, Mail, Code, User, Brain, Zap, ArrowRight, Sparkles, Star } from 'lucide-react'
import Image from 'next/image'

export default function Home() {
  const links = [
    {
      title: "Portfolio Website",
      description: "View my professional work and projects",
      url: "https://nitish-singh.vercel.app/",
      icon: <User className="w-6 h-6" />,
      gradient: "from-blue-500 to-cyan-500",
      category: "portfolio"
    },
    {
      title: "GitHub Profile",
      description: "Open source contributions and repositories",
      url: "https://github.com/thenitishmind",
      icon: <Github className="w-6 h-6" />,
      gradient: "from-gray-700 to-gray-900",
      category: "code"
    },
    {
      title: "MindSprint",
      description: "Productivity and mindfulness platform",
      url: "https://mindsprint.vercel.app/",
      icon: <Brain className="w-6 h-6" />,
      gradient: "from-purple-500 to-pink-500",
      category: "project"
    },
    {
      title: "LeetCode Profile",
      description: "Problem solving and coding challenges",
      url: "https://leetcode.com/Itsnitishsingh",
      icon: <Zap className="w-6 h-6" />,
      gradient: "from-yellow-500 to-orange-500",
      category: "code"
    }
  ]

  const socialLinks = [
    { 
      icon: <Github className="w-5 h-5" />, 
      url: "https://github.com/thenitishmind", 
      label: "GitHub",
      color: "hover:bg-gray-800 hover:text-white"
    },
    { 
      icon: <Code className="w-5 h-5" />, 
      url: "https://leetcode.com/Itsnitishsingh", 
      label: "LeetCode",
      color: "hover:bg-yellow-500 hover:text-white"
    },
    { 
      icon: <Linkedin className="w-5 h-5" />, 
      url: "#", 
      label: "LinkedIn",
      color: "hover:bg-blue-600 hover:text-white"
    },
    { 
      icon: <Mail className="w-5 h-5" />, 
      url: "mailto:algoninja.09@gmail.com", 
      label: "Email",
      color: "hover:bg-red-500 hover:text-white"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Gradient Orbs */}
        <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-cyan-600/15 to-blue-600/15 rounded-full blur-3xl animate-pulse delay-2000" />
        
        {/* Floating Particles */}
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-blue-400 rounded-full animate-ping" />
        <div className="absolute top-3/4 right-1/4 w-1.5 h-1.5 bg-purple-400 rounded-full animate-ping delay-500" />
        <div className="absolute bottom-1/4 left-1/3 w-2.5 h-2.5 bg-cyan-400 rounded-full animate-ping delay-1000" />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      <div className="relative z-10 container mx-auto px-6 py-12 max-w-lg">
        {/* Header Section */}
        <div className="text-center mb-12 animate-fade-in-up">
          <div className="relative inline-block mb-8">
            {/* Profile Image with Animated Border */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full blur-sm animate-spin-slow" />
              <div className="relative w-32 h-32 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 p-1">
                <div className="w-full h-full rounded-full bg-white p-1">
                  <Image
                    src="https://avatars.githubusercontent.com/u/120895433?v=4" 
                    alt="Nitish Singh" 
                    width={128}
                    height={128}
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
              </div>
              {/* Status Indicator */}
              <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-green-500 rounded-full border-4 border-white flex items-center justify-center shadow-lg">
                <div className="w-2 h-2 bg-white rounded-full animate-ping" />
              </div>
            </div>
          </div>
          
          {/* Name and Title */}
          <div className="mb-6">
            <h1 className="text-4xl font-bold text-white mb-2 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Nitish Singh
            </h1>
            <div className="flex items-center justify-center gap-2 mb-4">
              <Sparkles className="w-4 h-4 text-yellow-400" />
              <p className="text-xl text-gray-300 font-medium">Web Developer</p>
              <Star className="w-4 h-4 text-yellow-400" />
            </div>
            <p className="text-gray-400 leading-relaxed max-w-sm mx-auto">
              Passionate about creating innovative web solutions and contributing to open-source projects ✨
            </p>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-4 mb-10">
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative flex items-center justify-center w-14 h-14 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 transition-all duration-300 hover:scale-110 hover:-translate-y-1 ${social.color}`}
              aria-label={social.label}
              style={{animationDelay: `${index * 100}ms`}}
            >
              <div className="transition-colors duration-300">
                {social.icon}
              </div>
              {/* Glow Effect */}
              <div className="absolute inset-0 rounded-xl bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </a>
          ))}
        </div>

        {/* Links Grid */}
        <div className="space-y-4 mb-8">
          {links.map((link, index) => (
            <a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block animate-slide-up hover:scale-105 transition-all duration-300"
              style={{animationDelay: `${index * 150}ms`}}
            >
              <div className="relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all duration-500 shadow-lg hover:shadow-2xl">
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-r ${link.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                
                {/* Content */}
                <div className="relative p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      {/* Icon */}
                      <div className={`flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-r ${link.gradient} text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        {link.icon}
                      </div>
                      
                      {/* Text Content */}
                      <div className="flex-1">
                        <h3 className="text-white font-bold text-lg mb-1 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-blue-400 group-hover:to-purple-400 transition-all duration-300">
                          {link.title}
                        </h3>
                        <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors duration-300">
                          {link.description}
                        </p>
                      </div>
                      
                      {/* Arrow */}
                      <div className="text-gray-500 group-hover:text-white group-hover:translate-x-2 transition-all duration-300">
                        <ArrowRight className="w-6 h-6" />
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Top Border Animation */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${link.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />
              </div>
            </a>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center pt-8 border-t border-white/10">
          <p className="text-gray-500 text-sm">
            © 2025 Nitish Singh. Made with 💙
          </p>
        </div>
      </div>
    </div>
  )
}