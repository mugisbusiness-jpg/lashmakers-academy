"use client";

import { useEffect, useState } from "react";
import {
  BarChart3,
  Check,
  Eye,
  EyeOff,
  Radio,
  RefreshCcw,
  Save,
  Settings2,
  Video,
} from "lucide-react";
import TopNav from "../../components/TopNav";
import Badge from "../../components/Badge";
import {
  getFeatures,
  getPurchases,
  getVideos,
  resetDemo,
  setFeatures as persistFeatures,
  setVideos as persistVideos,
} from "../../lib/storage";
import type {
  FeatureSettings,
  Purchase,
  VideoCourse,
} from "../../lib/types";

type Tab = "overview" | "videos" | "features";

const featureCopy: Record<
  keyof FeatureSettings,
  [string, string]
> = {
  videoStore: ["Video Store", "Show individual videos for purchase."],
  liveClasses: [
    "Live Classes",
    "Show paid live training throughout the academy.",
  ],
  studentLibrary: [
    "Student Library",
    "Keep the purchased-video library available.",
  ],
  previews: ["Course Previews", "Allow preview controls on course cards."],
  testimonials: [
    "Testimonials",
    "Show social-proof content on the storefront.",
  ],
  invitationCodes: [
    "Invitation Codes",
    "Enable invite-code entry points later.",
  ],
  memberships: [
    "Memberships",
    "Future membership mode. Keep OFF for pay-per-video.",
  ],
};

export default function AdminPage() {
  const [tab, setTab] = useState<Tab>("overview");
  const [features, setFeatures] = useState<FeatureSettings | null>(null);
  const [videos, setVideos] = useState<VideoCourse[]>([]);
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [saved, setSaved] = useState(false);

  const reload = () => {
    setFeatures(getFeatures());
    setVideos(getVideos());
    setPurchases(getPurchases());
  };

  useEffect(() => {
    reload();
  }, []);

  if (!features) return null;

  const saveAll = () => {
    persistFeatures(features);
    persistVideos(videos);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2200);
  };

  const updateVideo = <K extends keyof VideoCourse>(
    id: string,
    field: K,
    value: VideoCourse[K]
  ) => {
    setVideos((all) =>
      all.map((video) =>
        video.id === id ? { ...video, [field]: value } : video
      )
    );
  };

  const reset = () => {
    resetDemo();
    reload();
    setSaved(false);
  };

  const revenue = purchases.reduce(
    (sum, purchase) => sum + Number(purchase.price || 0),
    0
  );

  return (
    <main className="adminPage">
      <TopNav active="admin" />

      <div className="adminShell">
        <aside className="adminSidebar">
          <div className="adminTitle">
            <span>ACADEMY ADMIN</span>
            <strong>Classic Course</strong>
          </div>

          <button
            onClick={() => setTab("overview")}
            className={tab === "overview" ? "sideActive" : ""}
          >
            <BarChart3 size={17} /> Overview
          </button>

          <button
            onClick={() => setTab("videos")}
            className={tab === "videos" ? "sideActive" : ""}
          >
            <Video size={17} /> Videos & Pricing
          </button>

          <button
            onClick={() => setTab("features")}
            className={tab === "features" ? "sideActive" : ""}
          >
            <Settings2 size={17} /> Feature Settings
          </button>

          <div className="sidebarNote">
            <span>Current sales model</span>
            <strong>Pay per video</strong>
            <small>Memberships are disabled.</small>
          </div>
        </aside>

        <section className="adminContent">
          <div className="adminHeader">
            <div>
              <Badge>DEMO ADMIN</Badge>
              <h1>
                {tab === "overview"
                  ? "Academy overview"
                  : tab === "videos"
                  ? "Videos & pricing"
                  : "Feature settings"}
              </h1>
            </div>

            <div className="adminActions">
              <button
                className="btn btnOutline btnSmall"
                onClick={reset}
              >
                <RefreshCcw size={15} /> Reset demo
              </button>

              <button
                className="btn btnPrimary btnSmall"
                onClick={saveAll}
              >
                {saved ? <Check size={15} /> : <Save size={15} />}
                {saved ? "Saved" : "Save changes"}
              </button>
            </div>
          </div>

          {tab === "overview" && (
            <>
              <div className="statsGrid">
                <div className="statCard">
                  <span>Demo revenue</span>
                  <strong>${revenue}</strong>
                  <small>From browser demo purchases</small>
                </div>

                <div className="statCard">
                  <span>Video purchases</span>
                  <strong>
                    {
                      purchases.filter(
                        (purchase) => purchase.type === "video"
                      ).length
                    }
                  </strong>
                  <small>5-day access products</small>
                </div>

                <div className="statCard">
                  <span>Live purchases</span>
                  <strong>
                    {
                      purchases.filter(
                        (purchase) => purchase.type === "live"
                      ).length
                    }
                  </strong>
                  <small>Only visible when Live is ON</small>
                </div>

                <div className="statCard">
                  <span>Sales model</span>
                  <strong className="smaller">Pay per video</strong>
                  <small>No membership required</small>
                </div>
              </div>

              <div className="adminPanel">
                <div className="panelHeading">
                  <div>
                    <span className="micro">CURRENT CONFIGURATION</span>
                    <h2>Classic Course launch setup</h2>
                  </div>
                </div>

                <div className="configRows">
                  <div>
                    <span>Brand color</span>
                    <strong>
                      <i className="swatch" /> Pantone 291 C
                    </strong>
                  </div>
                  <div>
                    <span>Video access</span>
                    <strong>5 days by default</strong>
                  </div>
                  <div>
                    <span>Memberships</span>
                    <strong>Disabled</strong>
                  </div>
                  <div>
                    <span>Live Classes</span>
                    <strong>
                      {features.liveClasses ? "Enabled" : "Disabled"}
                    </strong>
                  </div>
                </div>
              </div>
            </>
          )}

          {tab === "videos" && (
            <div className="adminPanel">
              <div className="panelHeading">
                <div>
                  <span className="micro">PAY-PER-VIDEO CATALOG</span>
                  <h2>Individual video products</h2>
                  <p>
                    Set each video&apos;s price and access period independently.
                  </p>
                </div>
              </div>

              <div className="videoEditor">
                {videos.map((video) => (
                  <div className="editorRow" key={video.id}>
                    <button
                      className={`visibility ${
                        video.visible ? "on" : ""
                      }`}
                      onClick={() =>
                        updateVideo(
                          video.id,
                          "visible",
                          !video.visible
                        )
                      }
                      title="Toggle visibility"
                    >
                      {video.visible ? (
                        <Eye size={18} />
                      ) : (
                        <EyeOff size={18} />
                      )}
                    </button>

                    <div className="editorInfo">
                      <strong>{video.title}</strong>
                      <small>
                        {video.duration} • {video.level}
                      </small>
                    </div>

                    <label>
                      <span>Price ($)</span>
                      <input
                        type="number"
                        min="0"
                        value={video.price}
                        onChange={(event) =>
                          updateVideo(
                            video.id,
                            "price",
                            Number(event.target.value)
                          )
                        }
                      />
                    </label>

                    <label>
                      <span>Access days</span>
                      <input
                        type="number"
                        min="1"
                        value={video.accessDays}
                        onChange={(event) =>
                          updateVideo(
                            video.id,
                            "accessDays",
                            Number(event.target.value)
                          )
                        }
                      />
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "features" && (
            <div className="adminPanel">
              <div className="panelHeading">
                <div>
                  <span className="micro">NO-CODE CONTROLS</span>
                  <h2>Turn academy features on or off</h2>
                  <p>
                    For this phase, keep memberships OFF and Video Store ON.
                  </p>
                </div>
              </div>

              <div className="featureList">
                {(Object.keys(featureCopy) as Array<
                  keyof FeatureSettings
                >).map((key) => {
                  const copy = featureCopy[key];

                  return (
                    <div className="featureRow" key={key}>
                      <div className="featureIcon">
                        {key === "liveClasses" ? (
                          <Radio size={19} />
                        ) : (
                          <Settings2 size={19} />
                        )}
                      </div>

                      <div className="featureText">
                        <strong>{copy[0]}</strong>
                        <span>{copy[1]}</span>
                      </div>

                      <button
                        className={`toggle ${
                          features[key] ? "toggleOn" : ""
                        }`}
                        onClick={() =>
                          setFeatures({
                            ...features,
                            [key]: !features[key],
                          })
                        }
                        aria-label={`Toggle ${copy[0]}`}
                      >
                        <span />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
