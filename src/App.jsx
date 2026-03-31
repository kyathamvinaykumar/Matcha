import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLayoutEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// Clean Animated Section
const AnimatedSection = ({ children, align = "center" }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 90%", "end 10%"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [20, 0, 0, -20]);

  return (
    <motion.div ref={ref} className={`scroll-section align-${align}`} style={{ opacity, y }}>
      <div className="content-wrapper">
        {children}
      </div>
    </motion.div>
  );
};

const App = () => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isOrderComplete, setIsOrderComplete] = useState(false);
  const frameCount = 164;
  
  const currentFrame = (index) => 
    `/sequence/ezgif-frame-${index.toString().padStart(3, '0')}.jpg`;

  // UNCHANGED CORE ANIMATION LOGIC
  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const context = canvas.getContext('2d');
    
    const resizeCanvas = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const images = [];
    const airpods = { frame: 1 };

    const imgFirst = new Image();
    imgFirst.src = currentFrame(1);
    
    imgFirst.onload = () => {
        context.clearRect(0, 0, canvas.width, canvas.height);
        const ratio = Math.max(canvas.width / imgFirst.width, canvas.height / imgFirst.height);
        const centerShift_x = (canvas.width - imgFirst.width * ratio) / 2;
        const centerShift_y = (canvas.height - imgFirst.height * ratio) / 2;  
        context.drawImage(imgFirst, 0, 0, imgFirst.width, imgFirst.height,
                            centerShift_x, centerShift_y, imgFirst.width * ratio, imgFirst.height * ratio); 
    };

    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      img.src = currentFrame(i);
      images.push(img);
    }
    
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: containerRef.current,
            start: "top top", 
            end: "bottom bottom",
            scrub: 0.5,
        }
    });

    tl.to(airpods, {
      frame: 40,
      snap: "frame",
      duration: 0.4,
      ease: "power1.inOut",
      onUpdate: () => render(airpods.frame)
    })
    .to(airpods, {
      frame: frameCount - 1,
      snap: "frame",
      duration: 0.6,
      ease: "power2.inOut",
      onUpdate: () => render(airpods.frame)
    });

    const render = (index) => {
      const frameIdx = Math.floor(index);
      if(images[frameIdx] && images[frameIdx].complete) {
        const img = images[frameIdx];
        context.clearRect(0, 0, canvas.width, canvas.height);
        
        const ratio = Math.max(canvas.width / img.width, canvas.height / img.height);
        const centerShift_x = (canvas.width - img.width * ratio) / 2;
        const centerShift_y = (canvas.height - img.height * ratio) / 2;  
        
        context.drawImage(img, 0, 0, img.width, img.height,
                            centerShift_x, centerShift_y, img.width * ratio, img.height * ratio); 
      }
    };

    return () => {
       window.removeEventListener('resize', resizeCanvas);
       ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <>
      {/* PERFECT Z-INDEX: CANVAS z-0 */}
      <div className="canvas-bg">
        <canvas ref={canvasRef} />
      </div>

      {/* OVERLAY GRADIENT z-5 */}
      <div className="canvas-bg-overlay" />

      {/* MAIN CONTENT z-10 */}
      <div className="main-scroll-content">
          
        {/* HERO ANIMATION CONTAINER */}
        <div className="scrolly-container" ref={containerRef}>
            <AnimatedSection align="center">
                <h1 className="title">Stillness <br/> Before the Burst</h1>
                <h2 className="subtitle">A moment of perfect balance</h2>
            </AnimatedSection>
            
            <AnimatedSection align="left">
                <h1 className="title">Crafted from<br/>Contrast</h1>
                <div className="body-text">
                    <p>Matcha brings calm.</p>
                    <p>Coffee brings energy.</p>
                    <p>Together, they create balance.</p>
                </div>
            </AnimatedSection>
            
            <AnimatedSection align="center">
                <h1 className="title">Three Elements.<br/>One Experience</h1>
                <ul className="ingredients">
                    <li>Matcha — vibrant and smooth</li>
                    <li>Coffee — bold and rich</li>
                    <li>Milk — soft and balancing</li>
                </ul>
            </AnimatedSection>

            <AnimatedSection align="right">
                <h1 className="title">Energy <br/> Within</h1>
                <h2 className="subtitle">Nothing stays still for long</h2>
            </AnimatedSection>

            <AnimatedSection align="center">
                <h1 className="title text-accent">Break <br/> the Ordinary</h1>
                <h2 className="subtitle">Flavor, unleashed</h2>
            </AnimatedSection>

            <AnimatedSection align="center">
                <h1 className="title">Pure. Bold. <br/> Unforgettable</h1>
                <h2 className="subtitle" style={{marginBottom: "2rem"}}>Experience the balance</h2>
                <button className="btn-simple" onClick={() => setIsModalOpen(true)}>Order Now</button>
            </AnimatedSection>
        </div>

        {/* WHY THIS WORKS SECTION */}
        <section className="solid-section experience-benefits">
            <div className="content-wrapper">
                <motion.h2 
                    className="section-title centered"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    Why This Works
                </motion.h2>

                <div className="grid-features">
                    <motion.div className="feature-card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}>
                        <img className="card-img" src={currentFrame(20)} alt="Calm Focus"/>
                        <div className="card-text">
                            <h3>Calm Focus</h3>
                            <p>From premium grade matcha</p>
                        </div>
                    </motion.div>

                    <motion.div className="feature-card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}>
                        <img className="card-img" src={currentFrame(80)} alt="Energy Boost"/>
                        <div className="card-text">
                            <h3>Energy Boost</h3>
                            <p>From rich espresso roast</p>
                        </div>
                    </motion.div>

                    <motion.div className="feature-card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }}>
                        <img className="card-img" src={currentFrame(120)} alt="No Crash"/>
                        <div className="card-text">
                            <h3>No Crash</h3>
                            <p>Steady sustained momentum</p>
                        </div>
                    </motion.div>

                    <motion.div className="feature-card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.4 }}>
                        <img className="card-img" src={currentFrame(160)} alt="Perfect Balance"/>
                        <div className="card-text">
                            <h3>Perfect Balance</h3>
                            <p>Crafted for modern lifestyles</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>

        {/* FINAL CTA SECTION */}
        <section className="solid-section final-cta">
            <div className="content-wrapper align-center text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h1 className="title">Ready for Your<br/>First Sip?</h1>
                    <button className="btn-simple" onClick={() => setIsModalOpen(true)}>Try It Today</button>
                    
                    <div className="footer-links">
                        <a href="#">Matcha x Coffee</a>
                        <a href="#">@matchaxcoffee</a>
                        <a href="#">Contact</a>
                    </div>
                </motion.div>
            </div>
        </section>

      </div>

      {isModalOpen && (
        <div className="order-modal-overlay">
          <div className="order-modal">
            <button className="close-btn" onClick={() => setIsModalOpen(false)}>✕</button>
            <h2>Reserve Your Sip</h2>
            <p>Enter your details to experience the balance.</p>
            <form onSubmit={(e) => { e.preventDefault(); setIsOrderComplete(true); }}>
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" required placeholder="John Doe" />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" required placeholder="john@example.com" />
              </div>
              <div className="form-group">
                <label>Shipping City</label>
                <input type="text" required placeholder="London, UK" />
              </div>
              <button type="submit" className="btn-simple w-full">Confirm Order</button>
            </form>
          </div>
        </div>
      )}

      {isOrderComplete && (
        <div className="confirmation-page">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 30 }} 
            animate={{ opacity: 1, scale: 1, y: 0 }} 
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h1 className="super-title" style={{fontSize: "clamp(3rem, 10vw, 6rem)", marginBottom: "0.5rem"}}>Confirmed.</h1>
            <p className="subtitle" style={{marginBottom: '2rem'}}>Welcome to the Balance.</p>
            <p className="body-text" style={{marginBottom: '3rem'}}>Your Matcha x Coffee experience is being prepared and will ship to your city shortly.</p>
            <button className="btn-simple" onClick={() => { setIsOrderComplete(false); setIsModalOpen(false); }}>Return to Experience</button>
          </motion.div>
        </div>
      )}
    </>
  );
};

export default App;
