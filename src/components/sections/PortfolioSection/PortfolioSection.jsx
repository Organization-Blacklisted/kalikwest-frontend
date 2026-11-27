import { Container, Row, Col } from "react-bootstrap";
import PortfolioCard from "@/components/Cards/PortfolioCard/PortfolioCard";
import Button from "@/components/UI/Button/Button";
import Skeleton from "react-loading-skeleton";
import styles from "./PortfolioSection.module.scss";

const PortfolioSection = ({
  portfolios = [],
  showButton = false,
  buttonText = "Explore All Projects",
  buttonLink = "/portfolio",
  loading = false,
  limit = 4,
  error = null,
  eagerCount = 0, // how many leading cards are above the fold (loaded eagerly, high priority)
}) => {
  // While loading there is no data to loop over, so render a fixed number of
  // skeleton placeholders (the full list page passes limit=0 until data arrives).
  const skeletonCount = limit > 0 ? limit : 4;
  const items = loading
    ? Array.from({ length: skeletonCount })
    : (portfolios || []).slice(0, limit);

  return (
    <Container className={`${styles.portfolioSectionContainer} m-60`}>
     <Row className="gy-4">
  {error ? (
    <div className="text-center text-red primary-description">
      Oops! Portfolios couldn’t load.
    </div>
  ) : (
    items.map((portfolio, index) => (
      <Col xs={12} lg={6} key={index}>
        {loading ? (
          // Same 16:9 box as a real card, so nothing jumps when the data arrives
          <div className={styles.skeletonCard}>
            <Skeleton
              height="100%"
              borderRadius={14}
              baseColor="#e9e8ee"
              highlightColor="#f4f3f8"
              style={{ width: "100%", opacity: 0.7 }}
            />
          </div>
        ) : (
          <PortfolioCard
            image={portfolio.image}
            text={portfolio.text}
            description={portfolio.description}
            priority={index < eagerCount}
          />
        )}
      </Col>
    ))
  )}
</Row>

      {showButton && (
        <div
          className="buttonContainer d-flex justify-content-center"
          style={{ minHeight: 52 }}
        >
          <Button to={buttonLink} variant="primary">
            {buttonText}
          </Button>
        </div>
      )}
    </Container>
  );
};

export default PortfolioSection;
