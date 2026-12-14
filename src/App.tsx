
const projetos = [
    {
        id: 1,
        titulo: "Sistema de almoxarifado",
        tecnologias: "React · TypeScript · FastAPI",
        imagem: "almoxarifado.png",
        link: "https://rafaellasalviano.com.br/almoxarifado/",
        botao: "Ver projeto ↗"
    },
    {
        id: 2,
        titulo: "Computação sustentável",
        tecnologias: "React · C# · MongoDB",
        imagem: "computacao-sustentavel.png",
        link: "",
        botao: "Projeto de pesquisa"
    }
];

const habilidades = [
    { titulo: "Frontend" },
    { titulo: "Backend" },
    { titulo: "Banco de dados" },
    { titulo: "Infraestrutura" }
];

const imagens = `${import.meta.env.BASE_URL}images/`;

function App() {
    return (
        <div className="min-h-screen bg-white">

            {/* HEADER */}

            <header className="bg-white border-b border-gray-500">

                <div className="max-w-6xl mx-auto px-6 py-5 flex flex-wrap items-center justify-between gap-4">

                    <a href="#inicio" className="text-xl font-semibold">
                        Rafaella<span className="text-primary">.</span>
                    </a>

                    <nav className="flex flex-wrap items-center gap-6">

                        <a href="#projetos" className="hover:text-primary">
                            Projetos
                        </a>

                        <a href="#inicio" className="hover:text-primary">
                            Sobre
                        </a>

                        <a href="#tecnologias" className="hover:text-primary">
                            Tecnologias
                        </a>

                        <a
                            href="#contato"
                            className="bg-primary text-white px-4 py-3 rounded hover:bg-primary-600 hover:text-white"
                        >
                            Contato
                        </a>

                    </nav>

                </div>

            </header>

            <main>

                {/* SOBRE MIM */}

                <section id="inicio" className="bg-white">

                    <div className="max-w-6xl mx-auto px-6 py-16">

                        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-12 items-center">

                            {/* APRESENTAÇÃO */}

                            <div>

                                <h1 className="text-5xl text-primary mb-10">
                                    Sobre mim
                                </h1>

                                <p className="text-lg text-gray mb-4">
                                    Olá, sou Rafaella Salviano. Formação em Engenharia
                                    Mecânica pela UFMG e MBA em Engenharia de Software
                                    pela USP/ESALQ.
                                </p>

                                <p className="text-lg text-gray-700 mb-4">
                                    Este é meu portfólio de projetos em desenvolvimento
                                    de software.
                                </p>

                            </div>

                            {/* CURSOR */}

                            <div className="flex items-center justify-center">

                                <svg
                                    viewBox="0 0 200 200"
                                    className="w-[110px] h-[110px] drop-shadow-lg"
                                    aria-hidden="true"
                                >
                                    <path
                                        d="M48 22 L153 113 L105 117 L129 165 L105 177 L81 128 L48 162 Z"
                                        fill="#111111"
                                        stroke="#111111"
                                        strokeWidth="9"
                                        strokeLinejoin="round"
                                    />
                                </svg>

                            </div>

                        </div>

                    </div>

                </section>

                {/* PROJETOS */}

                <section id="projetos" className="bg-gray-300">

                    <div className="max-w-6xl mx-auto px-6 py-12">

                        <h2 className="text-4xl  text-primary leading-tight mb-8">
                            Projetos selecionados
                        </h2>

                        <p className="text-lg text-gray-700 mb-8">
                            Aplicações desenvolvidas e estudos realizados.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            {projetos.map((projeto) => (

                                <article
                                    key={projeto.id}
                                    className="bg-white rounded p-4 hover:shadow-md transition-shadow"
                                >

                                    {/* IMAGEM DO PROJETO */}

                                    <div className="aspect-[16/10] bg-white rounded overflow-hidden border border-gray-500">

                                        <img
                                            src={`${imagens}${projeto.imagem}`}
                                            alt={projeto.titulo}
                                            className="w-full h-full object-contain"
                                        />

                                    </div>

                                    {/* INFORMAÇÕES DO PROJETO */}

                                    <div className="pt-4">

                                        <h3 className="text-xl font-semibold mb-2">
                                            {projeto.titulo}
                                        </h3>

                                        <p className="text-gray-700 mb-3">
                                            {projeto.tecnologias}
                                        </p>

                                        {projeto.link ? (

                                            <a
                                                href={projeto.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-primary hover:text-primary-600"
                                            >
                                                {projeto.botao}
                                            </a>

                                        ) : (

                                            <span className="text-primary">
                                                {projeto.botao}
                                            </span>

                                        )}

                                    </div>

                                </article>

                            ))}

                        </div>

                    </div>

                </section>

                {/* ÁREAS DE INTERESSE */}

                <section id="tecnologias" className="bg-white">

                    <div className="max-w-6xl mx-auto px-6 py-16">

                        <h2 className="text-4xl text-primary leading-tight mb-8">
                            Áreas de interesse
                        </h2>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

                            {habilidades.map((habilidade) => (

                                <div
                                    key={habilidade.titulo}
                                    className="aspect-square bg-white border border-gray-500 rounded-2xl flex items-center justify-center text-center p-4 hover:shadow-md transition-shadow"
                                >

                                    <h3 className="text-lg font-medium">
                                        {habilidade.titulo}
                                    </h3>

                                </div>

                            ))}

                        </div>

                    </div>

                </section>

                {/* CONTATO */}

                <section id="contato" className="bg-primary text-white">

                    <div className="max-w-6xl mx-auto px-6 py-12">

                        <div className="flex flex-wrap items-center justify-between gap-6">

                            <div>

                                <h2 className="text-3xl font-semibold mb-2">
                                    Contato
                                </h2>

                                <p className="text-lg text-white">
                                    E-mail e GitHub.
                                </p>

                            </div>

                            {/* REDES SOCIAIS */}

                            <div className="flex items-center gap-4">

                                {/* EMAIL */}

                                <a
                                    href="mailto:rafaellasalviano.contact@gmail.com"
                                    aria-label="Enviar e-mail"
                                    className="bg-white text-primary w-12 h-12 rounded-full flex items-center justify-center hover:bg-primary-200 transition-colors"
                                >

                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                        className="w-6 h-6"
                                    >
                                        <rect
                                            x="3"
                                            y="5"
                                            width="18"
                                            height="14"
                                            rx="2"
                                        />
                                        <path d="m3 6 9 7 9-7" />
                                    </svg>

                                </a>

                                {/* GITHUB */}

                                <a
                                    href="https://github.com/rafasalviano"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="GitHub"
                                    className="bg-white text-primary w-12 h-12 rounded-full flex items-center justify-center hover:bg-primary-200 transition-colors"
                                >

                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="currentColor"
                                        className="w-6 h-6"
                                    >
                                        <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.24 1.16-3.03-.12-.29-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.16a10.8 10.8 0 0 1 5.64 0c2.15-1.46 3.1-1.16 3.1-1.16.61 1.55.23 2.69.11 2.98.72.79 1.16 1.8 1.16 3.03 0 4.32-2.63 5.28-5.14 5.56.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z" />
                                    </svg>

                                </a>

                                {/* LINKEDIN */}

                                {/* <div className="bg-white text-primary w-12 h-12 rounded-full flex items-center justify-center">

                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="currentColor"
                                        className="w-6 h-6"
                                    >
                                        <path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2ZM8 19H5V9h3ZM6.5 7.7a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-5.4c0-1.3-.5-2.1-1.6-2.1-1.2 0-1.9.8-1.9 2.1V19h-3V9h3v1.4a3.3 3.3 0 0 1 2.9-1.6c2.1 0 3.6 1.3 3.6 4.2Z" />
                                    </svg>

                                </div> */}

                            </div>

                        </div>

                    </div>

                </section>

            </main>

            {/* FOOTER */}

            <footer className="bg-white">

                <div className="max-w-6xl mx-auto px-6 py-6 flex flex-wrap items-center justify-between gap-4">

                    <p className="text-gray-700">
                        {new Date().getFullYear()} Rafaella Salviano.
                    </p>

                    <a href="#inicio" className="text-primary">
                        Voltar ao topo ↑
                    </a>

                </div>

            </footer>

        </div>
    );
}

export default App;
