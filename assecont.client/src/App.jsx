
import './App.css'

const services = [
    {
        number: '01',
        icon: '▤',
        title: 'Contabilidade',
        description:
            'Gestão contábil completa para manter sua empresa organizada, regularizada e preparada para crescer.',
    },
    {
        number: '02',
        icon: '％',
        title: 'Fiscal e Tributário',
        description:
            'Apuração de impostos, obrigações fiscais e orientação para uma gestão tributária eficiente.',
    },
    {
        number: '03',
        icon: '♙',
        title: 'Departamento Pessoal',
        description:
            'Administração da folha de pagamento, admissões, rescisões e rotinas trabalhistas.',
    },
    {
        number: '04',
        icon: '▣',
        title: 'Societário',
        description:
            'Abertura, alteração e encerramento de empresas, além de toda a documentação societária.',
    },
    {
        number: '05',
        icon: '◉',
        title: 'Pessoa Física',
        description:
            'Orientação e suporte para declarações de imposto de renda e outras necessidades fiscais.',
    },
    {
        number: '06',
        icon: '↗',
        title: 'Consultoria',
        description:
            'Informações e orientações para apoiar decisões e melhorar a gestão do seu negócio.',
    },
]

function App() {
    return (
        <div className="site">

            {/* NAVBAR */}
            <header className="navbar">
                <div className="container nav-content">
                    <a href="#inicio" className="brand">
                        <div className="brand-symbol">A</div>
                        <div className="brand-name">
                            <strong>ASSECONT</strong>
                            <span>CONTABILIDADE</span>
                        </div>
                    </a>

                    <nav className="nav-links">
                        <a href="#inicio">Início</a>
                        <a href="#sobre">Quem somos</a>
                        <a href="#servicos">Serviços</a>
                        <a href="#contato">Contato</a>
                    </nav>

                    <a href="#contato" className="nav-button">
                        Fale conosco <span>↗</span>
                    </a>
                </div>
            </header>

            <main>

                {/* HERO */}
                <section className="hero" id="inicio">
                    <div className="hero-glow"></div>

                    <div className="container hero-content">
                        <div className="hero-text">
                            <div className="eyebrow">
                                <span className="eyebrow-dot"></span>
                                CONTABILIDADE E CONSULTORIA
                            </div>

                            <h1>
                                Mais clareza para
                                <br />
                                seus negócios.
                                <br />
                                <span>Mais confiança</span>
                                <br />
                                para o seu futuro.
                            </h1>

                            <p>
                                Cuidamos da contabilidade da sua empresa para que você
                                tenha mais tranquilidade, segurança e tempo para focar
                                no que realmente importa: crescer.
                            </p>

                            <div className="hero-actions">
                                <a href="#contato" className="primary-button">
                                    Entre em contato <span>↗</span>
                                </a>

                                <a href="#servicos" className="secondary-button">
                                    Conheça nossos serviços
                                </a>
                            </div>

                            <div className="hero-note">
                                <span className="note-icon">✓</span>
                                Compromisso, transparência e confiança em cada etapa.
                            </div>
                        </div>

                        <div className="hero-visual">
                            <div className="visual-decoration"></div>

                            <div className="visual-card">
                                <div className="visual-top">
                                    <span>ASSECONT</span>
                                    <span className="visual-status">
                                        <i></i> Ao seu lado
                                    </span>
                                </div>

                                <div className="visual-illustration">
                                    <div className="illustration-circle circle-one"></div>
                                    <div className="illustration-circle circle-two"></div>

                                    <div className="illustration-building">
                                        <div className="building-roof"></div>
                                        <div className="building-body">
                                            <div className="building-columns">
                                                <i></i>
                                                <i></i>
                                                <i></i>
                                            </div>
                                            <div className="building-door"></div>
                                        </div>
                                    </div>

                                    <div className="floating-card floating-one">
                                        <span className="floating-icon">↗</span>
                                        <div>
                                            <small>Seu negócio</small>
                                            <strong>Em evolução</strong>
                                        </div>
                                    </div>

                                    <div className="floating-card floating-two">
                                        <span className="floating-check">✓</span>
                                        <div>
                                            <small>Nosso compromisso</small>
                                            <strong>Segurança e confiança</strong>
                                        </div>
                                    </div>
                                </div>

                                <div className="visual-bottom">
                                    <div>
                                        <strong>ASSECONT</strong>
                                        <small>Parceira do seu negócio</small>
                                    </div>
                                    <span className="visual-arrow">↗</span>
                                </div>
                            </div>

                            <div className="visual-caption">
                                <span>01 / 03</span>
                                <div className="caption-line"></div>
                                <span>CONTABILIDADE COM CONFIANÇA</span>
                            </div>
                        </div>
                    </div>

                    <div className="hero-bottom container">
                        <span>UMA PARCERIA PARA CADA ETAPA</span>
                        <div className="hero-bottom-line"></div>
                        <span>ASSECONT SC</span>
                    </div>
                </section>

                {/* SOBRE */}
                <section className="about section" id="sobre">
                    <div className="container about-grid">
                        <div className="about-heading">
                            <div className="section-label">
                                <span></span> QUEM SOMOS
                            </div>

                            <h2>
                                Muito além dos números,
                                <span> pessoas e negócios.</span>
                            </h2>
                        </div>

                        <div className="about-description">
                            <p>
                                Acreditamos que uma boa contabilidade vai muito além
                                de números e obrigações. É sobre construir relações
                                de confiança, oferecer orientação e contribuir para
                                o desenvolvimento de cada negócio.
                            </p>

                            <p>
                                A Assecont trabalha para oferecer suporte contábil
                                e administrativo, buscando soluções que acompanhem
                                as necessidades de seus clientes.
                            </p>

                            <a href="#contato" className="text-link">
                                Conheça a Assecont <span>↗</span>
                            </a>
                        </div>
                    </div>

                    <div className="container about-values">
                        <div className="value-item">
                            <span>01</span>
                            <strong>Compromisso</strong>
                            <p>Responsabilidade em cada serviço prestado.</p>
                        </div>

                        <div className="value-item">
                            <span>02</span>
                            <strong>Transparência</strong>
                            <p>Relacionamentos construídos com confiança.</p>
                        </div>

                        <div className="value-item">
                            <span>03</span>
                            <strong>Parceria</strong>
                            <p>Ao lado dos clientes em cada etapa.</p>
                        </div>
                    </div>
                </section>

                {/* SERVIÇOS */}
                <section className="services section" id="servicos">
                    <div className="container">
                        <div className="services-heading">
                            <div>
                                <div className="section-label">
                                    <span></span> NOSSAS SOLUÇÕES
                                </div>

                                <h2>
                                    Tudo o que sua empresa
                                    <br />
                                    <span>precisa em um só lugar.</span>
                                </h2>
                            </div>

                            <p>
                                Soluções contábeis e administrativas para simplificar
                                sua rotina e ajudar você a cuidar melhor do seu negócio.
                            </p>
                        </div>

                        <div className="services-grid">
                            {services.map((service) => (
                                <article className="service-card" key={service.number}>
                                    <div className="service-card-top">
                                        <span className="service-number">{service.number}</span>
                                        <span className="service-icon">{service.icon}</span>
                                    </div>

                                    <h3>{service.title}</h3>
                                    <p>{service.description}</p>

                                    <a href="#contato" aria-label={`Consultar ${service.title}`}>
                                        <span>Saiba mais</span>
                                        <span className="service-arrow">↗</span>
                                    </a>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                {/* DESTAQUE */}
                <section className="highlight">
                    <div className="container highlight-content">
                        <div>
                            <div className="section-label light-label">
                                <span></span> SUA EMPRESA MERECE
                            </div>

                            <h2>
                                Mais tempo para
                                <br />
                                <span>fazer acontecer.</span>
                            </h2>

                            <p>
                                Deixe as questões contábeis com quem entende.
                                Conte com a Assecont para acompanhar sua empresa
                                com atenção e responsabilidade.
                            </p>

                            <a href="#contato" className="highlight-button">
                                Vamos conversar <span>↗</span>
                            </a>
                        </div>

                        <div className="highlight-symbol">
                            <div className="symbol-ring ring-one"></div>
                            <div className="symbol-ring ring-two"></div>
                            <div className="symbol-center">A</div>
                            <span className="symbol-caption">ASSECONT SC</span>
                        </div>
                    </div>
                </section>

                {/* CONTATO */}
                <section className="contact section" id="contato">
                    <div className="container">
                        <div className="contact-heading">
                            <div className="section-label">
                                <span></span> FALE CONOSCO
                            </div>

                            <h2>
                                Vamos conversar sobre
                                <br />
                                <span>o futuro do seu negócio?</span>
                            </h2>

                            <p>
                                Entre em contato com nossa equipe. Estamos prontos
                                para ouvir você e entender como podemos ajudar.
                            </p>
                        </div>

                        <div className="contact-grid">
                            <div className="contact-info">
                                <div className="contact-item">
                                    <div className="contact-icon">⌖</div>
                                    <div>
                                        <small>Endereço</small>
                                        <strong>Assecont - Santa Catarina</strong>
                                        <p>Consulte nossa localização no mapa.</p>
                                    </div>
                                </div>

                                <div className="contact-item">
                                    <div className="contact-icon">☎</div>
                                    <div>
                                        <small>Telefone</small>
                                        <strong>Entre em contato conosco</strong>
                                        <p>Adicione aqui o telefone oficial da empresa.</p>
                                    </div>
                                </div>

                                <div className="contact-item">
                                    <div className="contact-icon">✉</div>
                                    <div>
                                        <small>E-mail</small>
                                        <strong>Atendimento Assecont</strong>
                                        <p>Adicione aqui o e-mail oficial.</p>
                                    </div>
                                </div>

                                <a
                                    href="https://www.google.com/maps/search/?api=1&query=Assecont+Santa+Catarina"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="map-link"
                                >
                                    Abrir no Google Maps ↗
                                </a>
                            </div>

                            <div className="map-container">
                                <iframe
                                    title="Localização da Assecont"
                                    src="https://maps.google.com/maps?q=Assecont%20Santa%20Catarina&t=&z=14&ie=UTF8&iwloc=&output=embed"
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    allowFullScreen
                                ></iframe>
                            </div>
                        </div>
                    </div>
                </section>

            </main>

            {/* FOOTER */}
            <footer className="footer">
                <div className="container footer-main">
                    <a href="#inicio" className="brand footer-brand">
                        <div className="brand-symbol">A</div>
                        <div className="brand-name">
                            <strong>ASSECONT</strong>
                            <span>CONTABILIDADE</span>
                        </div>
                    </a>

                    <p>
                        Contabilidade com compromisso, transparência
                        e confiança para o seu negócio.
                    </p>

                    <div className="footer-links">
                        <a href="#inicio">Início</a>
                        <a href="#sobre">Quem somos</a>
                        <a href="#servicos">Serviços</a>
                        <a href="#contato">Contato</a>
                    </div>
                </div>

                <div className="container footer-bottom">
                    <span>© {new Date().getFullYear()} Assecont. Todos os direitos reservados.</span>
                    <span>Desenvolvido com dedicação.</span>
                </div>
            </footer>

        </div>
    )
}

export default App
