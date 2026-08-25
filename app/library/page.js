"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Clock3, LockKeyhole, Play, ShoppingBag } from "lucide-react";
import TopNav from "../../components/TopNav";
import Badge from "../../components/Badge";
import { getFeatures, getPurchases, getVideos } from "../../lib/storage";

function remaining(expiresAt) {
  const ms = new Date(expiresAt) - new Date();
  if (ms <= 0) return { expired: true, text: "Expired" };
  const hours = Math.floor(ms / 3600000);
  const days = Math.floor(hours / 24);
  const remHours = hours % 24;
  return { expired: false, text: days > 0 ? `${days}d ${remHours}h left` : `${Math.max(1, remHours)}h left` };
}

export default function LibraryPage() {
  const [features, setFeatures] = useState(null);
  const [videos, setVideos] = useState([]);
  const [purchases, setPurchases] = useState([]);

  useEffect(() => {
    setFeatures(getFeatures());
    setVideos(getVideos());
    setPurchases(getPurchases());
  }, []);

  if (!features) return null;

  const videoPurchases = purchases.filter((p) => p.type === "video");
  const livePurchases = purchases.filter((p) => p.type === "live");

  return (
    <main>
      <TopNav active="library" />
      <section className="pageHeader shell">
        <Badge>STUDENT LIBRARY</Badge>
        <h1>Your Classic Course access</h1>
        <p>Purchased videos stay available for their access window. When the timer ends, the class locks automatically.</p>
      </section>

      <section className="shell section sectionTopless">
        {videoPurchases.length === 0 ? (
          <div className="emptyState">
            <ShoppingBag size={32}/>
            <h2>No video purchases yet</h2>
            <p>Buy any Classic Course video to see the 5-day access experience here.</p>
            <Link className="btn btnPrimary" href="/">Browse videos</Link>
          </div>
        ) : (
          <div className="libraryGrid">
            {videoPurchases.map((p) => {
              const video = videos.find((v) => v.id === p.videoId);
              const left = remaining(p.expiresAt);
              return (
                <article className={`libraryCard ${left.expired ? "expired" : ""}`} key={p.id}>
                  <div className="libraryThumb">
                    {left.expired ? <LockKeyhole size={30}/> : <Play fill="currentColor" size={30}/>}
                  </div>
                  <div className="libraryBody">
                    <div className="courseMeta"><span>Classic Course</span><span>•</span><span>{video?.duration || "Video"}</span></div>
                    <h3>{p.title}</h3>
                    <div className={`accessPill ${left.expired ? "red" : ""}`}>
                      <Clock3 size={15}/> {left.text}
                    </div>
                    <small>Access ends {new Date(p.expiresAt).toLocaleString()}</small>
                    {left.expired ? (
                      <Link className="btn btnSmall btnOutline" href="/">Purchase again</Link>
                    ) : (
                      <button className="btn btnSmall btnPrimary" onClick={() => alert("Demo video player opened.")}>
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
              {livePurchases.map((p) => (
                <div className="simpleRow" key={p.id}>
                  <div><strong>{p.title}</strong><small>Paid ${p.price}</small></div>
                  <button className="btn btnSmall btnDark">Join Live</button>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
