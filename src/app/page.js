'use client';

import { useState, useEffect } from 'react';
import styles from './page.module.css';

const portfolioImages = [
  '10.jpeg', '11.jpeg', '12.jpeg', '13.jpeg', '14.jpeg', '15.jpeg', '16.jpeg', 
  '17.jpeg', '18.jpeg', '19.jpeg', '2.jpeg', '20.jpeg', '21.jpeg', '22.jpeg', 
  '23.jpeg', '24.jpeg', '25.jpeg', '26.jpeg', '27.jpeg', '28.jpeg', 
  '29-continuamos.jpeg', '3.jpeg', '5.jpeg', '6.jpeg', '7.jpeg', '8.jpeg', '9.jpeg'
];

const portfolioVideos = ['1.mp4', '4.mp4'];

const shuffleArray = (array) => {
  const newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
};

export default function Home() {
  const [randomPortfolio, setRandomPortfolio] = useState([]);
  const [formData, setFormData] = useState({ name: '', phone: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  useEffect(() => {
    // Mezclar imágenes al cargar para "al azar"
    const shuffled = shuffleArray(portfolioImages).slice(0, 12); // Mostrar 12
    setRandomPortfolio(shuffled);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage('');

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitMessage('¡Mensaje enviado con éxito! Te contactaremos pronto.');
        setFormData({ name: '', phone: '' });
      } else {
        setSubmitMessage('Hubo un error al enviar el mensaje. Intenta de nuevo.');
      }
    } catch (error) {
      setSubmitMessage('Error de red. Intenta de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main>
      {/* Hero Section */}
      <section className={styles.hero} id="inicio">
        <div className={`container ${styles.heroContent} animate-fade-in`}>
          <img src="/assets/perfil/FOTODELPERFIl.png" alt="Grey Sheep Tatts Logo" className={styles.logo} />
          <h1 className={styles.title}>Grey Sheep Tatts</h1>
          <p className={styles.subtitle}>Tinta que cuenta historias 🖤 BLACKWORK / WHIPSHADING | Ibagué - Colombia</p>
          <a href="#cotizar" className="btn">Quiero Cotizar</a>
        </div>
      </section>

      {/* Sobre Nosotros Section */}
      <section className={styles.about} id="nosotros">
        <div className="container">
          <div className={styles.aboutGrid}>
            <div className={styles.aboutText}>
              <h3>Nuestra Esencia</h3>
              <p>GREY SHEEP TATTO nace de la idea de ser diferente, de no seguir lo común y convertir el arte en algo personal. Valoramos el respeto por cada diseño, la dedicación en cada detalle y la conexión que existe detrás de cada tatuaje. Nuestro objetivo es seguir creciendo sin perder aquello que nos representa.</p>
              
              <h3>Misión</h3>
              <p>Buscamos crear más que tatuajes: queremos dejar una marca con significado. Nuestro enfoque está en realizar trabajos de calidad, mantener nuestra esencia artística y ofrecer una experiencia auténtica para cada persona que confía en nosotros. Creemos en la disciplina, la evolución constante y en el arte como una forma de expresión real.</p>
              
              <h3>Visión</h3>
              <p>Ser un estudio reconocido por su autenticidad, creatividad y crecimiento constante, manteniendo siempre nuestra identidad. Queremos inspirar a nuevas personas dentro del mundo del tatuaje, compartir conocimiento y abrir oportunidades para quienes desean aprender este arte con pasión y compromiso.</p>
              
              <h3>Objetivo</h3>
              <p>Construir un espacio donde el arte, la confianza y el crecimiento vayan de la mano, creando tatuajes con identidad y ayudando a formar nuevas generaciones que quieran vivir este camino con compromiso y originalidad.</p>
            </div>
            <div>
              <h3 style={{fontSize: '2rem', marginBottom: '15px', color: 'var(--primary)'}}>Nuestros Valores</h3>
              <ul className={styles.valuesList}>
                <li>Autenticidad</li>
                <li>Disciplina</li>
                <li>Creatividad</li>
                <li>Evolución constante</li>
                <li>Respeto por el arte y las personas</li>
                <li>Pasión por enseñar y aprender</li>
              </ul>
              <div style={{marginTop: '30px'}}>
                <img src="/assets/elegante/ELEGANTE 2.jpeg" alt="Diego Montoya" style={{width: '100%', borderRadius: '8px', filter: 'grayscale(50%)'}} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Elegancia Section */}
      <section className={styles.elegance} id="estilo">
        <div className="container">
          <h2 className={styles.eleganceTitle}>Elegancia y Estilo</h2>
          <div className={styles.eleganceGrid}>
            <img src="/assets/elegante/ELEGANTE 1.jpeg" alt="Estilo Elegante 1" className={styles.eleganceImg} />
            <img src="/assets/elegante/ELEGANTE 2.jpeg" alt="Estilo Elegante 2" className={styles.eleganceImg} />
            <img src="/assets/elegante/ELEGANTE 3.jpeg" alt="Estilo Elegante 3" className={styles.eleganceImg} />
          </div>
        </div>
      </section>

      {/* Portafolio Section */}
      <section className={styles.portfolio} id="trabajo">
        <div className="container">
          <h2 style={{fontSize: '3rem', textAlign: 'center', marginBottom: '20px'}}>Nuestro Trabajo</h2>
          <div className={styles.portfolioGrid}>
            {/* Some videos */}
            {portfolioVideos.map((vid, idx) => (
              <div key={`vid-${idx}`} className={styles.portfolioItem}>
                <video src={`/assets/portfolio/${vid}`} autoPlay loop muted playsInline />
              </div>
            ))}
            {/* Random images */}
            {randomPortfolio.map((img, idx) => (
              <div key={idx} className={styles.portfolioItem}>
                <img src={`/assets/portfolio/${img}`} alt={`Tattoo Trabajo ${idx}`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reconocimientos (Cartagena) Section */}
      <section className={styles.recognition} id="campeones">
        <div className="container">
          <div className={styles.recognitionGrid}>
            <div className={styles.recognitionContent}>
              <h3>Campeones / Reconocimientos</h3>
              <p style={{marginBottom: '20px'}}>Nuestra pasión y disciplina nos ha llevado a ser reconocidos en importantes eventos. Cartagena fue testigo de nuestro compromiso con el arte del tatuaje, donde cada trazo cuenta una historia de evolución y maestría en Blackwork y Whipshading.</p>
              <img src="/assets/cartagena/CARTAGENA.jpeg" alt="Reconocimiento Cartagena" style={{width: '100%', borderRadius: '8px'}} />
              <img src="/assets/cartagena/CARTAGENA 4.jpeg" alt="Trofeo Cartagena" style={{width: '100%', borderRadius: '8px', marginTop: '20px'}} />
            </div>
            <div style={{display: 'flex', flexDirection: 'column', gap: '20px'}}>
               <video src="/assets/cartagena/CARTAGENA 3.mp4" autoPlay loop muted playsInline style={{width: '100%', borderRadius: '8px'}} />
               <video src="/assets/cartagena/CARTAGENA2.mp4" autoPlay loop muted playsInline style={{width: '100%', borderRadius: '8px'}} />
            </div>
          </div>
        </div>
      </section>

      {/* Contacto Section */}
      <section className={styles.contact} id="cotizar">
        <div className={`container ${styles.contactContainer} glass`}>
          <h2>¿Estás Interesado?</h2>
          <p>Déjanos tus datos para agendar o cotizar tu próximo tatuaje con nosotros.</p>
          
          <form onSubmit={handleSubmit} style={{display: 'flex', flexDirection: 'column'}}>
            <input 
              type="text" 
              name="name" 
              placeholder="Tu Nombre" 
              value={formData.name} 
              onChange={handleInputChange} 
              required 
            />
            <input 
              type="tel" 
              name="phone" 
              placeholder="Tu Número de Celular" 
              value={formData.phone} 
              onChange={handleInputChange} 
              required 
            />
            
            <button type="submit" className="btn" disabled={isSubmitting}>
              {isSubmitting ? 'Enviando...' : 'Quiero Cotizar'}
            </button>
            
            {submitMessage && (
              <p style={{marginTop: '15px', color: submitMessage.includes('éxito') ? '#4ade80' : '#f87171'}}>
                {submitMessage}
              </p>
            )}
          </form>
        </div>
      </section>
      
      <footer style={{textAlign: 'center', padding: '20px', backgroundColor: '#000', color: 'var(--secondary)'}}>
        <p>&copy; {new Date().getFullYear()} Grey Sheep Tatts. Todos los derechos reservados.</p>
      </footer>
    </main>
  );
}
