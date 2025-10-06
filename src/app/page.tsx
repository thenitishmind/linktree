'use client'

import { Github, Linkedin, Mail, Code, User, Brain, Zap, ArrowRight, Sparkles, Star, X } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'

export default function Home() {
  const [isNotesOpen, setIsNotesOpen] = useState(false)
  
  const lifeQuotes = [
    { quote: "The only way to do great work is to love what you do.", author: "Steve Jobs", category: "Passion" },
    { quote: "Life is what happens to you while you're busy making other plans.", author: "John Lennon", category: "Mindfulness" },
    { quote: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt", category: "Dreams" },
    { quote: "It is during our darkest moments that we must focus to see the light.", author: "Aristotle", category: "Hope" },
    { quote: "The way to get started is to quit talking and begin doing.", author: "Walt Disney", category: "Action" },
    { quote: "Your time is limited, so don't waste it living someone else's life.", author: "Steve Jobs", category: "Authenticity" },
    { quote: "If life were predictable it would cease to be life, and be without flavor.", author: "Eleanor Roosevelt", category: "Adventure" },
    { quote: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill", category: "Resilience" },
    { quote: "The only impossible journey is the one you never begin.", author: "Tony Robbins", category: "Beginning" },
    { quote: "In the end, we will remember not the words of our enemies, but the silence of our friends.", author: "Martin Luther King Jr.", category: "Friendship" },
    { quote: "Code is poetry written in logic.", author: "Anonymous", category: "Programming" },
    { quote: "First, solve the problem. Then, write the code.", author: "John Johnson", category: "Problem Solving" },
    { quote: "The best error message is the one that never shows up.", author: "Thomas Fuchs", category: "Quality" },
    { quote: "Programming isn't about what you know; it's about what you can figure out.", author: "Chris Pine", category: "Learning" },
    { quote: "The most damaging phrase in the language is: 'We've always done it this way.'", author: "Grace Hopper", category: "Innovation" },
    { quote: "Simplicity is the ultimate sophistication.", author: "Leonardo da Vinci", category: "Simplicity" },
    { quote: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Chinese Proverb", category: "Time" },
    { quote: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson", category: "Persistence" },
    { quote: "Whether you think you can or you think you can't, you're right.", author: "Henry Ford", category: "Mindset" },
    { quote: "The only person you are destined to become is the person you decide to be.", author: "Ralph Waldo Emerson", category: "Self-Development" },
    { quote: "Believe you can and you're halfway there.", author: "Theodore Roosevelt", category: "Confidence" },
    { quote: "What lies behind us and what lies before us are tiny matters compared to what lies within us.", author: "Ralph Waldo Emerson", category: "Inner Strength" },
    { quote: "The greatest glory in living lies not in never falling, but in rising every time we fall.", author: "Nelson Mandela", category: "Resilience" },
    { quote: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky", category: "Opportunity" },
    { quote: "Innovation distinguishes between a leader and a follower.", author: "Steve Jobs", category: "Leadership" },
    { quote: "Stay hungry, stay foolish.", author: "Steve Jobs", category: "Growth" },
    { quote: "The journey of a thousand miles begins with one step.", author: "Lao Tzu", category: "Beginning" },
    { quote: "Life is 10% what happens to you and 90% how you react to it.", author: "Charles R. Swindoll", category: "Attitude" },
    { quote: "Be yourself; everyone else is already taken.", author: "Oscar Wilde", category: "Authenticity" },
    { quote: "Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.", author: "Albert Einstein", category: "Wisdom" },
    { quote: "A room without books is like a body without a soul.", author: "Marcus Tullius Cicero", category: "Knowledge" },
    { quote: "You know you're in love when you can't fall asleep because reality is finally better than your dreams.", author: "Dr. Seuss", category: "Love" },
    { quote: "Be the change that you wish to see in the world.", author: "Mahatma Gandhi", category: "Change" },
    { quote: "In three words I can sum up everything I've learned about life: it goes on.", author: "Robert Frost", category: "Life" },
    { quote: "If you want to know what a man's like, take a good look at how he treats his inferiors, not his equals.", author: "J.K. Rowling", category: "Character" },
    { quote: "Don't cry because it's over, smile because it happened.", author: "Dr. Seuss", category: "Gratitude" },
    { quote: "A woman is like a tea bag; you never know how strong it is until it's in hot water.", author: "Eleanor Roosevelt", category: "Strength" },
    { quote: "You only live once, but if you do it right, once is enough.", author: "Mae West", category: "Living" },
    { quote: "Be who you are and say what you feel, because those who mind don't matter, and those who matter don't mind.", author: "Bernard M. Baruch", category: "Authenticity" },
    { quote: "We've got to live, no matter how many skies have fallen.", author: "D.H. Lawrence", category: "Survival" },
    { quote: "Clean code always looks like it was written by someone who cares.", author: "Robert C. Martin", category: "Craftsmanship" },
    { quote: "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.", author: "Martin Fowler", category: "Code Quality" },
    { quote: "The function of good software is to make the complex appear to be simple.", author: "Grady Booch", category: "Design" },
    { quote: "Programming is not about typing, it's about thinking.", author: "Rich Hickey", category: "Thinking" },
    { quote: "The computer was born to solve problems that did not exist before.", author: "Bill Gates", category: "Technology" },
    { quote: "Software is a great combination between artistry and engineering.", author: "Bill Gates", category: "Art & Engineering" },
    { quote: "The best debugging tool is still careful thought, coupled with judiciously placed print statements.", author: "Brian Kernighan", category: "Debugging" },
    { quote: "Talk is cheap. Show me the code.", author: "Linus Torvalds", category: "Action" },
    { quote: "Programs must be written for people to read, and only incidentally for machines to execute.", author: "Harold Abelson", category: "Readability" },
    { quote: "The art of programming is the skill of controlling complexity.", author: "Marijn Haverbeke", category: "Complexity" },
    { quote: "Good code is its own best documentation.", author: "Steve McConnell", category: "Documentation" },
    { quote: "Measuring programming progress by lines of code is like measuring aircraft building progress by weight.", author: "Bill Gates", category: "Metrics" },
    { quote: "The most important single aspect of software development is to be clear about what you are trying to build.", author: "Bjarne Stroustrup", category: "Clarity" },
    { quote: "Deleted code is debugged code.", author: "Jeff Sickel", category: "Simplicity" },
    { quote: "It's not a bug – it's an undocumented feature.", author: "Anonymous", category: "Humor" }
  ]

  const links = [
    {
      title: "Portfolio Website",
      description: "Professional work and projects showcase",
      url: "https://imnitishsingh.vercel.app/",
      icon: <User className="w-6 h-6" />,
      gradient: "from-blue-500 to-cyan-500",
      category: "portfolio"
    },
    {
      title: "GitHub Profile",
      description: "50+ repositories & open source contributions",
      url: "https://github.com/thenitishmind",
      icon: <Github className="w-6 h-6" />,
      gradient: "from-gray-700 to-gray-900",
      category: "code"
    },
    {
      title: "MindSprint Platform",
      description: "Educational platform with AI-powered features",
      url: "https://mindsprint.vercel.app/",
      icon: <Brain className="w-6 h-6" />,
      gradient: "from-purple-500 to-pink-500",
      category: "project"
    },
    {
      title: "Document Converter Pro",
      description: "Advanced document conversion platform",
      url: "https://documentconverterpro.vercel.app/",
      icon: <Zap className="w-6 h-6" />,
      gradient: "from-green-500 to-emerald-500",
      category: "project"
    },
    {
      title: "School Days Platform",
      description: "Full-stack educational platform with NLP",
      url: "https://github.com/thenitishmind/School-Days",
      icon: <Code className="w-6 h-6" />,
      gradient: "from-orange-500 to-red-500",
      category: "project"
    },
    {
      title: "LeetCode Profile",
      description: "Problem solving and coding challenges",
      url: "https://leetcode.com/u/Itsnitishsingh/",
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
      url: "https://leetcode.com/u/Itsnitishsingh/", 
      label: "LeetCode",
      color: "hover:bg-yellow-500 hover:text-white"
    },
    { 
      icon: <Linkedin className="w-5 h-5" />, 
      url: "https://linkedin.com/in/nitish-kumar-85a860126", 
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
    <div className="min-h-screen bg-gradient-to-br from-red-950 via-violet-950 to-blue-950 relative overflow-hidden">
      {/* Amazing 3D Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* 3D Floating Red Orbs */}
        <div className="absolute top-10 left-5 w-[600px] h-[600px] bg-gradient-to-r from-red-500/40 to-rose-500/40 rounded-full blur-3xl animate-bounce-slow transform-gpu" style={{animationDuration: '6s'}} />
        <div className="absolute top-20 left-20 w-[200px] h-[200px] bg-gradient-to-br from-red-400/60 to-pink-400/60 rounded-full blur-2xl animate-pulse transform-gpu rotate-45" style={{animationDuration: '4s'}} />
        <div className="absolute bottom-20 left-10 w-[300px] h-[300px] bg-gradient-to-tr from-red-600/30 to-rose-600/30 rounded-full blur-3xl animate-float-slow transform-gpu" />
        
        {/* 3D Floating Blue Orbs */}
        <div className="absolute bottom-10 right-5 w-[500px] h-[500px] bg-gradient-to-l from-blue-500/40 to-cyan-500/40 rounded-full blur-3xl animate-bounce-slow transform-gpu" style={{animationDuration: '8s', animationDelay: '2s'}} />
        <div className="absolute top-1/3 right-1/4 w-[250px] h-[250px] bg-gradient-to-bl from-blue-400/50 to-indigo-400/50 rounded-full blur-2xl animate-pulse transform-gpu -rotate-45" style={{animationDuration: '5s'}} />
        <div className="absolute top-40 right-20 w-[180px] h-[180px] bg-gradient-to-tl from-blue-600/60 to-sky-600/60 rounded-full blur-xl animate-float-reverse transform-gpu" />
        
        {/* 3D Mixed Color Orbs */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gradient-to-r from-red-400/25 via-purple-500/25 to-blue-400/25 rounded-full blur-3xl animate-pulse-slow transform-gpu" style={{animationDuration: '10s'}} />
        <div className="absolute bottom-1/4 left-1/3 w-[320px] h-[320px] bg-gradient-to-br from-blue-500/30 via-violet-500/30 to-red-500/30 rounded-full blur-3xl animate-float-diagonal transform-gpu" />
        
        {/* 3D Enhanced Floating Particles */}
        <div className="absolute top-[15%] left-[10%] w-4 h-4 bg-gradient-to-br from-red-400 to-rose-500 rounded-full animate-ping shadow-2xl shadow-red-400/80 transform-gpu" style={{animationDuration: '2s'}} />
        <div className="absolute top-[65%] right-[15%] w-3 h-3 bg-gradient-to-tl from-blue-400 to-cyan-500 rounded-full animate-ping shadow-2xl shadow-blue-400/80 transform-gpu" style={{animationDuration: '2.5s', animationDelay: '0.7s'}} />
        <div className="absolute bottom-[20%] left-[40%] w-3.5 h-3.5 bg-gradient-to-tr from-red-500 to-pink-500 rounded-full animate-ping shadow-2xl shadow-red-500/80 transform-gpu" style={{animationDuration: '1.8s', animationDelay: '1.2s'}} />
        <div className="absolute top-[75%] right-[35%] w-2.5 h-2.5 bg-gradient-to-bl from-blue-500 to-indigo-500 rounded-full animate-ping shadow-2xl shadow-blue-500/80 transform-gpu" style={{animationDuration: '2.2s', animationDelay: '1.8s'}} />
        <div className="absolute top-[35%] left-[75%] w-2 h-2 bg-gradient-to-r from-red-400 to-blue-400 rounded-full animate-ping shadow-2xl shadow-purple-500/80 transform-gpu" style={{animationDuration: '1.5s', animationDelay: '0.5s'}} />
        <div className="absolute top-[85%] left-[20%] w-3 h-3 bg-gradient-to-l from-blue-600 to-red-600 rounded-full animate-ping shadow-2xl shadow-violet-500/80 transform-gpu" style={{animationDuration: '2.8s', animationDelay: '2.1s'}} />
        
        {/* 3D Animated Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,59,48,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:80px_80px] animate-pulse transform-gpu" style={{animationDuration: '8s'}} />
        
        {/* 3D Flowing Geometric Shapes */}
        <div className="absolute top-0 left-0 w-full h-full transform-gpu">
          <svg className="w-full h-full opacity-15" viewBox="0 0 1000 1000">
            <defs>
              <linearGradient id="redGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ef4444" />
                <stop offset="50%" stopColor="#f97316" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
              <linearGradient id="blueGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="50%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
              <linearGradient id="mixedGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ef4444" />
                <stop offset="25%" stopColor="#8b5cf6" />
                <stop offset="75%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
            </defs>
            {/* Flowing Curves */}
            <path d="M0,200 Q250,50 500,200 T1000,200" stroke="url(#redGrad)" strokeWidth="3" fill="none" className="animate-pulse transform-gpu" style={{animationDuration: '4s'}} />
            <path d="M0,800 Q250,650 500,800 T1000,800" stroke="url(#blueGrad)" strokeWidth="3" fill="none" className="animate-pulse transform-gpu" style={{animationDuration: '6s', animationDelay: '1s'}} />
            <path d="M0,500 Q500,300 1000,500" stroke="url(#mixedGrad)" strokeWidth="2" fill="none" className="animate-pulse transform-gpu" style={{animationDuration: '8s', animationDelay: '2s'}} />
            
            {/* 3D-like Circles */}
            <circle cx="200" cy="150" r="80" fill="url(#redGrad)" opacity="0.1" className="animate-pulse transform-gpu" style={{animationDuration: '5s'}} />
            <circle cx="800" cy="850" r="60" fill="url(#blueGrad)" opacity="0.1" className="animate-pulse transform-gpu" style={{animationDuration: '7s', animationDelay: '1.5s'}} />
            <circle cx="500" cy="400" r="100" fill="url(#mixedGrad)" opacity="0.08" className="animate-pulse transform-gpu" style={{animationDuration: '9s', animationDelay: '3s'}} />
            
            {/* 3D Polygons */}
            <polygon points="100,300 200,250 250,350 150,400" fill="url(#redGrad)" opacity="0.06" className="animate-bounce-slow transform-gpu" />
            <polygon points="750,200 850,150 900,250 800,300" fill="url(#blueGrad)" opacity="0.06" className="animate-float-slow transform-gpu" />
          </svg>
        </div>
        
        {/* 3D Depth Effect Layers */}
        <div className="absolute inset-0 bg-gradient-to-br from-red-950/10 via-transparent to-blue-950/10 transform-gpu" />
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-purple-950/5 to-transparent transform-gpu animate-pulse" style={{animationDuration: '12s'}} />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 max-w-md sm:max-w-lg">
        {/* Compact Header Section */}
        <div className="text-center mb-8 animate-fade-in-up">
          {/* Profile Image */}
          <div className="relative inline-block mb-6">
            <div className="relative">
              {/* Simple Border Animation */}
              <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-emerald-500 rounded-full blur-sm animate-spin" style={{animationDuration: '3s'}} />
              <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-gradient-to-r from-violet-500 to-emerald-500 p-1">
                <div className="w-full h-full rounded-full bg-gradient-to-br from-slate-900 to-slate-800 p-1">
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
              <div className="absolute -bottom-1 -right-1 w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full border-2 border-white flex items-center justify-center shadow-lg">
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full animate-ping" />
              </div>
            </div>
          </div>
          
          {/* Compact Name and Title */}
          <div className="mb-4">
            <h1 className="text-3xl sm:text-4xl font-bold mb-2 bg-gradient-to-r from-violet-400 to-emerald-400 bg-clip-text text-transparent">
              Nitish Singh
            </h1>
            <div className="flex items-center justify-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-yellow-400" />
              <p className="text-lg sm:text-xl text-gray-300 font-medium">Web Developer</p>
              <Star className="w-4 h-4 text-yellow-400" />
            </div>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-xs sm:max-w-sm mx-auto">
              Crafting digital experiences with <span className="text-violet-400 font-semibold">Next.js</span>, <span className="text-fuchsia-400 font-semibold">React</span> & <span className="text-blue-400 font-semibold">Python</span>. Building with <span className="text-emerald-400 font-semibold">50+ repositories</span> ✨
            </p>
          </div>
        </div>

        {/* Compact Social Links */}
        <div className="flex justify-center gap-3 sm:gap-4 mb-8">
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 transition-all duration-300 hover:scale-110 hover:-translate-y-1"
              aria-label={social.label}
              style={{animationDelay: `${index * 100}ms`}}
            >
              <div className="transition-colors duration-300 text-gray-300 group-hover:text-white">
                {social.icon}
              </div>
              {/* Glow Effect */}
              <div className="absolute inset-0 rounded-xl bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </a>
          ))}
        </div>

        {/* Compact Main Links Section */}
        <div className="mb-8">
          <div className="space-y-3">
            {links.map((link, index) => (
              <a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block animate-slide-up transition-all duration-300"
                style={{animationDelay: `${index * 100}ms`}}
              >
                <div className="relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all duration-500 shadow-lg hover:shadow-2xl">
                  {/* Gradient Background */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${link.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                  
                  {/* Content */}
                  <div className="relative p-4 sm:p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 sm:gap-4 flex-1">
                        {/* Icon */}
                        <div className={`flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-xl bg-gradient-to-r ${link.gradient} text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                          {link.icon}
                        </div>
                        
                        {/* Text Content */}
                        <div className="flex-1 min-w-0">
                          <h3 className="text-white font-bold text-base sm:text-lg mb-1 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-blue-400 group-hover:to-purple-400 transition-all duration-300">
                            {link.title}
                          </h3>
                          <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors duration-300 line-clamp-1 sm:line-clamp-none">
                            {link.description}
                          </p>
                        </div>
                        
                        {/* Arrow */}
                        <div className="text-gray-500 group-hover:text-white group-hover:translate-x-2 transition-all duration-300">
                          <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6" />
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
        </div>

        {/* Compact Notes Button */}
        <div className="flex justify-center mb-6">
          <button
            onClick={() => setIsNotesOpen(true)}
            className="group relative flex items-center gap-3 px-6 py-3 sm:px-8 sm:py-4 bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white rounded-xl font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-violet-500/25"
          >
            <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
            <span className="text-sm sm:text-base">Explore Wisdom</span>
            <div className="absolute inset-0 rounded-xl bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
        </div>

        {/* Compact Footer */}
        <div className="text-center pt-6 border-t border-white/10">
          <p className="text-gray-500 text-sm mb-2">
            © 2025 Nitish Singh. Made with 💙
          </p>
          <p className="text-gray-600 text-xs italic">
            Code is poetry in motion ✨
          </p>
        </div>
      </div>

      {/* Beautiful Quotes Modal */}
      {isNotesOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-lg z-50 flex items-center justify-center p-2 sm:p-4">
          <div className="bg-gradient-to-br from-slate-900/95 via-violet-900/95 to-slate-900/95 backdrop-blur-xl rounded-2xl sm:rounded-3xl max-w-sm sm:max-w-4xl lg:max-w-6xl w-full max-h-[95vh] sm:max-h-[90vh] overflow-hidden border border-white/20 shadow-2xl">
            {/* Responsive Modal Header */}
            <div className="flex items-center justify-between p-4 sm:p-6 lg:p-8 border-b border-white/10 bg-gradient-to-r from-white/5 to-transparent">
              <div className="flex-1 min-w-0">
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold bg-gradient-to-r from-violet-400 via-fuchsia-400 to-emerald-400 bg-clip-text text-transparent mb-1 sm:mb-2">
                  Life Wisdom ✨
                </h2>
                <p className="text-gray-300 text-xs sm:text-sm lg:text-base hidden sm:block">Inspirational quotes and life lessons</p>
              </div>
              <button
                onClick={() => setIsNotesOpen(false)}
                className="group p-2 sm:p-3 hover:bg-white/10 rounded-xl transition-all duration-300 hover:scale-110 flex-shrink-0"
              >
                <X className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400 group-hover:text-white transition-colors duration-300" />
              </button>
            </div>

            {/* Responsive Quotes Grid */}
            <div className="p-4 sm:p-6 lg:p-8 overflow-y-auto max-h-[calc(95vh-80px)] sm:max-h-[calc(90vh-140px)] custom-scrollbar">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                {lifeQuotes.map((item, index) => (
                  <div
                    key={index}
                    className="group relative bg-gradient-to-br from-white/10 via-white/5 to-transparent backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-white/10 hover:border-white/30 transition-all duration-500 hover:scale-105 hover:-translate-y-2 hover:shadow-2xl cursor-pointer"
                    style={{animationDelay: `${index * 50}ms`}}
                  >
                    {/* Quote Background Pattern */}
                    <div className="absolute top-0 right-0 w-12 h-12 sm:w-16 sm:h-16 opacity-5">
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full text-white">
                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"/>
                      </svg>
                    </div>

                    {/* Category Badge */}
                    <div className="flex justify-between items-start mb-3 sm:mb-4">
                      <span className="px-2 sm:px-3 py-1 text-xs font-semibold bg-gradient-to-r from-violet-500/20 to-fuchsia-500/20 text-violet-300 rounded-full border border-violet-500/30 group-hover:from-violet-500/30 group-hover:to-fuchsia-500/30 transition-all duration-300">
                        {item.category}
                      </span>
                      <div className="w-2 h-2 bg-gradient-to-r from-violet-400 to-fuchsia-400 rounded-full opacity-0 group-hover:opacity-100 animate-pulse transition-opacity duration-300" />
                    </div>

                    {/* Quote Text */}
                    <blockquote className="text-white text-sm sm:text-base leading-relaxed mb-3 sm:mb-4 group-hover:text-violet-100 transition-colors duration-300 font-medium">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>

                    {/* Author */}
                    <div className="flex items-center gap-2 mt-auto">
                      <div className="w-6 sm:w-8 h-0.5 bg-gradient-to-r from-transparent to-violet-400 group-hover:to-fuchsia-400 transition-colors duration-300" />
                      <cite className="text-gray-400 text-xs sm:text-sm font-medium group-hover:text-violet-300 transition-colors duration-300 not-italic">
                        {item.author}
                      </cite>
                    </div>

                    {/* Hover Effects */}
                    <div className="absolute inset-0 rounded-xl sm:rounded-2xl bg-gradient-to-br from-violet-500/0 via-fuchsia-500/0 to-emerald-500/0 group-hover:from-violet-500/5 group-hover:via-fuchsia-500/5 group-hover:to-emerald-500/5 transition-all duration-500" />
                    
                    {/* Floating Particles on Hover */}
                    <div className="absolute top-3 left-3 sm:top-4 sm:left-4 w-1 h-1 bg-violet-400 rounded-full opacity-0 group-hover:opacity-100 animate-ping transition-opacity duration-300" />
                    <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 w-1.5 h-1.5 bg-fuchsia-400 rounded-full opacity-0 group-hover:opacity-100 animate-ping delay-200 transition-opacity duration-300" />
                    <div className="absolute top-1/2 right-4 sm:right-6 w-0.5 h-0.5 bg-emerald-400 rounded-full opacity-0 group-hover:opacity-100 animate-ping delay-400 transition-opacity duration-300" />
                  </div>
                ))}
              </div>

              {/* Footer Message */}
              <div className="text-center mt-8 sm:mt-12 p-4 sm:p-6 bg-gradient-to-r from-white/5 to-transparent rounded-xl sm:rounded-2xl border border-white/5">
                <p className="text-gray-400 text-xs sm:text-sm italic">
                  Every quote is a doorway to wisdom. Hover to discover the magic! ✨
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}