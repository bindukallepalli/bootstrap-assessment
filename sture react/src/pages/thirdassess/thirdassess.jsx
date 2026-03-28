import styles from './thirdassess.module.css';
import bgImg from '../../assets/images/cool_indoor_lighting_banner_1-DbM3hnpF.webp';
import topImg1 from '../../assets/images/cool_indoor_lighting_banner_1-DbM3hnpF.webp';
import topImg2 from '../../assets/images/cool_indoor_lighting_banner_1-DbM3hnpF.webp';

const ThirdAssess = () => {
  return (
    <div className={styles.container}>
      <img 
        src={bgImg}
        alt="Background" 
        className={styles.backgroundImage}
      />
      <div className={styles.overlayImages}>
        <img 
          src={topImg1}
          alt="Top image 1" 
          className={styles.topImage}
        />
        <img 
          src={topImg2}
          alt="Top image 2" 
          className={styles.topImage}
        />
      </div>
    </div>
  );
};

export default ThirdAssess;