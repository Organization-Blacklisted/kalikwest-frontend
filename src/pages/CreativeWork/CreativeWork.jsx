import PageContainer from "./components/PageContainer/PageContainer";
import useCreativeWork from "@/hooks/useCreativeWork";
import Button from "@/components/UI/Button/Button";
import CreativeHero from "./components/CreativeHero/CreativeHero";
import PartnersBand from "./components/PartnersBand/PartnersBand";
import SocialGraphics from "./components/SocialGraphics/SocialGraphics";
import VideoReels from "./components/VideoReels/VideoReels";
import ProcessSteps from "./components/ProcessSteps/ProcessSteps";
import EnquirySection from "./components/EnquirySection/EnquirySection";
import ClosingCta from "./components/ClosingCta/ClosingCta";
import CreativeWorkSkeleton from "./components/CreativeWorkSkeleton/CreativeWorkSkeleton";
import styles from "./CreativeWork.module.scss";

const CreativeWork = () => {
  const { data, isLoading, isError, refetch } = useCreativeWork();

  if (isLoading) return <CreativeWorkSkeleton />;

  if (isError || !data) {
    return (
      <section className={styles.state}>
        <PageContainer>
          <p className="primary-description mb-4">We couldn’t load this page right now. Please try again.</p>
          <Button onClick={() => refetch()}>Try again</Button>
        </PageContainer>
      </section>
    );
  }

  const { hero, partners, socialGraphics, videoReels, process, enquiry, closing } = data;

  return (
    <div className={styles.page}>
      <div className={styles.heroGroup}>
        <CreativeHero hero={hero} />
        <PartnersBand title={partners.title} logos={partners.logos} />
      </div>

      <SocialGraphics section={socialGraphics} />

      {/* the dark video band and the process section sit flush against each other */}
      <div>
        <VideoReels section={videoReels} />
        <ProcessSteps section={process} />
      </div>

      <EnquirySection section={enquiry} />

      {closing.title && <ClosingCta title={closing.title} signatureAlt={closing.subtitle || "Kalikwest"} />}
    </div>
  );
};

export default CreativeWork;
