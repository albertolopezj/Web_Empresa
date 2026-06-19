import React, { useState } from 'react';

function App() {
  const [formData, setFormData] = useState({ nombre: '', correo: '', telefono: '', mensaje: '' });
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Se cambió el texto del mensaje para que mencione a WebEmpresa
    const mensajeWhatsApp = `Hola WebEmpresa, mi nombre es ${formData.nombre}. Estoy interesado en un proyecto web. Mi correo es ${formData.correo} y mi teléfono es ${formData.telefono}. Mensaje: ${formData.mensaje}`;
    window.open(`https://wa.me/525611446988?text=${encodeURIComponent(mensajeWhatsApp)}`, '_blank');
    setEnviado(true);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div style={styles.container}>
      
      {/* Estilos CSS Inyectados para Animaciones */}
      <style>{`
        html {
          scroll-behavior: smooth;
        }
        @keyframes floatAnimation {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
          100% { transform: translateY(0px); }
        }
        .animated-robot {
          animation: floatAnimation 3s ease-in-out infinite;
        }
        .footer-link {
          color: #cbd5e1;
          text-decoration: none;
          transition: 0.2s;
          cursor: pointer;
        }
        .footer-link:hover {
          color: #fb923c;
          text-decoration: underline;
        }
        .social-link {
          color: #ffffff;
          text-decoration: none;
          padding: 4px 8px;
          background-color: rgba(255,255,255,0.1);
          border-radius: 4px;
          transition: 0.2s;
        }
        .social-link:hover {
          background-color: rgba(255,255,255,0.2);
          color: #fb923c;
        }
      `}</style>
      
      {/* 1. HEADER / NAVEGACIÓN */}
      <header style={styles.header}>
        <div style={styles.logoContainer}>
          {/* Nombre cambiado a WebEmpresa */}
          <span style={{fontWeight: '800', fontSize: '24px', color: '#1e3a8a'}}>Web<span style={{color: '#ea580c'}}>Empresa</span></span>
        </div>
        <nav style={styles.nav}>
          <a href="#servicios" style={styles.navLink}>Diseño Web</a>
          <a href="#tiendas" style={styles.navLink}>Tiendas en Línea</a>
          <a href="#garantia" style={styles.navLink}>Garantía</a>
          <a href="#contacto" style={styles.navLink}>Contacto</a>
          <a href="https://wa.me/525611446988" target="_blank" rel="noreferrer" style={styles.whatsappBtnNav}>
            <span>💬</span> WhatsApp
          </a>
        </nav>
      </header>

      {/* 2. HERO / SECCIÓN PRINCIPAL */}
      <section id="inicio" style={styles.hero}>
        <div style={styles.heroFlexContainer}>
          <div style={styles.heroTextCol}>
            <h1 style={styles.heroTitle}>Transformamos ideas en negocios digitales que generan ventas reales.</h1>
            <p style={styles.heroSubtitle}>Agencia de diseño web y marketing digital. Sitios web modernos, responsivos y optimizados para conversión.</p>
            <a href="#contacto" style={styles.ctaPrimary}>Cotizar Proyecto</a>
          </div>
          <div style={styles.heroImageCol}>
            {/* Robot SVG Nativo e Animado */}
            <div className="animated-robot" style={styles.robotStyle}>
              <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%' }}>
                {/* Antena */}
                <rect x="48" y="5" width="4" height="12" fill="#ea580c" rx="2" />
                <circle cx="50" cy="5" r="4" fill="#1d4ed8" />
                {/* Orejas */}
                <rect x="15" y="32" width="8" height="16" fill="#1d4ed8" rx="3" />
                <rect x="77" y="32" width="8" height="16" fill="#1d4ed8" rx="3" />
                {/* Cabeza */}
                <rect x="20" y="20" width="60" height="40" fill="#bae6fd" rx="10" stroke="#1e3a8a" strokeWidth="3" />
                {/* Pantalla de Ojos */}
                <rect x="28" y="28" width="44" height="16" fill="#1e3a8a" rx="5" />
                {/* Ojos Brillantes */}
                <circle cx="38" cy="36" r="4" fill="#38bdf8" />
                <circle cx="62" cy="36" r="4" fill="#38bdf8" />
                {/* Boca / Línea de datos */}
                <path d="M 35 50 Q 50 55 65 50" stroke="#ea580c" strokeWidth="3" fill="none" strokeLinecap="round" />
                {/* Cuello */}
                <rect x="42" y="60" width="16" height="8" fill="#94a3b8" stroke="#1e3a8a" strokeWidth="2" />
                {/* Cuerpo */}
                <path d="M 30 68 L 70 68 L 75 95 L 25 95 Z" fill="#1e3a8a" rx="5" />
                {/* Logo en el pecho */}
                <polygon points="45,75 55,75 52,83 48,83" fill="#ea580c" />
                <circle cx="50" cy="88" r="2" fill="#38bdf8" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SECCIÓN SERVICIOS PRINCIPALES */}
      <section id="servicios" style={styles.sectionLight}>
        <div id="tiendas" style={{position: 'relative', top: '-100px'}}></div>
        <div style={styles.gridTresColumnas}>
          
          {/* Tarjeta 1 */}
          <div style={styles.serviceCard}>
            <div style={{...styles.iconCircle, backgroundColor: '#1d4ed8'}}>💻</div>
            <h3 style={styles.cardMainTitle}>Diseño de Páginas Web</h3>
            <p style={styles.cardMainText}>Páginas web profesionales que **SÍ venden**. Diseños modernos, responsivos y optimizados para conversión.</p>
            <div style={styles.badgeContainer}>
              <span style={styles.badge}>SEO Optimizado</span>
              <span style={styles.badge}>Mobile First</span>
            </div>
            <a href="#contacto" style={styles.cardLinkBtn}>Ver Más Detalles →</a>
            <div style={styles.orangeAlertTag}>¡Diseños que convierten visitantes en clientes!</div>
          </div>

          {/* Tarjeta 2 */}
          <div style={styles.serviceCard}>
            <div style={{...styles.iconCircle, backgroundColor: '#ea580c'}}>🛒</div>
            <h3 style={styles.cardMainTitle}>Tienda Virtual que Vende</h3>
            <p style={styles.cardMainText}>Tiendas virtuales con sistema completo de pagos: tarjeta, PayPal, OXXO. Vende 24/7 automáticamente.</p>
            <div style={styles.badgeContainer}>
              <span style={{...styles.badge, backgroundColor: '#ffedd5', color: '#ea580c'}}>Pagos México</span>
              <span style={{...styles.badge, backgroundColor: '#ffedd5', color: '#ea580c'}}>Envíos</span>
            </div>
            <a href="#contacto" style={styles.cardLinkBtnOrange}>🔒 Crear Mi Tienda</a>
            <div style={{...styles.orangeAlertTag, backgroundColor: '#1e3a8a'}}>¡Tu tienda virtual que nunca cierra!</div>
          </div>

          {/* Tarjeta 3 */}
          <div style={styles.serviceCard}>
            <div style={{...styles.iconCircle, backgroundColor: '#10b981'}}>🤖</div>
            <h3 style={styles.cardMainTitle}>Chatbot WhatsApp Inteligente</h3>
            <p style={styles.cardMainText}>Chatbot WhatsApp API + OpenAI que atiende clientes 24/7 como humano. Convierte de inmediato.</p>
            <div style={styles.badgeContainer}>
              <span style={{...styles.badge, backgroundColor: '#d1fae5', color: '#065f46'}}>Meta API</span>
              <span style={{...styles.badge, backgroundColor: '#d1fae5', color: '#065f46'}}>24/7</span>
            </div>
            <a href="#contacto" style={styles.cardLinkBtnGreen}>💬 Ver Chatbot</a>
            <div style={{...styles.orangeAlertTag, backgroundColor: '#047857'}}>¡Atención automatizada que Sí vende!</div>
          </div>

        </div>
      </section>

      {/* 4. SECCIÓN VENTAJAS / PORTAFOLIO */}
      <section id="ventajas" style={styles.sectionWhite}>
        <div id="blog" style={{position: 'relative', top: '-100px'}}></div>
        <h2 style={styles.sectionTitle}>¿Por Qué Elegir Nuestro Diseño Web Profesional?</h2>
        <p style={styles.sectionSubtitle}>Las ventajas que marcan la diferencia entre el éxito y el fracaso online</p>
        
        <div style={styles.gridCuatroColumnas}>
          <div style={styles.ventajaCard}>
            <div style={styles.ventajaIcon}>🔍</div>
            <h4 style={styles.ventajaTitle}>SEO Optimizado</h4>
            <p style={styles.ventajaText}>Posicionamiento garantizado en Google para aumentar tu visibilidad orgánica.</p>
          </div>
          <div style={styles.ventajaCard}>
            <div style={styles.ventajaIcon}>📈</div>
            <h4 style={styles.ventajaTitle}>Conversión Alta</h4>
            <p style={styles.ventajaText}>Diseño psicológico enfocado en convertir visitantes en clientes reales.</p>
          </div>
          <div style={styles.ventajaCard}>
            <div style={styles.ventajaIcon}>📱</div>
            <h4 style={styles.ventajaTitle}>100% Responsivo</h4>
            <p style={styles.ventajaText}>Perfecto en móviles, tablets y computadoras con experiencia premium.</p>
          </div>
          <div style={styles.ventajaCard}>
            <div style={styles.ventajaIcon}>⚠️</div>
            <h4 style={{...styles.ventajaTitle, color: '#dc2626'}}>¿Plantillas Genéricas?</h4>
            <p style={styles.ventajaText}>Descubre por qué fallan y pierdes clientes usando páginas prediseñadas.</p>
            <a href="#contacto" style={styles.ventajaBtnAlert}>→ Leer Más</a>
          </div>
        </div>
      </section>

      {/* 5. SECCIÓN GARANTÍA DE SATISFACCIÓN */}
      <section id="garantia" style={styles.sectionLightBg}>
        <h2 style={styles.sectionTitle}>Nuestra Garantía de Satisfacción</h2>
        <p style={styles.sectionSubtitle}>Trabajamos hasta que estés 100% satisfecho con tu proyecto</p>

        <div style={styles.gridGarantia}>
          <div style={styles.garantiaCard}>
            <div style={{...styles.garantiaIconCircle, color: '#1e3a8a', borderColor: '#1e3a8a'}}>🛡️</div>
            <h4 style={styles.garantiaTitle}>Garantía de Calidad</h4>
            <p style={styles.garantiaText}>30 días de ajustes gratuitos después de la entrega completa del proyecto.</p>
          </div>
          <div style={styles.garantiaCard}>
            <div style={{...styles.garantiaIconCircle, color: '#ea580c', borderColor: '#ea580c'}}>⏱️</div>
            <h4 style={styles.garantiaTitle}>Entrega Puntual</h4>
            <p style={styles.garantiaText}>Cumplimos con los tiempos acordados o te devolvemos tu dinero.</p>
          </div>
          <div style={styles.garantiaCard}>
            <div style={{...styles.garantiaIconCircle, color: '#10b981', borderColor: '#10b981'}}>🎧</div>
            <h4 style={styles.garantiaTitle}>Soporte Técnico</h4>
            <p style={styles.garantiaText}>Soporte técnico gratuito por 1 año completo en todos nuestros proyectos.</p>
          </div>
          <div style={styles.garantiaCard}>
            <div style={{...styles.garantiaIconCircle, color: '#2563eb', borderColor: '#2563eb'}}>📱</div>
            <h4 style={styles.garantiaTitle}>100% Responsivo</h4>
            <p style={styles.garantiaText}>Tu sitio se verá perfecto en pantallas de móviles, tablets y de escritorio.</p>
          </div>
        </div>

        <div style={styles.blueDudasBar}>
          <p style={{margin: '0 0 15px 0', fontSize: '16px'}}>Contáctanos y resolveremos todas tus preguntas sin compromiso</p>
          <a href="#contacto" style={styles.blueDudasBtn}>💬 Resolver Mis Dudas</a>
        </div>
      </section>

      {/* 6. FOOTER CORPORATIVO */}
      <footer id="contacto" style={styles.footerContainer}>
        <div style={styles.footerTopGrid}>
          
          {/* Columna Marca */}
          <div style={styles.footerCol}>
            {/* Nombre cambiado a WebEmpresa aquí también */}
            <span style={{fontWeight: '800', fontSize: '26px', color: '#ffffff', marginBottom: '15px'}}>Web<span style={{color: '#fb923c'}}>Empresa</span></span>
            <p style={styles.footerText}>Agencia de diseño web y marketing digital en México. Transformamos ideas en negocios digitales que generan ventas reales.</p>
            <div style={styles.socialIcons}>
              <a href="#contacto" className="social-link">🔵 Facebook</a>
              <a href="https://www.instagram.com/empresa.administrac/" target="_blank" rel="noreferrer" className="social-link">📸 Instagram</a>
            </div>
          </div>

          {/* Columna Servicios */}
          <div style={styles.footerCol}>
            <h4 style={styles.footerColTitle}>Servicios</h4>
            <ul style={styles.footerList}>
              <li><a href="#servicios" className="footer-link">Diseño Web</a></li>
              <li><a href="#servicios" className="footer-link">Diseño Web México</a></li>
              <li><a href="#tiendas" className="footer-link">Tienda Virtual</a></li>
              <li><a href="#servicios" className="footer-link">SEO Marketing</a></li>
              <li><a href="#servicios" className="footer-link">Chatbot WhatsApp</a></li>
              <li><a href="#garantia" className="footer-link">Garantía</a></li>
            </ul>
          </div>

          {/* Columna Empresa */}
          <div style={styles.footerCol}>
            <h4 style={styles.footerColTitle}>Empresa</h4>
            <ul style={styles.footerList}>
              <li><a href="#ventajas" className="footer-link">Portafolio</a></li>
              <li><a href="#blog" className="footer-link">Blog</a></li>
              <li><a href="#contacto" className="footer-link">Contacto</a></li>
              <li><a href="#servicios" className="footer-link">Diseño en México</a></li>
            </ul>
          </div>

          {/* Columna Contacto */}
          <div style={styles.footerCol}>
            <h4 style={styles.footerColTitle}>Contacto</h4>
            <p style={styles.footerContactInfo}>📞 +52 56 1144 6988</p>
            <p style={styles.footerContactInfo}>✉️ ventas@mexico-paginasweb.com</p>
            <p style={styles.footerContactInfo}>📍 WhatsApp directo</p>
            
            <div style={styles.cotizacionBox}>
              <h5 style={{margin: '0 0 10px 0', color: '#fb923c', fontSize: '15px'}}>Cotización gratis</h5>
              
              <form onSubmit={handleSubmit} style={{display: 'flex', flexDirection: 'column', gap: '8px'}}>
                <input type="text" name="nombre" placeholder="Nombre" required onChange={handleChange} value={formData.nombre} style={styles.footerInput} />
                <input type="email" name="correo" placeholder="Correo" required onChange={handleChange} value={formData.correo} style={styles.footerInput} />
                <input type="tel" name="telefono" placeholder="WhatsApp" required onChange={handleChange} value={formData.telefono} style={styles.footerInput} />
                <textarea name="mensaje" placeholder="¿Qué tipo de página necesitas?" rows="2" required onChange={handleChange} value={formData.mensaje} style={styles.footerTextarea}></textarea>
                <button type="submit" style={styles.footerSubmitBtn}>Cotizar proyecto</button>
              </form>
              {enviado && <p style={{color: '#10b981', fontSize: '12px', marginTop: '5px', textAlign: 'center'}}>¡Redirigiendo a WhatsApp!</p>}
            </div>
          </div>

        </div>

        <div style={styles.footerBottom}>
          <p style={{margin: 0}}>&copy; 2026 México Páginas Web. Todos los derechos reservados.</p>
          <div style={styles.footerBottomLinks}>
            <span style={{cursor: 'pointer'}}>Política de Privacidad</span> | <span style={{cursor: 'pointer'}}>Términos y Condiciones</span>
          </div>
        </div>
      </footer>

      {/* Botón Flotante de WhatsApp */}
      <a href="https://wa.me/525611446988" target="_blank" rel="noreferrer" style={styles.whatsappFloat}>
        💬
      </a>

    </div>
  );
}

const styles = {
  container: { fontFamily: "'Segoe UI', Roboto, sans-serif", backgroundColor: '#ffffff', color: '#1e3a8a' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 40px', backgroundColor: '#ffffff', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', position: 'sticky', top: 0, zIndex: 100 },
  logoContainer: { display: 'flex', alignItems: 'center' },
  nav: { display: 'flex', alignItems: 'center', gap: '20px' },
  navLink: { textDecoration: 'none', color: '#1e3a8a', fontWeight: '500', fontSize: '14px', padding: '8px 12px', borderRadius: '20px', backgroundColor: '#f1f5f9' },
  whatsappBtnNav: { textDecoration: 'none', backgroundColor: '#0f766e', color: '#ffffff', padding: '10px 20px', borderRadius: '20px', fontWeight: '600', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '6px' },

  hero: { padding: '80px 40px', backgroundColor: '#e0f2fe', borderBottom: '1px solid #bae6fd' },
  heroFlexContainer: { display: 'flex', maxWidth: '1100px', margin: '0 auto', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '40px' },
  heroTextCol: { flex: '1 1 500px', textAlign: 'left' },
  heroTitle: { fontSize: '40px', fontWeight: '800', color: '#1e3a8a', marginBottom: '20px', lineHeight: '1.25' },
  heroSubtitle: { fontSize: '18px', color: '#334155', marginBottom: '30px', lineHeight: '1.6' },
  ctaPrimary: { display: 'inline-block', textDecoration: 'none', backgroundColor: '#ea580c', color: '#ffffff', padding: '14px 32px', borderRadius: '25px', fontWeight: '600', fontSize: '16px', boxShadow: '0 4px 14px rgba(234, 88, 12, 0.4)' },
  heroImageCol: { flex: '1 1 300px', display: 'flex', justifyContent: 'center', alignItems: 'center' },
  robotStyle: { width: '100%', maxWidth: '260px', height: 'auto' },

  sectionLight: { padding: '80px 40px', backgroundColor: '#f8fafc' },
  sectionWhite: { padding: '80px 40px', backgroundColor: '#ffffff' },
  sectionLightBg: { padding: '80px 40px', backgroundColor: '#f1f5f9' },
  sectionTitle: { fontSize: '30px', fontWeight: '700', textAlign: 'center', color: '#1e3a8a', marginBottom: '10px' },
  sectionSubtitle: { fontSize: '16px', textAlign: 'center', color: '#475569', marginBottom: '50px' },

  gridTresColumnas: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' },
  serviceCard: { backgroundColor: '#ffffff', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', position: 'relative' },
  iconCircle: { width: '60px', height: '60px', borderRadius: '50%', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', marginBottom: '20px' },
  cardMainTitle: { fontSize: '20px', fontWeight: '700', color: '#1e3a8a', marginBottom: '15px' },
  cardMainText: { fontSize: '14px', color: '#475569', lineHeight: '1.6', marginBottom: '20px' },
  badgeContainer: { display: 'flex', gap: '6px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '20px' },
  badge: { backgroundColor: '#dbeafe', color: '#1e4ed8', padding: '4px 10px', borderRadius: '4px', fontSize: '11px', fontWeight: '600' },
  cardLinkBtn: { display: 'inline-block', textDecoration: 'none', color: '#1e3a8a', border: '1px solid #cbd5e1', padding: '8px 20px', borderRadius: '20px', fontSize: '14px', fontWeight: '500', marginBottom: '15px' },
  cardLinkBtnOrange: { display: 'inline-block', textDecoration: 'none', backgroundColor: '#fff7ed', color: '#ea580c', border: '1px solid #fed7aa', padding: '8px 20px', borderRadius: '20px', fontSize: '14px', fontWeight: '600', marginBottom: '15px' },
  cardLinkBtnGreen: { display: 'inline-block', textDecoration: 'none', backgroundColor: '#e8f5e9', color: '#047857', border: '1px solid #c8e6c9', padding: '8px 20px', borderRadius: '20px', fontSize: '14px', fontWeight: '600', marginBottom: '15px' },
  orangeAlertTag: { backgroundColor: '#ea580c', color: '#ffffff', width: '100%', padding: '8px 0', fontSize: '12px', fontWeight: '600', borderRadius: '6px', marginTop: 'auto' },

  gridCuatroColumnas: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' },
  ventajaCard: { backgroundColor: '#ffffff', padding: '25px', borderRadius: '8px', boxShadow: '0 4px 10px rgba(0,0,0,0.02)', border: '1px solid #f1f5f9', textAlign: 'center' },
  ventajaIcon: { fontSize: '32px', marginBottom: '15px' },
  ventajaTitle: { fontSize: '18px', fontWeight: '700', color: '#1e3a8a', marginBottom: '10px' },
  ventajaText: { fontSize: '13px', color: '#64748b', lineHeight: '1.5' },
  ventajaBtnAlert: { display: 'inline-block', marginTop: '10px', color: '#dc2626', textDecoration: 'none', fontSize: '13px', fontWeight: '600', border: '1px solid #fca5a5', padding: '4px 12px', borderRadius: '15px', backgroundColor: '#fef2f2' },

  gridGarantia: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '25px', marginBottom: '40px' },
  garantiaCard: { backgroundColor: '#ffffff', padding: '30px 20px', borderRadius: '8px', border: '1px solid #cbd5e1', textAlign: 'center' },
  garantiaIconCircle: { width: '50px', height: '50px', borderRadius: '50%', border: '2px solid', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 15px auto', fontSize: '22px' },
  garantiaTitle: { fontSize: '16px', fontWeight: '700', color: '#1e3a8a', marginBottom: '10px' },
  garantiaText: { fontSize: '13px', color: '#475569', lineHeight: '1.5' },

  blueDudasBar: { backgroundColor: '#1e3a8a', color: '#ffffff', padding: '30px', borderRadius: '8px', textAlign: 'center', maxWidth: '700px', margin: '40px auto 0 auto' },
  blueDudasBtn: { display: 'inline-block', textDecoration: 'none', backgroundColor: '#ffffff', color: '#1e3a8a', padding: '10px 24px', borderRadius: '4px', fontWeight: '600', fontSize: '15px' },

  footerContainer: { backgroundColor: '#1e3a8a', color: '#ffffff', padding: '60px 40px 20px 40px', marginTop: '60px' },
  footerTopGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '40px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '40px' },
  footerCol: { display: 'flex', flexDirection: 'column' },
  footerColTitle: { fontSize: '18px', fontWeight: '600', color: '#fb923c', marginBottom: '20px' },
  footerText: { fontSize: '13px', color: '#cbd5e1', lineHeight: '1.6' },
  socialIcons: { display: 'flex', gap: '10px', marginTop: '15px', fontSize: '12px' },

  footerList: { listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' },
  footerContactInfo: { fontSize: '14px', color: '#cbd5e1', margin: '0 0 10px 0' },

  cotizacionBox: { backgroundColor: '#334155', padding: '20px', borderRadius: '8px', marginTop: '15px', border: '1px solid #475569' },
  footerInput: { width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #475569', backgroundColor: '#1e293b', color: '#ffffff', fontSize: '13px', boxSizing: 'border-box' },
  footerTextarea: { width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #475569', backgroundColor: '#1e293b', color: '#ffffff', fontSize: '13px', boxSizing: 'border-box', fontFamily: 'inherit' },
  footerSubmitBtn: { backgroundColor: '#ea580c', color: '#ffffff', border: 'none', padding: '10px', borderRadius: '4px', fontWeight: '600', fontSize: '13px', cursor: 'pointer', marginTop: '5px' },

  footerBottom: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '20px', fontSize: '12px', color: '#94a3b8', flexWrap: 'wrap', gap: '10px' },
  footerBottomLinks: { display: 'flex', gap: '10px' },

  whatsappFloat: { position: 'fixed', bottom: '25px', right: '25px', backgroundColor: '#0f766e', color: '#ffffff', width: '55px', height: '55px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '26px', boxShadow: '0 4px 10px rgba(0,0,0,0.3)', textDecoration: 'none', zIndex: 1000 }
};

export default App;