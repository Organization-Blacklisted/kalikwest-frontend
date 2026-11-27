import { Container } from "react-bootstrap";
import Marquee from "react-fast-marquee";
import styles from "./Marquee.module.scss";
import Skeleton from "react-loading-skeleton";

const MarqueeSection = ({
  heading = "",
  images = [],
  loading = false,
  speed = 50,
  error = null
}) => {


const showSkeletons = loading && !images.length;

  return (
    <section className={`${styles.MarqueeSection} overflow-hidden`}>
      <Container fluid>
        {heading && (
          <h2 className={`${styles.MarqueeHeading} text-center text-uppercase`}>
            {heading}
          </h2>
        )}

        <div className={`${styles.marqueeWrapper} d-flex overflow-hidden`}>
          {showSkeletons ? (
            <div className={`${styles.marqueeSkeleton} d-flex overflow-hidden`}>
              {[...Array(22)].map((_, index) => (
                <div key={index} className={`${styles.marqueeSkeletonItem}`}>
                  <Skeleton
                    width={200}
                    height={100}
                    borderRadius={14}
                    baseColor="#e9e8ee"
                    highlightColor="#f4f3f8"
                    style={{ opacity: 0.7 }}
                  />
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="text-center w-100 primary-description d-flex justify-content-center">
              Oops! Brands couldn’t load. Please try again later.
            </div>
          ) : (
            // autoFill lets the marquee repeat the logo list only as many times as the
            // screen width needs (instead of ~10 manual copies on desktop), keeping the
            // same scroll speed and a seamless loop.
            <Marquee
              speed={speed}
              gradient={false}
              pauseOnHover={true}
              autoFill
              className={`${styles.marqueeTrack}`}
            >
              {images.map((item, index) => (
                <div
                  className={`${styles.imageItem} d-flex align-items-center justify-content-center`}
                  key={`${item.id}-${index}`}
                >
                  <img
                    src={item.src}
                    alt={item.alt ?? `image-${item.id}`}
                    className={`${styles.logo}`}
                    decoding="async"
                    onLoad={(e) => e.currentTarget.classList.add(styles.loaded)}
                  />
                </div>
              ))}
            </Marquee>
          )}
        </div>
      </Container>
    </section>
  );
};

export default MarqueeSection;
