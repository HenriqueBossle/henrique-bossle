import Card from "../components/Card"
import Navbar from "../components/Navbar"
import projects from "../data/projects"
import "./Home.css"
import { useEffect, useRef } from "react"
import me from "../assets/img/me.jpeg"
import Footer from "../components/Footer"

function Home() {
  const techRef = useRef(null)
  const aboutRef = useRef(null)
  const projectsRef = useRef(null)
  const starsRef = useRef(null)

  useEffect(() => {
    const canvas = starsRef.current
    const context = canvas?.getContext("2d")
    if (!canvas || !context) return

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let width = 0
    let height = 0
    let animationFrame
    let stars = []
    let lastFrame = 0

    const resize = () => {
      const bounds = canvas.getBoundingClientRect()
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
      width = bounds.width
      height = bounds.height
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
      stars = Array.from({ length: Math.max(42, Math.round((width * height) / 9000)) }, () => {
        const speedX = (Math.random() - 0.5) * 0.12
        const speedY = (Math.random() - 0.5) * 0.12
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 0.8 + 0.45,
          speedX,
          speedY,
          targetSpeedX: speedX,
          targetSpeedY: speedY,
          directionChangeIn: 500 + Math.random() * 2200,
          phase: Math.random() * Math.PI * 2,
        }
      })
      draw(0, true)
    }

    const draw = (time, staticFrame = false) => {
      context.clearRect(0, 0, width, height)
      const elapsed = staticFrame ? 0 : Math.min(time - lastFrame, 40)
      lastFrame = time

      if (!staticFrame) {
        stars.forEach((star) => {
          star.directionChangeIn -= elapsed
          if (star.directionChangeIn <= 0) {
            star.targetSpeedX = (Math.random() - 0.5) * 0.12
            star.targetSpeedY = (Math.random() - 0.5) * 0.12
            star.directionChangeIn = 700 + Math.random() * 2400
          }
          star.speedX += (star.targetSpeedX - star.speedX) * Math.min(1, elapsed * 0.0007)
          star.speedY += (star.targetSpeedY - star.speedY) * Math.min(1, elapsed * 0.0007)
          star.x = (star.x + star.speedX * elapsed + width) % width
          star.y = (star.y + star.speedY * elapsed + height) % height
        })
      }

      stars.forEach((star) => {
        const twinkle = staticFrame ? 0.35 : 0.25 + Math.sin(time * 0.0007 + star.phase) * 0.12
        context.beginPath()
        context.arc(star.x, star.y, star.radius, 0, Math.PI * 2)
        context.fillStyle = `rgba(220, 240, 255, ${twinkle})`
        context.shadowColor = "rgba(93, 190, 255, 0.55)"
        context.shadowBlur = star.radius * 3
        context.fill()
      })
      context.shadowBlur = 0

      if (!staticFrame && !reduceMotion.matches) animationFrame = window.requestAnimationFrame(draw)
    }

    const startAnimation = () => {
      window.cancelAnimationFrame(animationFrame)
      if (reduceMotion.matches) draw(0, true)
      else animationFrame = window.requestAnimationFrame(draw)
    }

    resize()
    startAnimation()
    window.addEventListener("resize", resize)
    reduceMotion.addEventListener("change", startAnimation)
    return () => {
      window.cancelAnimationFrame(animationFrame)
      window.removeEventListener("resize", resize)
      reduceMotion.removeEventListener("change", startAnimation)
    }
  }, [])

  const scrollToSection = (ref) => {
    ref.current.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal--visible")
          }
        });
      },
      { threshold: 0 }
    )

    const sections = [aboutRef.current, techRef.current, projectsRef.current]
    sections.forEach(section => {
      if (section) observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div className="app-wrapper dark-theme">
      <Navbar
        scrollToSection={scrollToSection}
        techRef={techRef}
        aboutRef={aboutRef}
        projectsRef={projectsRef}
      />

      <header className="header">
        <canvas ref={starsRef} className="header__stars" aria-hidden="true" />
        <div className="header__main-info">
          <img className="header__photo" src={me} alt="Henrique Bossle" />

          <div className="header__text">
            <h1 className="header__name">Henrique Bossle</h1>
            <h2 className="header__role">Desenvolvedor Full-Stack</h2>
            <p className="header__slogan">
              APIs em Laravel e interfaces em React, publicadas em produção.
            </p>

            <div className="header__buttons">
              <a className="btn btn--primary" href="https://www.linkedin.com/in/henrique-bossle-219b622b9/" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a className="btn btn--secondary" href="https://github.com/HenriqueBossle" target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a className="btn btn--outline" href="../Henrique-Bossle-Desenvolvedor-FullStack (1).pdf" target="_blank">
                Meu Curriculo 
              </a>
            </div>
          </div>
        </div>

        <div ref={techRef} className="tech-bar">
          <h3 className="tech-bar__title">Tecnologias</h3>
          <div className="tech-bar__list">
            {[
              "PHP", "Laravel", "React", "API Rest", "MySQL", "PostgreSQL"
            ].map((tech, index) => (
              <div key={index} className="tech-bar__item" style={{ "--badge-index": index }}>
                {tech}
              </div>
            ))}
          </div>
        </div>
      </header>

      <main className="main-content">
        <section ref={aboutRef} className="about-section reveal">
          <h2 className="section-title">Sobre mim</h2>
          <div className="about-card">
            <div className="about-card__column">
              <p className="p-text">Meu nome é Henrique Gonçalves Bossle, sou estudante de Análise e Desenvolvimento de Sistemas na ULBRA, atualmente cursando o 5º semestre. Sou apaixonado por tecnologia e programação e tenho como objetivo atuar como desenvolvedor Full Stack, participando da criação de aplicações web completas, desde a estruturação do backend até o desenvolvimento de interfaces modernas e responsivas.</p>
              <p className="p-text">Realizo trabalhos como freelancer, desenvolvendo aplicações e sites utilizando React.js e Laravel, além de atuar na manutenção e atualização de blogs e sites com PHP e WordPress. Essas experiências me proporcionaram contato com demandas reais, desafios técnicos e diferentes necessidades de projetos web.</p>
              <p className="p-text">No backend, trabalho principalmente com PHP e Laravel, desenvolvendo APIs REST, regras de negócio, autenticação, operações CRUD e aplicações seguindo padrões de arquitetura como MVC. No frontend, utilizo React.js e JavaScript, além de HTML, CSS, Bootstrap e Tailwind CSS, para construir interfaces dinâmicas e integradas aos serviços do backend.</p>
            </div>
            <div className="about-card__column">
              <p className="p-text">Também possuo conhecimentos em bancos de dados relacionais, principalmente MySQL e PostgreSQL, além de ferramentas e tecnologias como Git, Docker e Postman. Tenho experiência com publicação e hospedagem de aplicações, utilizando plataformas como Render, Vercel, Neon DB, hospedagem compartilhada Locaweb e SAN Internet. Também venho explorando o desenvolvimento de soluções com inteligência artificial utilizando NeuronAI em PHP.</p>
              <p className="p-text">Atualmente, estou aprofundando meus conhecimentos no desenvolvimento Full Stack, buscando evoluir constantemente em boas práticas de programação, arquitetura de software, segurança e construção de sistemas bem estruturados.</p>
              <p className="p-text">Este portfólio foi desenvolvido com React.js e reúne alguns dos principais projetos que construí ao longo da minha trajetória, incluindo projetos pessoais e trabalhos realizados como freelancer, alguns deles publicados em produção.</p>
            </div>
</div>
        </section>

        <section ref={projectsRef} className="projects-section">
          <h2 className="section-title">Meus Projetos</h2>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <Card key={project.id} project={project} index={index} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default Home