"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Clock3, LockKeyhole, Play, ShoppingBag } from "lucide-react";
import TopNav from "../../components/TopNav";
import Badge from "../../components/Badge";
import { getFeatures, getPurchases, getVideos } from "../../lib/storage";
import type { FeatureSettings, Purchase, VideoCourse } from "../../lib/types";

function remaining(expiresAt?: string) {
  if (!expiresAt) return { expired: true, text: "Expired" };

  const ms = new Date(expiresAt).getTime() - Date.now();

  if (ms <= 0) {
    return { expired: true, text: "Expired" };
  }

  const hours = Math.floor(ms / 3_600_000);
  const days = Math.floor(hours / 24);
  const remHours = hours % 24;

  return {
    expired: false,
    text: days > 0 ? `${days}d ${remHours}h left` : `${Math.max(1, remHours)}h left`,
  };
}

export default function LibraryPage() {
  const [features, setFeatures] = useState<FeatureSettings | null>(null);
  const [videos, setVideos] = useState<VideoCourse[]>([]);
  const [purchases, setPurchases] = useState<Purchase[]>([]);

  useEffect(() => {
    setFeatures(getFeatures());
    setVideos(getVideos());
    setPurchases(getPurchases());
  }, []);

  if (!features) return null;

  const videoPurchases = purchases.filter(
    (purchase) => purchase.type === "video"
  );

  const livePurchases = purchases.filter(
    (purchase) => purchase.type === "live"
  );

  return (
    <main>
      <TopNav active="library" />

      <section className="pageHeader shell">
        <Badge>STUDENT LIBRARY</Badge>
        <h1>Your Classic Course access</h1>
        <p>
          Purchased videos stay available for their access window. When the
          timer ends, the class locks automatically.
        </p>
      </section>

      <section className="shell section sectionTopless">
        {videoPurchases.length === 0 ? (
          <div className="emptyState">
            <ShoppingBag size={32} />
            <h2>No video purchases yet</h2>
            <p>
              Buy any Classic Course video to see the 5-day access experience
              here.
            </p>
            <Link className="btn btnPrimary" href="/">
              Browse videos
            </Link>
          </div>
        ) : (
          <div className="libraryGrid">
            {videoPurchases.map((purchase) => {
              const video = videos.find(
                (item) => item.id === purchase.videoId
              );
              const left = remaining(purchase.expiresAt);

              return (
                <article
                  className={`libraryCard ${left.expired ? "expired" : ""}`}
                  key={purchase.id}
                >
                  <div className="libraryThumb">
                    {left.expired ? (
                      <LockKeyhole size={30} />
                    ) : (
                      <Play fill="currentColor" size={30} />
                    )}
                  </div>

                  <div className="libraryBody">
                    <div className="courseMeta">
                      <span>Classic Course</span>
                      <span>•</span>
                      <span>{video?.duration || "Video"}</span>
                    </div>

                    <h3>{purchase.title}</h3>

                    <div
                      className={`accessPill ${
                        left.expired ? "red" : ""
                      }`}
                    >
                      <Clock3 size={15} /> {left.text}
                    </div>

                    <small>
                      Access ends{" "}
                      {purchase.expiresAt
                        ? new Date(purchase.expiresAt).toLocaleString()
                        : "N/A"}
                    </small>

                    {left.expired ? (
                      <Link
                        className="btn btnSmall btnOutline"
                        href="/"
                      >
                        Purchase again
                      </Link>
                    ) : (
                      <button
                        className="btn btnSmall btnPrimary"
                        onClick={() =>
                          alert("Demo protected video player opened.")
                        }
                      >
                        Continue watching
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {features.liveClasses && livePurchases.length > 0 && (
          <div className="subSection">
            <h2>Live class purchases</h2>
            <div className="simpleList">
              {livePurchases.map((purchase) => (
                <div className="simpleRow" key={purchase.id}>
                  <div>
                    <strong>{purchase.title}</strong>
                    <small>Paid ${purchase.price}</small>
                  </div>
                  <button
                    className="btn btnSmall btnDark"
                    onClick={() =>
                      alert("LiveKit join action will connect here.")
                    }
                  >
                    Join Live
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
