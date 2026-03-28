import styles from './secondasses.module.css';
import img from '../../assets/images/cool_indoor_lighting_banner_1-DbM3hnpF.webp';

const SecondAsses = () => {
  return (
    <div className={styles.container}>
      {/* <h1 className={styles.title}>Assignment #2</h1> */}
      <div className={styles.card}>
        <div className={styles.imageWrapper}>
          <img 
            src={img}
            alt="Team collaboration" 
            className={styles.image}
          />
        </div>
        <p className={styles.description}>
          Text Description
        </p>
      </div>
    </div>
  );
};

export default SecondAsses;