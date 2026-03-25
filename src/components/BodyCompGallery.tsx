import { BodyComp } from "@/lib/types";
import styles from "./BodyCompGallery.module.css";
import clsx from "clsx";
import { TrendingUp, Camera } from "lucide-react";

export function BodyCompGallery({ bodyComps }: { bodyComps: BodyComp[] }) {
  // We want to show the latest photos first
  const compsWithPhotos = [...bodyComps]
    .filter((comp) => comp.photoUrl)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 4); // show up to 4 recent photos
    
  // If no photos exist, show the placeholder layout
  if (compsWithPhotos.length === 0) {
    return (
      <div className={clsx("glass-panel", styles.container)}>
        <h2>體態變化 (Body Composition)</h2>
        <div className={styles.chartPlaceholder}>
          <div className={styles.mockChartArea}>
            <TrendingUp size={48} opacity={0.2} />
            <span>Weight trend mapping coming soon...</span>
            <span className={styles.subtext}>No photos uploaded in Notion yet.</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={clsx("glass-panel", styles.container)}>
      <div className={styles.header}>
        <h2>體態變化 (Body Composition)</h2>
        <span className={styles.count}>
          <Camera size={16} /> 最新紀錄
        </span>
      </div>

      <div className={styles.gallery}>
        {compsWithPhotos.map((comp) => {
          const isHeic = comp.photoUrl?.toLowerCase().includes('.heic') || false;
          // Route through the HEIC conversion proxy if recognized as HEIC, otherwise use direct url.
          const finalImageSrc = isHeic && comp.photoUrl 
            ? `/api/image-proxy?url=${encodeURIComponent(comp.photoUrl)}`
            : comp.photoUrl;

          return (
          <div key={comp.id} className={styles.photoCard}>
            <div className={styles.imageWrapper}>
              {/* Using standard img tag to bypass Next.js Image Cache for Notion's expiring signed URLs */}
              {finalImageSrc ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img 
                  src={finalImageSrc} 
                  alt={`Physique update on ${comp.date}`} 
                  className={styles.image}
                  loading="lazy"
                />
              ) : null}
              <div className={styles.photoOverlay}>
                <span className={styles.dateText}>{new Date(comp.date).toLocaleDateString()}</span>
                <span className={styles.weightText}>{comp.weight} kg</span>
              </div>
            </div>
          </div>
        )})}
      </div>
    </div>
  );
}
