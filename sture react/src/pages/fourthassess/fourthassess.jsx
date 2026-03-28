import { useState, useRef } from 'react';
import styles from './fourthassess.module.css';

const FourthAssess = () => {
  const [currentPanel, setCurrentPanel] = useState(0);
  const totalPanels = 4;
  const scrollContainerRef = useRef(null);
  const sectionRefs = useRef([]);

  const goUp = () => {
    const newIndex = currentPanel > 0 ? currentPanel - 1 : totalPanels - 1;
    setCurrentPanel(newIndex);
    scrollToPanel(newIndex);
  };

  const goDown = () => {
    const newIndex = currentPanel < totalPanels - 1 ? currentPanel + 1 : 0;
    setCurrentPanel(newIndex);
    scrollToPanel(newIndex);
  };

  const scrollToPanel = (index) => {
    if (sectionRefs.current[index]) {
      sectionRefs.current[index].scrollIntoView({ behavior: 'smooth' });
    }
  };

  const panels = [
    { title: 'Panel 1 - Introduction' },
    { title: 'Panel 2 - Overview' },
    { title: 'Panel 3 - Features' },
    { title: 'Panel 4 - Details' }
  ];

  return (
    <div className={styles.scrollContainer} ref={scrollContainerRef}>
      {panels.map((panel, index) => (
        <div 
          key={index} 
          className={styles.section}
          ref={(el) => { sectionRefs.current[index] = el; }}
        >
          <div className={styles.container}>
            <h1 className={styles.title}>{panel.title}</h1>

            <div className={styles.navButtons}>
              <button 
                className={styles.navButton} 
                onClick={goUp}
                aria-label="Go up"
              >
                <svg viewBox="0 0 24 24" className={styles.arrow}>
                  <polygon points="12,4 20,20 4,20" fill="#ff8c00" />
                </svg>
              </button>
              <button 
                className={styles.navButton} 
                onClick={goDown}
                aria-label="Go down"
              >
                <svg viewBox="0 0 24 24" className={styles.arrow}>
                  <polygon points="12,20 20,4 4,4" fill="#ff8c00" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FourthAssess;