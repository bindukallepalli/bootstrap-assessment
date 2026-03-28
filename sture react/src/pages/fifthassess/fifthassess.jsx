import { useState, useRef } from 'react';
import styles from './fifthassess.module.css';
import bgImg from '../../assets/images/cool_indoor_lighting_banner_1-DbM3hnpF.webp';

const FifthAssess = () => {
  const [showNewPanel, setShowNewPanel] = useState(false);
  const [boxCount, setBoxCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const scrollContainerRef = useRef(null);

  const itemsPerPage = 40; // 4 rows x 10 columns
  const totalPages = Math.ceil(boxCount / itemsPerPage);

  const handleTopLeftClick = () => {
    const num = prompt('Enter a number:');
    if (num && !isNaN(num)) {
      const parsedNum = parseInt(num, 10);
      setBoxCount(parsedNum);
      setCurrentPage(0);
      setShowNewPanel(true);
      setTimeout(() => {
        scrollContainerRef.current?.scrollTo({
          top: scrollContainerRef.current.scrollHeight,
          behavior: 'smooth'
        });
      }, 100);
    }
  };

  const scrollUp = () => {
    scrollContainerRef.current?.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const scrollDown = () => {
    scrollContainerRef.current?.scrollTo({
      top: scrollContainerRef.current.scrollHeight,
      behavior: 'smooth'
    });
  };

  // Generate 8 squares for left section
  const leftSquares = Array.from({ length: 8 }, (_, i) => i);
  // Generate 30 squares for right section
  const rightSquares = Array.from({ length: 30 }, (_, i) => i);
  // Generate boxes for current page only
  const startIndex = currentPage * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, boxCount);
  const currentPageBoxes = Array.from({ length: endIndex - startIndex }, (_, i) => startIndex + i);

  return (
    <div className={styles.scrollContainer} ref={scrollContainerRef}>
      {/* Main Panel */}
      <div className={styles.mainPanel} style={{ backgroundImage: `url(${bgImg})` }}>
        <div className={styles.leftSection}>
          {leftSquares.map((_, index) => (
            <button
              key={index}
              className={styles.square}
              onClick={index === 0 ? handleTopLeftClick : undefined}
              aria-label={index === 0 ? 'Click to enter number' : `Square ${index + 1}`}
            >
              {index === 0 && <span className={styles.clickText}>Click</span>}
            </button>
          ))}
        </div>
        <div className={styles.rightSection}>
          {rightSquares.map((_, index) => (
            <div key={index} className={styles.square} />
          ))}
        </div>

        {/* Navigation Buttons */}
        <div className={styles.navButtons}>
          <button className={styles.navButton} onClick={scrollUp} aria-label="Scroll up">
            <svg viewBox="0 0 24 24" className={styles.arrow}>
              <polygon points="12,4 20,20 4,20" fill="#ff8c00" />
            </svg>
          </button>
          <button className={styles.navButton} onClick={scrollDown} aria-label="Scroll down">
            <svg viewBox="0 0 24 24" className={styles.arrow}>
              <polygon points="12,20 20,4 4,4" fill="#ff8c00" />
            </svg>
          </button>
        </div>
      </div>

      {/* New Panel (shown after click) */}
      {showNewPanel && (
        <div className={styles.newPanel}>
          <h2 className={styles.newPanelTitle}>Panel with {boxCount} boxes</h2>
          <div className={styles.boxesContainer}>
            {currentPageBoxes.map((boxIndex) => (
              <div key={boxIndex} className={styles.newBox}>
                {boxIndex + 1}
              </div>
            ))}
          </div>
          
          {/* Pagination */}
          {totalPages > 1 && (
            <div className={styles.pagination}>
              <button 
                className={styles.pageButton}
                onClick={() => setCurrentPage(prev => Math.max(0, prev - 1))}
                disabled={currentPage === 0}
              >
                Previous
              </button>
              <span className={styles.pageInfo}>
                Page {currentPage + 1} of {totalPages}
              </span>
              <button 
                className={styles.pageButton}
                onClick={() => setCurrentPage(prev => Math.min(totalPages - 1, prev + 1))}
                disabled={currentPage === totalPages - 1}
              >
                Next
              </button>
            </div>
          )}
          
          <button 
            className={styles.backButton}
            onClick={() => setShowNewPanel(false)}
          >
            Hide Panel
          </button>
        </div>
      )}
    </div>
  );
};

export default FifthAssess;