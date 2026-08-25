"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  CreditCard,
  LockKeyhole,
  Play,
  Radio,
  Sparkles,
} from "lucide-react";
import TopNav from "../components/TopNav";
import Badge from "../components/Badge";
import {
  getFeatures,
  getLives,
  getPurchases,
  getVideos,
  purchaseLive,
  purchaseVideo,
} from "../lib/storage";
import type {
  FeatureSettings,
  LiveClass,
  Purchase,
  VideoCourse,
} from "../lib/types";

type CheckoutModal =
  | { kind: "video"; item: VideoCourse }
  | { kind: "live"; item: LiveClass };

export default function HomePage() {
  const [features, setFeatures] = useState<FeatureSettings | null>(null);
  const [videos, setVideos] = useState<VideoCourse[]>([]);
  const [lives, setLives] = useState<LiveClass[]>([]);
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [modal, setModal] = useState<CheckoutModal | null>(null);
  const [success, setSuccess] = useState("");

  const reload = () => {
    setFeatures(getFeatures());
    setVideos(getVideos());
    setLives(getLives());
    setPurchases(getPurchases());
  };

  useEffect(() => {
    reload();
    const sync = () => reload();
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  const owned = useMemo(
    () =>
      new Set(
        purchases
          .filter(
            (purchase) =>
              purchase.type === "video" &&
              purchase.videoId &&
              purchase.expiresAt &&
              new Date(purchase.expiresAt) > new Date()
          )
          .map((purchase) => purchase.videoId as string)
      ),
    [purchases]
  );

  if (!features) return null;

  const finishPurchase = () => {
    if (!modal) return;

    if (modal.kind === "video") {
      purchaseVideo(modal.item);
      setSuccess(`Access unlocked for ${modal.item.accessDays} days.`);
    } else {
      purchaseLive(modal.item);
      setSuccess("Your Live Class seat is reserved.");
    }

    setModal(null);
    reload();
    window.setTimeout(() => setSuccess(""), 4000);
  };

  return (
    <main>
      <TopNav active="courses" />

      {success && (
        <div className="toast">
          <CheckCircle2 size={18} /> {success}
        </div>
      )}

      <section className="hero">
        <div className="heroGlow heroGlowOne" />
        <div className="heroGlow heroGlowTwo" />

        <div className="heroContent shell">
          <div className="eyebrow">
            <Sparkles size={15} /> LASHMAKER EDUCATION
          </div>

          <h1>
            Learn the craft.
            <br />
            <span>Pay only for what you watch.</span>
          </h1>

          <p className="heroCopy">
            Classic Course training is now available video by video. Purchase
            the class you need and enjoy focused access for 5 days.
          </p>

          <div className="heroActions">
            <a className="btn btnDark" href="#videos">
              Explore Classes <ArrowRight size={17} />
            </a>
            <Link className="btn btnGlass" href="/library">
              My Purchased Videos
            </Link>
          </div>

          <div className="heroProof">
            <span>
              <CreditCard size={16} /> One-time payment
            </span>
            <span>
              <Clock3 size={16} /> 5-day video access
            </span>
            <span>
              <LockKeyhole size={16} /> Private student library
            </span>
          </div>
        </div>
      </section>

      <section className="shell introStrip">
        <div>
          <span className="micro">CLASSIC COURSE</span>
          <h2>Choose your training</h2>
        </div>
        <p>
          No membership required. Each class is sold separately, so students
          can learn exactly what they need.
        </p>
      </section>

      {features.videoStore && (
        <section id="videos" className="shell section">
          <div className="sectionHeading">
            <div>
              <Badge>Pay per video</Badge>
              <h2>On-demand Classic Course videos</h2>
            </div>
            <span className="muted">
              {videos.filter((video) => video.visible).length} classes available
            </span>
          </div>

          <div className="courseGrid">
            {videos
              .filter((video) => video.visible)
              .map((video, index) => (
                <article className="courseCard" key={video.id}>
                  <div
                    className={`courseVisual visual${(index % 3) + 1}`}
                  >
                    <div className="courseNumber">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                    <button
                      className="playButton"
                      aria-label="Preview course"
                      onClick={() =>
                        alert("Preview player placeholder for demo.")
                      }
                    >
                      <Play fill="currentColor" size={21} />
                    </button>
                    <span className="visualCaption">{video.accent}</span>
                  </div>

                  <div className="courseBody">
                    <div className="courseMeta">
                      <span>{video.level}</span>
                      <span>•</span>
                      <span>{video.duration}</span>
                      <span>•</span>
                      <span>{video.lessons} lessons</span>
                    </div>

                    <h3>{video.title}</h3>
                    <p>{video.description}</p>

                    <div className="priceRow">
                      <div>
                        <strong>${video.price}</strong>
                        <small>
                          {video.accessDays}-day access after purchase
                        </small>
                      </div>

                      {owned.has(video.id) ? (
                        <Link
                          href="/library"
                          className="btn btnSmall btnSuccess"
                        >
                          Watch now
                        </Link>
                      ) : (
                        <button
                          className="btn btnSmall btnPrimary"
                          onClick={() => setModal({ kind: "video", item: video })}
                        >
                          Buy access
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              ))}
          </div>
        </section>
      )}

      {features.liveClasses && (
        <section className="liveBand">
          <div className="shell liveInner">
            <div className="liveCopy">
              <Badge soft>
                <Radio size={13} /> LIVE TRAINING
              </Badge>
              <h2>Join a paid Classic Course Live</h2>
              <p>
                Reserve a seat for a scheduled live training. Live access is
                sold separately from on-demand videos.
              </p>
            </div>

            <div className="liveCards">
              {lives.map((live) => (
                <article className="liveCard" key={live.id}>
                  <div className="liveDate">
                    <span>{live.date}</span>
                    <strong>{live.time}</strong>
                  </div>

                  <h3>{live.title}</h3>
                  <p>{live.description}</p>

                  <div className="liveFooter">
                    <div>
                      <strong>${live.price}</strong>
                      <small>{live.seats} seats shown in demo</small>
                    </div>
                    <button
                      className="btn btnSmall btnDark"
                      onClick={() => setModal({ kind: "live", item: live })}
                    >
                      Pay to join
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {features.testimonials && (
        <section className="shell quoteSection">
          <p className="quote">
            “Education should feel focused, beautiful and immediately useful
            behind the lash bed.”
          </p>
          <span>Lashmaker Academy • Classic Course</span>
        </section>
      )}

      <footer className="footer">
        <div className="shell footerInner">
          <span>© 2026 Lashmaker Academy</span>
          <span>Classic Course • Demo Experience</span>
        </div>
      </footer>

      {modal && (
        <div
          className="modalBackdrop"
          onMouseDown={() => setModal(null)}
        >
          <div
            className="modal"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="modalTop">
              <div>
                <span className="micro">DEMO CHECKOUT</span>
                <h3>{modal.item.title}</h3>
              </div>
              <button
                className="iconButton"
                onClick={() => setModal(null)}
                aria-label="Close checkout"
              >
                ×
              </button>
            </div>

            <div className="checkoutLine">
              <span>
                {modal.kind === "video"
                  ? `${modal.item.accessDays}-day video access`
                  : "Live class admission"}
              </span>
              <strong>${modal.item.price}.00</strong>
            </div>

            <div className="fakeField">demo@student.com</div>
            <div className="fakeField">
              •••• •••• •••• 4242 <span>12/29 &nbsp; 123</span>
            </div>

            <button
              className="btn btnPrimary btnFull"
              onClick={finishPurchase}
            >
              Pay ${modal.item.price}.00
            </button>

            <p className="checkoutNote">
              Demo only — no real payment is processed.
            </p>
          </div>
        </div>
      )}
    </main>
  );
}
