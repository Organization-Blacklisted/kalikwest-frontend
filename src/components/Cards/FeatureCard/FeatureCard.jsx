import Description from "@/components//UI/Description/Description";
import styles from "./FeatureCard.module.scss";

const FeatureCard = ({
    title,
    description,
    image
}) => {
    return (
        <>
        <div className={`${styles.FeatureCard} d-flex flex-column align-items-center`}>
            <img src={image} alt={title} className={`img-fluid object-fit-contain ${styles.featureIcon}`}/>
            <h3 className={`${styles.FeatureTitle} flex-grow-1 text-center`}> {title} </h3>
            <Description text={description} align="center"  className="FeatureDescription mt-auto"> </Description>
        </div>
        </>
    )
}

export default FeatureCard;