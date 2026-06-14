import { useState, useEffect, useRef } from 'react'

const SHOWCASE_ITEMS = [
  {
    id: 'showreel',
    title: 'Cinematic Editing Showreel',
    client: 'Sreelal Sreenivasan // 2026',
    thumbnail: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&auto=format&fit=crop&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-abstract-laser-lights-background-32115-large.mp4',
    tags: ['Showreel', 'Cinematic', 'Pacing'],
    glowColor: 'cyan'
  },
  {
    id: 'commercial',
    title: 'Veloce Sportswear Promo',
    client: 'Veloce Athletics',
    thumbnail: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&auto=format&fit=crop&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-man-holding-a-professional-video-camera-40289-large.mp4',
    tags: ['Commercial', 'Dynamic Pacing'],
    glowColor: 'purple'
  },
  {
    id: 'travel',
    title: 'Islands from Above',
    client: 'Wanderlust Media',
    thumbnail: 'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?w=800&auto=format&fit=crop&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-waves-crashing-against-rocks-from-above-4670-large.mp4',
    tags: ['Cinematic', 'Color Graded'],
    glowColor: 'cyan'
  },
  {
    id: 'music-video',
    title: 'Neon Pulse Synthwave Clip',
    client: 'Vaporwave Records',
    thumbnail: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&auto=format&fit=crop&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-neon-light-from-a-street-sign-at-night-42289-large.mp4',
    tags: ['Short Form', 'Sound Design'],
    glowColor: 'purple'
  },
  {
    id: 'documentary',
    title: 'The Silent Corridor',
    client: 'Indie Film Lab',
    thumbnail: 'https://images.unsplash.com/photo-1542204172-e7052809a850?w=800&auto=format&fit=crop&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-shadow-of-a-man-walking-in-a-dark-tunnel-4424-large.mp4',
    tags: ['Narrative', 'Pacing'],
    glowColor: 'cyan'
  },
  {
    id: 'grading',
    title: 'Mist & Sunset Grade Study',
    client: 'Vanguard Studios',
    thumbnail: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=800&auto=format&fit=crop&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-mysterious-mountain-fog-at-sunset-40250-large.mp4',
    tags: ['Color Graded', 'Cinematic'],
    glowColor: 'purple'
  }
];

function App() {
  const canvasRef = useRef(null);
  
  // Video Modal State
  const [modalActive, setModalActive] = useState(false);
  const [modalVideo, setModalVideo] = useState(SHOWCASE_ITEMS[0]);
  
  // Contact Form State
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Background Motion Graphic Canvas Animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Particle Class
    class DigitalParticle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = Math.random() * 1.5 + 0.5; // Flow horizontally to simulate pacing/timeline
        this.color = Math.random() > 0.5 ? '#00f2fe' : '#7000ff';
        this.opacity = Math.random() * 0.4 + 0.1;
      }
      
      update() {
        this.x += this.speedX;
        if (this.x > canvas.width) {
          this.x = 0;
          this.y = Math.random() * canvas.height;
        }
      }
      
      draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
    
    const particleCount = Math.min(Math.floor(window.innerWidth / 15), 100);
    const particles = Array.from({ length: particleCount }, () => new DigitalParticle());
    
    // Draw grid lines in canvas background
    const drawMatrixGrid = () => {
      ctx.strokeStyle = 'rgba(25, 25, 35, 0.2)';
      ctx.lineWidth = 1;
      const gridSize = 80;
      
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawMatrixGrid();
      
      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });
      
      animationFrameId = requestAnimationFrame(animate);
    };
    
    animate();
    
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Show Preloader fadeout
  useEffect(() => {
    const preloader = document.querySelector('.preloader');
    if (preloader) {
      const timer = setTimeout(() => {
        preloader.classList.add('fade-out');
        setTimeout(() => {
          preloader.style.display = 'none';
        }, 600);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const openVideoModal = (videoItem) => {
    setModalVideo(videoItem);
    setModalActive(true);
  };

  const closeVideoModal = () => {
    setModalActive(false);
  };

  const handleScrollToContact = (e) => {
    e.preventDefault();
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      const headerHeight = document.querySelector('.header-fixed')?.offsetHeight || 0;
      const offsetTop = contactSection.offsetTop - headerHeight;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setFormSubmitted(true);
      setTimeout(() => {
        setFormData({ name: '', email: '', message: '' });
      }, 1000);
    }
  };

  return (
    <>
      {/* Custom Preloader */}
      <div className="preloader overflow-hidden" style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100vh',
        backgroundColor: '#0a0a0c',
        zIndex: 100000,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'opacity 0.6s ease, visibility 0.6s ease'
      }}>
        <div className="site-name" style={{
          fontFamily: 'var(--font-display)',
          fontSize: '2rem',
          fontWeight: 900,
          color: '#fff',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          marginBottom: '20px'
        }}>
          SREELAL SREENIVASAN
        </div>
        <div style={{
          width: '150px',
          height: '2px',
          backgroundColor: '#1a1a24',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            height: '100%',
            width: '50px',
            backgroundColor: '#00f2fe',
            animation: 'preloaderScan 1.5s infinite linear',
            boxShadow: '0 0 10px #00f2fe'
          }} />
        </div>
        <div style={{
          color: '#8e8e9c',
          fontFamily: 'var(--font-body)',
          fontSize: '0.75rem',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          marginTop: '15px'
        }}>
          INITIALIZING NLE WORKSPACE
        </div>
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes preloaderScan {
            0% { left: -50px; }
            100% { left: 150px; }
          }
          .preloader.fade-out {
            opacity: 0;
            visibility: hidden;
          }
        `}} />
      </div>

      <div id="wrapper" className="bg-color-secondary counter-scroll">
        {/* Sleek Cinematic Header */}
        <header className="header header-fixed">
          <div className="container d-flex align-items-center justify-content-between">
            <a href="/" className="brand-logo">
              SREELAL SREENIVASAN<span> // MOTION</span>
            </a>
            
            <div className="header-right">
              <button onClick={handleScrollToContact} className="btn-cyber">
                Let's Cut
              </button>
            </div>
          </div>
        </header>

        <div className="main-content">
          {/* 1. HERO SECTION */}
          <section className="hero-wrapper">
            <canvas ref={canvasRef} className="hero-canvas" />
            <div className="hero-grid" />
            <div className="hero-radial-glow" />
            
            <div className="container">
              <div className="row justify-content-center">
                <div className="col-12 hero-content">
                  <div className="section-label">Showreel // 2026</div>
                  <h1 className="hero-title">
                    Sreelal Sreenivasan // Shaping Stories Through Motion
                  </h1>
                  <p className="hero-subtitle">
                    Professional Video Editor specializing in high-retention content, cinematic storytelling, and dynamic pacing.
                  </p>
                  <div className="d-flex justify-content-center gap-3 flex-wrap">
                    <button 
                      onClick={() => openVideoModal(SHOWCASE_ITEMS[0])} 
                      className="btn-cyber btn-cyber-purple btn-lg"
                      style={{ padding: '16px 36px', fontSize: '0.95rem' }}
                    >
                      Watch Showreel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 2. SHOWCASE GRID */}
          <section id="showcase" className="showcase-section py-5">
            <div className="container py-5">
              <div className="text-center mb-5">
                <div className="section-label">Portfolio Showcase</div>
                <h2 className="section-title">Selected Works</h2>
              </div>
              
              <div className="portfolio-grid">
                {SHOWCASE_ITEMS.map((item) => (
                  <div 
                    key={item.id} 
                    className={`video-card ${item.glowColor === 'purple' ? 'glow-purple' : ''}`}
                    onClick={() => openVideoModal(item)}
                  >
                    <div className="video-card-inner">
                      <img 
                        src={item.thumbnail} 
                        alt={item.title} 
                        className="video-card-thumbnail"
                        loading="lazy"
                      />
                      <div className="video-card-overlay">
                        <div className="video-card-meta">
                          {item.tags.map((tag, idx) => (
                            <span key={idx} className="tag-capsule">{tag}</span>
                          ))}
                        </div>
                        <h4 className="video-card-title">{item.title}</h4>
                        <span className="video-card-client">{item.client}</span>
                      </div>
                      
                      <div className="play-icon-wrapper">
                        <i className="icon-ArrowRight" style={{ display: 'inline-block', transform: 'rotate(0deg)' }}></i>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 3. SERVICES TRACK (NLE Editing Timeline Showcase) */}
          <section id="services" className="timeline-section py-5 border-top border-secondary">
            <div className="container py-5">
              <div className="row align-items-end mb-4">
                <div className="col-lg-8">
                  <div className="section-label">Workflow Pillars</div>
                  <h2 className="section-title mb-0">Services Track</h2>
                </div>
                <div className="col-lg-4 text-lg-end mt-3 mt-lg-0">
                  <p className="text-muted font2 mb-0" style={{ fontSize: '0.9rem' }}>
                    Visual breakdown styled like professional editing software. Hover over clips to inspect details.
                  </p>
                </div>
              </div>

              {/* Timeline Workspace */}
              <div className="timeline-workspace">
                <div className="timeline-toolbar">
                  <div className="timeline-tabs">
                    <div className="timeline-tab-item">
                      <i className="icon-Quote" style={{ fontSize: '0.8rem', transform: 'rotate(180deg)', display: 'inline-block' }}></i>
                      Main_Sequence.prproj
                    </div>
                  </div>
                  <div className="timeline-indicator">
                    <span />
                    LIVE SCRUBBING
                  </div>
                </div>

                {/* Time Ruler */}
                <div className="timeline-ruler">
                  <div className="ruler-mark" style={{ left: 'calc(200px + 5%)' }}>00:00:00:00</div>
                  <div className="ruler-mark" style={{ left: 'calc(200px + 28%)' }}>00:00:10:00</div>
                  <div className="ruler-mark" style={{ left: 'calc(200px + 52%)' }}>00:00:20:00</div>
                  <div className="ruler-mark" style={{ left: 'calc(200px + 76%)' }}>00:00:30:00</div>
                </div>

                {/* Timeline Tracks */}
                <div className="timeline-tracks">
                  {/* Playhead sweeps across */}
                  <div className="timeline-playhead-line" />

                  {/* Track 1: Narrative & Pacing (Video Track 1) */}
                  <div className="timeline-track-row">
                    <div className="track-header">
                      <span className="track-name video">
                        <i className="icon-ArrowRight" style={{ fontSize: '0.7rem' }}></i>
                        V1 // PACING
                      </span>
                      <div className="track-controls">
                        <button className="track-btn active">V</button>
                        <button className="track-btn">L</button>
                      </div>
                    </div>
                    <div className="track-content">
                      <div 
                        className="timeline-clip video-clip-cyan w-100" 
                        style={{ marginLeft: '4%' }}
                      >
                        <div className="clip-timecode">00:00:02:12</div>
                        <h5 className="clip-title">Narrative & Pacing</h5>
                        <p className="clip-desc mb-0">Expertly managing continuity, dialogue flow, and storytelling pacing to maximize retention.</p>
                      </div>
                    </div>
                  </div>

                  {/* Track 2: Color Grading (Video Track 2) */}
                  <div className="timeline-track-row">
                    <div className="track-header">
                      <span className="track-name video">
                        <i className="icon-ArrowRight" style={{ fontSize: '0.7rem' }}></i>
                        V2 // COLOR
                      </span>
                      <div className="track-controls">
                        <button className="track-btn active">V</button>
                        <button className="track-btn">L</button>
                      </div>
                    </div>
                    <div className="track-content">
                      <div 
                        className="timeline-clip video-clip-cyan w-100"
                        style={{ marginLeft: '12%', maxWidth: '84%' }}
                      >
                        <div className="clip-timecode">00:00:05:00</div>
                        <h5 className="clip-title">Color Grading & Visual Polish</h5>
                        <p className="clip-desc mb-0">Establishing mood, balancing correction, and executing stylized cinematic color looks.</p>
                      </div>
                    </div>
                  </div>

                  {/* Track 3: Sound Design (Audio Track 1) */}
                  <div className="timeline-track-row">
                    <div className="track-header">
                      <span className="track-name audio">
                        <i className="icon-PhoneCall" style={{ fontSize: '0.7rem' }}></i>
                        A1 // AUDIO
                      </span>
                      <div className="track-controls">
                        <button className="track-btn active">M</button>
                        <button className="track-btn">S</button>
                      </div>
                    </div>
                    <div className="track-content">
                      <div 
                        className="timeline-clip audio-clip-purple w-100"
                        style={{ marginLeft: '2%', maxWidth: '96%' }}
                      >
                        <div className="clip-timecode">00:00:00:15</div>
                        <h5 className="clip-title">Sound Design & Audio Mixing</h5>
                        <p className="clip-desc mb-0">Crafting immersive SFX landscapes, leveling audio, and executing rhythmic track cutting.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 4. CONTACT & FOOTER */}
          <section id="contact" className="contact-section py-5">
            <div className="container py-5">
              <div className="contact-layout">
                {/* Contact Intro */}
                <div>
                  <div className="section-label">Start a Project</div>
                  <h2 className="contact-info-title">
                    Let's Cut Your <span>Next Project.</span>
                  </h2>
                  <p className="contact-info-desc">
                    Ready to transform your footage into a compelling cinematic experience? Get in touch and let's structure the pacing, style, and tone for your target audience.
                  </p>
                  
                  <div className="contact-channels mt-4">
                    <div className="contact-channel">
                      <div className="contact-channel-icon">
                        <i className="icon-PhoneCall" />
                      </div>
                      <div className="contact-channel-details">
                        <p className="label">Mail Direct</p>
                        <p className="value">sreelalsreenivasan.editor@gmail.com</p>
                      </div>
                    </div>
                    
                    <div className="contact-channel">
                      <div className="contact-channel-icon">
                        <i className="icon-Star" />
                      </div>
                      <div className="contact-channel-details">
                        <p className="label">Availability</p>
                        <p className="value">Open for Freelance & Contract Productions</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contact Form Block */}
                <div>
                  <form onSubmit={handleFormSubmit} className="contact-form">
                    {formSubmitted ? (
                      <div className="alert-cyber" role="alert">
                        <strong>TRANSMISSION RECEIVED //</strong> Project briefing logged successfully. Sreelal will follow up within 24 hours.
                      </div>
                    ) : null}

                    <div className="form-group-cyber">
                      <label htmlFor="form-name">Your Name *</label>
                      <input 
                        type="text" 
                        id="form-name" 
                        placeholder="Enter your name" 
                        required 
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="form-input-cyber"
                      />
                    </div>
                    
                    <div className="form-group-cyber">
                      <label htmlFor="form-email">Your Email *</label>
                      <input 
                        type="email" 
                        id="form-email" 
                        placeholder="Enter your email" 
                        required 
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="form-input-cyber"
                      />
                    </div>
                    
                    <div className="form-group-cyber">
                      <label htmlFor="form-message">Brief Project Description *</label>
                      <textarea 
                        id="form-message" 
                        placeholder="What are we cutting? Tell me about the footage length, pacing style, and references..." 
                        required 
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="form-input-cyber"
                      />
                    </div>

                    <button type="submit" className="btn-cyber w-100 py-3">
                      Initialize Project Briefing
                    </button>
                  </form>
                </div>
              </div>

              {/* Footer Bottom */}
              <div className="footer-bot">
                <div>
                  <p className="mb-0">© 2026 Sreelal Sreenivasan. All rights reserved.</p>
                </div>
                <div className="footer-social-icons">
                  <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" title="YouTube">
                    <i className="icon-ArrowRight" style={{ transform: 'rotate(-45deg)', display: 'inline-block' }}></i>
                  </a>
                  <a href="https://vimeo.com" target="_blank" rel="noopener noreferrer" title="Vimeo">
                    <i className="icon-Star"></i>
                  </a>
                  <a href="https://behance.net" target="_blank" rel="noopener noreferrer" title="Behance">
                    <i className="icon-Quote"></i>
                  </a>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" title="LinkedIn">
                    <i className="icon-PhoneCall"></i>
                  </a>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* 5. DYNAMIC VIDEO MODAL PLAYER */}
      <div className={`video-modal-overlay ${modalActive ? 'active' : ''}`} onClick={closeVideoModal}>
        <div className="video-modal-container" onClick={(e) => e.stopPropagation()}>
          <button className="video-modal-close" onClick={closeVideoModal}>✕</button>
          
          {modalActive ? (
            <video 
              className="video-modal-player" 
              controls 
              autoPlay 
              src={modalVideo.videoUrl}
            />
          ) : null}
          
          <div className="video-modal-metadata">
            <h3 className="video-modal-title">{modalVideo.title}</h3>
            <div className="video-modal-tags">
              {modalVideo.tags.map((tag, idx) => (
                <span key={idx} className="tag-capsule">{tag}</span>
              ))}
              <span className="tag-capsule" style={{ borderColor: 'rgba(255,255,255,0.2)', color: '#fff', background: 'transparent' }}>
                {modalVideo.client}
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
