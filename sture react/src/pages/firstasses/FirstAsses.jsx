import { useState, useEffect, useRef } from 'react';
import styles from '../../pages/firstasses/firstasses.module.css';
import img from '../../assets/images/cool_indoor_lighting_banner_1-DbM3hnpF.webp';
import SecondAsses from '../secondasses/secondasses';
import ThirdAssess from '../thirdassess/thirdassess';
import FourthAssess from '../fourthassess/fourthassess';
import FifthAssess from '../fifthassess/fifthassess';

const FirstAsses = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const totalSlides = 5;

  useEffect(() => {
    const interval = setInterval(() => {
      if (!isPaused) {
        setCurrentSlide((prev) => (prev + 1) % totalSlides);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <div 
      className={styles.carouselContainer}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div 
        className={styles.slider}
        style={{ transform: `translateX(-${currentSlide * 20}%)` }}
      >
        {/* Slide 1 - First Assessment */}
        <div className={styles.slide}>
          <div className={styles.container}>
            <div className={styles.imageWrapper}>
              <span className={`${styles.corner} ${styles.topLeft}`}>1</span>
              <span className={`${styles.corner} ${styles.topRight}`}>2</span>
              <span className={`${styles.corner} ${styles.bottomLeft}`}>3</span>
              <span className={`${styles.corner} ${styles.bottomRight}`}>4</span>
              <img 
                src={img}
                alt="Team collaborating in office" 
                className={styles.image}
              />
            </div>
          </div>
        </div>

        {/* Slide 2 - Second Assessment */}
        <div className={styles.slide}>
          <SecondAsses />
        </div>

        {/* Slide 3 - Third Assessment */}
        <div className={styles.slide}>
          <ThirdAssess />
        </div>

        {/* Slide 4 - Fourth Assessment */}
        <div className={styles.slide}>
          <FourthAssess />
        </div>

        {/* Slide 5 - Fifth Assessment */}
        <div className={styles.slide}>
          <FifthAssess />
        </div>
      </div>
    </div>
  );
};

export default FirstAsses;