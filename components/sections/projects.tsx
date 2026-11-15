'use client'
import { Reveal } from '../ui/reveal'
import Image from 'next/image'

export function Projects() {
  const projects = [
    {
      index: '01',
      title: 'Bayesian Network Studio',
      description: 'Bayesian-network consistency verification pipeline in 7 steps: data import, fuzzy variable labeling (3 membership shapes, adjustable overlap), Bayesian computation, case generation, LLM-based rules, classification and inverse analysis. FastAPI REST backend with isolated, time-limited computation and an Angular 18 UI with live curve preview; tested on networks up to 9 variables linked to a parent.',
      technologies: ['Python', 'FastAPI', 'pandas', 'NetworkX', 'Angular 18', 'TypeScript', 'Tailwind CSS', 'Ollama'],
      tags: ['#BayesianNetwork', '#LLM', '#FastAPI', '#Angular', '#FuzzyLogic'],
      image: '/projects/bayesian-network-studio.png',
      link: 'https://github.com/imadelmiri12/bayesian-network-studio',
      live: false,
    },
    {
      index: '02',
      title: 'Real-Time Amazon Sentiment Analysis',
      description: 'Distributed Big Data pipeline for real-time sentiment analysis of Amazon reviews using Kafka, Spark Structured Streaming and Machine Learning. Reviews are streamed through Kafka, processed in parallel with Spark MLlib and visualized live in a Flask dashboard.',
      technologies: ['Apache Kafka', 'PySpark', 'Spark MLlib', 'MongoDB', 'Docker', 'Flask'],
      tags: ['#BigData', '#Spark', '#Kafka', '#MachineLearning', '#Streaming'],
      image: '/projects/amazon-bigdata.png',
      link: 'https://github.com/imadelmiri12/real-time-amazon-sentiment-analysis',
      live: false,
    },
    {
      index: '03',
      title: 'PhishGuard — Multilingual Phishing Detection',
      description: 'RAG-based multilingual phishing detection system (EN/FR/AR) with hybrid FAISS+BM25+RRF retrieval, LLaMA-3.3-70B via Groq API, URL analysis module, and Flask web dashboard. Dataset: 3,038 custom entries across 4 channels.',
      technologies: ['Python', 'Flask', 'FAISS', 'BM25', 'Sentence-BERT', 'LLaMA-3.3-70B', 'Groq API'],
      tags: ['#RAG', '#LLM', '#Phishing', '#NLP', '#Cybersecurity', '#Multilingual'],
      image: '/projects/phishguard.png',
      link: 'https://github.com/begdouri-marwa/Phishing_Analysis_Project.git',
      live: false,
    },
    {
      index: '04',
      title: 'Restaurant Allocation — Multi-Agent System',
      description: 'Distributed multi-agent restaurant allocation system using JADE with FIPA-ACL communication, deliberation strategies and adaptive reservation behaviors.',
      technologies: ['Java', 'JADE', 'Swing', 'FIPA-ACL'],
      tags: ['#MultiAgentSystems', '#DistributedAI', '#JADE', '#Simulation'],
      image: '/projects/restaurant-mas.jpeg',
      link: 'https://github.com/imadelmiri12/restaurant-allocation-mas',
      live: false,
    },
    {
      index: '05',
      title: 'Smart Energy Monitor — IoT & AI',
      description: 'Real-time smart home energy monitoring platform using ESP32, MQTT, Node-RED, MongoDB and Isolation Forest anomaly detection.',
      technologies: ['ESP32', 'MQTT', 'Node-RED', 'MongoDB', 'Flask', 'Isolation Forest'],
      tags: ['#IoT', '#MachineLearning', '#MQTT', '#NodeRED', '#SmartHome'],
      image: '/projects/smart-energy-monitor.png',
      link: 'https://github.com/imadelmiri12/Smart-Energy-Monitor-IoT-AI-System',
      live: false,
    },
    {
      index: '06',
      title: 'ML Analytics Platform',
      description: 'End-to-End ML web app with automated preprocessing, automatic problem-type detection and 10+ algorithm comparison with visualizations.',
      technologies: ['Python', 'Flask', 'Scikit-learn', 'React', 'Next.js'],
      tags: ['#MachineLearning', '#Flask', '#React', '#DataScience'],
      image: '/projects/ml-analytics.png',
      link: 'https://github.com/imadelmiri12/ml-analytics-platform',
      live: false,
    },
    {
      index: '07',
      title: 'Heritage AI - Artisanat Marocain',
      description: 'AI platform for automatic classification of Moroccan craft products for cultural heritage valorization. CNN model with 98% accuracy deployed in production.',
      technologies: ['Python', 'CNN', 'Transfer Learning', 'Flask', 'React.js'],
      tags: ['#DeepLearning', '#CNN', '#Flask', '#React'],
      image: '/projects/heritage-ai.png',
      link: 'https://heritageartisanatai.vercel.app/home',
      live: true,
    },
    {
      index: '08',
      title: 'Incident Management System',
      description: 'Full-stack web app for managing incidents at TangerMED port with role-based access, incident workflows and dynamic dashboards. Built during PFE internship.',
      technologies: ['Angular', 'Java Spring Boot', 'MySQL'],
      tags: ['#Angular', '#SpringBoot', '#MySQL', '#PFE'],
      image: '/projects/incident-mgmt.png',
      link: null,
      live: false,
    },
    {
      index: '09',
      title: 'Cybersecurity RAG Pipeline',
      description: 'RAG-based phishing detection architecture using semantic retrieval, BM25 search, Sentence-BERT embeddings and Mistral LLM integration.',
      technologies: ['Python', 'LangChain', 'FAISS', 'Sentence-BERT', 'Mistral'],
      tags: ['#RAG', '#LLM', '#Cybersecurity', '#NLP'],
      image: '/projects/cyber-rag.png',
      link: 'https://github.com/imadelmiri12/cybersecurity-rag-architectures',
      live: false,
    },
  ]

  return (
    <section
      id="projects"
      className="py-24 sm:py-36 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #EADFCD 0%, #F2E8DA 100%)', fontFamily: "var(--font-dm-sans), sans-serif" }}
    >
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(110,170,240,0.45), transparent)' }} />

      <div className="mx-auto max-w-7xl px-6 lg:px-12 relative z-10">
        <Reveal>
          <div className="mb-20">
            <div className="flex items-center gap-4 mb-5">
              <div className="h-px w-10" style={{ background: '#8EC5FF' }} />
              <span className="text-xs font-semibold uppercase tracking-[0.35em]" style={{ color: '#2A6BB8' }}>Portfolio</span>
            </div>
            <h2 className="font-bold text-[#3B2418]" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', letterSpacing: '-0.02em', fontFamily: "var(--font-fraunces), Georgia, serif" }}>
              Featured Projects
            </h2>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map(({ index, title, description, technologies, tags, image, link, live }, i) => (
            <Reveal key={title} delay={Math.min(i, 8) * 60}>
              <div
                className="group relative flex flex-col overflow-hidden transition-[border-color,box-shadow] duration-300"
                style={{
                  background: 'rgba(255,255,255,0.55)',
                  border: '1px solid rgba(59,36,24,0.14)',
                  borderRadius: '12px',
                  transformStyle: 'preserve-3d',
                  willChange: 'transform',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'rgba(42,107,184,0.36)'
                  e.currentTarget.style.boxShadow = '0 20px 40px rgba(59,36,24,0.165)'
                  e.currentTarget.style.transition = 'border-color 0.3s, box-shadow 0.3s'
                }}
                onMouseMove={e => {
                  const card = e.currentTarget
                  const rect = card.getBoundingClientRect()
                  const px = (e.clientX - rect.left) / rect.width - 0.5
                  const py = (e.clientY - rect.top) / rect.height - 0.5
                  card.style.transition = 'border-color 0.3s, box-shadow 0.3s'
                  card.style.transform = `perspective(900px) rotateX(${(-py * 6).toFixed(2)}deg) rotateY(${(px * 6).toFixed(2)}deg) translateY(-4px) scale(1.01)`
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'rgba(59,36,24,0.14)'
                  e.currentTarget.style.boxShadow = 'none'
                  e.currentTarget.style.transition = 'transform 0.4s ease, border-color 0.3s, box-shadow 0.3s'
                  e.currentTarget.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0) scale(1)'
                }}
              >
                {/* Image */}
                <div className="relative w-full overflow-hidden" style={{ height: '200px', background: '#EADFCD' }}>
                  {image ? (
                    <Image
                      src={image}
                      alt={title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="text-6xl font-bold" style={{ color: 'rgba(110,170,240,0.15)', fontFamily: "var(--font-fraunces), Georgia, serif" }}>
                        {index}
                      </div>
                    </div>
                  )}

                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(242,232,218,0.8) 0%, transparent 60%)' }} />

                  {live && (
                    <div
                      className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold"
                      style={{ background: 'rgba(59,36,24,0.385)', border: '1px solid rgba(46,139,87,0.5)', color: '#2E8B57', backdropFilter: 'blur(8px)' }}
                    >
                      <span className="pulse-soft" style={{ width: 6, height: 6, borderRadius: '50%', background: '#2E8B57', display: 'inline-block' }} />
                      Live
                    </div>
                  )}

                  <div className="absolute bottom-3 left-4 text-xs font-bold uppercase tracking-widest" style={{ color: 'rgba(110,170,240,0.975)' }}>
                    {index}
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 p-6">
                  <h3
                    className="font-bold text-[#3B2418] mb-3 group-hover:text-[#5BA3F0] transition-colors duration-300"
                    style={{ fontFamily: "var(--font-fraunces), Georgia, serif", fontSize: '1.25rem', letterSpacing: '-0.01em' }}
                  >
                    {title}
                  </h3>

                  <p className="text-sm leading-relaxed mb-5 flex-1" style={{ color: '#86685A', lineHeight: 1.75 }}>
                    {description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {tags.map(tag => (
                      <span key={tag} className="text-xs font-medium" style={{ color: '#2A6BB8' }}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 pt-4" style={{ borderTop: '1px solid rgba(59,36,24,0.14)' }}>
                    {technologies.map(tech => (
                      <span
                        key={tech}
                        className="text-xs px-2.5 py-1"
                        style={{ color: '#6E5242', border: '1px solid rgba(59,36,24,0.14)', background: 'rgba(255,255,255,0.55)', borderRadius: '4px' }}
                      >
                        {tech}
                      </span>
                    ))}
                    {link && (
                      <a
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-auto text-xs px-3 py-1 font-semibold transition-all duration-200"
                        style={{ color: '#2A6BB8', border: '1px solid rgba(42,107,184,0.36)', borderRadius: '4px' }}
                        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(110,170,240,0.15)' }}
                        onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}
                      >
                        View →
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(110,170,240,0.225), transparent)' }} />
    </section>
  )
}
