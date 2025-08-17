import React, { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  getPhotographerById,
  getReviewsByPhotographerId,
  getPackagesByPhotographerId,
} from "../../api/api";
import { Images } from "../../constants/Images";
import PMButton from "../PMButton";
import Header from "../Header";
import ReviewCard from "../ReviewCard";
import "./PhotographerProfile.css";
import PackageCard from "../PackageCard/PackageCard";

const IconImg = ({ srcOrCmp, alt, className }) => {
  if (!srcOrCmp) return null;
  return typeof srcOrCmp === "string" ? (
    <img src={srcOrCmp} alt={alt || ""} className={className} />
  ) : (
    React.createElement(srcOrCmp, { className, "aria-label": alt })
  );
};

const PhotographerProfile = ({ photographer: photographerProp, onBack }) => {
  const { id: routeId } = useParams();
  const navigate = useNavigate();

  const [photographer, setPhotographer] = useState(photographerProp || null);
  const [loading, setLoading] = useState(!photographerProp);
  const [error, setError] = useState("");

  const [activeTab, setActiveTab] = useState("photos");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [catsOpen, setCatsOpen] = useState(false);

  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(false);
  const [reviewsError, setReviewsError] = useState("");
  const [page, setPage] = useState(1);
  const [hasMoreReviews, setHasMoreReviews] = useState(false);

  const [activeContainer, setActiveContainer] = useState("portfolio");

  // Package related states
  const [packages, setPackages] = useState([]);
  const [packagesLoading, setPackagesLoading] = useState(false);
  const [packagesError, setPackagesError] = useState("");
  const [selectedPackage, setSelectedPackage] = useState(null);

  const photographerId =
    photographerProp?.id || photographerProp?._id || routeId;

  useEffect(() => {
    let cancelled = false;

    const fetchPhotographer = async () => {
      if (photographerProp || !photographerId) return;
      try {
        setLoading(true);
        setError("");
        const response = await getPhotographerById(photographerId);
        if (cancelled) return;

        if (response.success) {
          const raw = response.data?.photographer || response.data || response;
          setPhotographer(raw);
        } else {
          setError(response.message || "Failed to fetch photographer.");
        }
      } catch {
        if (!cancelled) setError("Network error occurred.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchPhotographer();
    return () => {
      cancelled = true;
    };
  }, [photographerId, photographerProp]);

  // Fetch packages when package container becomes active
  useEffect(() => {
    let cancelled = false;

    const fetchPackages = async () => {
      if (activeContainer !== "package" || !photographerId) return;

      try {
        setPackagesLoading(true);
        setPackagesError("");
        setSelectedPackage(null);

        const response = await getPackagesByPhotographerId(photographerId);

        if (!cancelled) {
          if (response.success) {
            setPackages(response.data || []);
          } else {
            setPackagesError(response.message || "Failed to fetch packages");
          }
        }
      } catch (error) {
        if (!cancelled) {
          setPackagesError("Network error while fetching packages");
        }
      } finally {
        if (!cancelled) {
          setPackagesLoading(false);
        }
      }
    };

    fetchPackages();

    return () => {
      cancelled = true;
    };
  }, [activeContainer, photographerId]);

  const derivedCategories = useMemo(() => {
    const out = new Set();
    photographer?.work_list?.forEach((w) => {
      if (w?.work_type) out.add(w.work_type);
    });
    return Array.from(out);
  }, [photographer]);

  const categories = useMemo(() => {
    const base =
      Array.isArray(photographer?.categories) &&
      photographer.categories.length > 0
        ? photographer.categories
        : derivedCategories;
    return ["all", ...base];
  }, [photographer, derivedCategories]);

  const mediaItems = useMemo(() => {
    if (!photographer?.work_list || activeTab === "reviews") return [];
    return photographer.work_list
      .filter((w) =>
        activeTab === "photos"
          ? (w.photos?.length ?? 0) > 0
          : (w.videos?.length ?? 0) > 0
      )
      .filter(
        (w) => selectedCategory === "all" || w.work_type === selectedCategory
      )
      .flatMap((w) =>
        activeTab === "photos" ? w.photos || [] : w.videos || []
      );
  }, [photographer, activeTab, selectedCategory]);

  const formatDayMon = (iso) => {
    try {
      return new Date(iso).toLocaleDateString(undefined, {
        day: "2-digit",
        month: "short",
      });
    } catch {
      return "";
    }
  };

  const normalizeReview = (r) => ({
    id: r.id ?? r._id ?? `${r.reviewer.id}-${r.created_at}`,
    reviewerName: r.reviewer.name || "Anonymous",
    avatarUrl: r.reviewer.profile_image_url || Images?.DefaultAvatar,
    rating: Number(r.rating ?? 0),
    reviewText: r.comment ?? "",
    date: formatDayMon(r.created_at || r.updated_at),
  });

  useEffect(() => {
    let cancelled = false;

    const load = async (reset = false) => {
      if (!photographerId) return;
      try {
        setReviewsLoading(true);
        setReviewsError("");
        const res = await getReviewsByPhotographerId(photographerId, {
          page: reset ? 1 : page,
          limit: 12,
        });
        if (!res.success) {
          setReviewsError(res.message || "Failed to fetch reviews.");
          return;
        }
        const next = (res.data.reviews || []).map(normalizeReview);
        if (cancelled) return;

        setReviews((prev) => (reset ? next : [...prev, ...next]));
        setHasMoreReviews(Boolean(res.data?.meta?.total_pages > page));
        setPage((p) => (reset ? 2 : p + 1));
      } catch {
        if (!cancelled)
          setReviewsError("Network error while fetching reviews.");
      } finally {
        if (!cancelled) setReviewsLoading(false);
      }
    };

    if (activeTab === "reviews") load(true);
    return () => {
      cancelled = true;
    };
  }, [activeTab, photographerId, page]);

  const AvatarEl = () => {
    if (photographer?.profile_image_url) {
      return (
        <img
          src={photographer.profile_image_url}
          alt="Photographer"
          className="profile-card-avatar"
        />
      );
    }
    return (
      <IconImg
        srcOrCmp={Images?.Avatar}
        alt="Photographer"
        className="profile-card-avatar"
      />
    );
  };

  if (loading) {
    return (
      <div>
        <Header />
        <section className="profile-shell">
          <div className="photographer-profile-container">
            <div className="profile-card">
              <div className="ph-profile-loading">Loading…</div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <Header />
        <section className="profile-shell">
          <div className="photographer-profile-container">
            <div className="profile-card">
              <p className="ph-profile-error">{error}</p>
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (!photographer) {
    return (
      <div>
        <Header />
        <section className="profile-shell">
          <div className="photographer-profile-container">
            <div className="profile-card">
              <p className="ph-profile-error">No photographer found.</p>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div>
      <Header />

      <section className="profile-shell">
        <div className="photographer-profile-container">
          {/* Header Card */}
          <div className="profile-card">
            <AvatarEl />

            <h2 className="profile-card-name">
              {photographer.full_name || photographer.name || "Photographer"}
            </h2>

            <p className="profile-card-type"> Photographer</p>

            <div className="profile-card-rating">
              <IconImg
                srcOrCmp={Images?.Star}
                alt="star"
                className="star-icon"
              />
              <span className="rating-value">
                {Number(photographer?.average_rating ?? 0).toFixed(1)}
              </span>
              <span className="review-count">
                ({photographer?.total_reviews || 0} reviews)
              </span>
            </div>

            <div className="profile-card-buttons">
              <PMButton
                type={activeContainer === "portfolio" ? "filled" : "outlined"}
                leftIcon={
                  <IconImg
                    srcOrCmp={Images?.PortfolioIcon}
                    alt="portfolio"
                    className={`btn-icon ${
                      activeContainer === "portfolio" ? "btn-icon-active" : ""
                    }`}
                  />
                }
                onClick={() => setActiveContainer("portfolio")}
              >
                Portfolio
              </PMButton>

              <PMButton
                type={activeContainer === "package" ? "filled" : "outlined"}
                leftIcon={
                  <IconImg
                    srcOrCmp={Images?.PackageIcon}
                    alt="package"
                    className={`btn-icon ${
                      activeContainer === "package" ? "btn-icon-active" : ""
                    }`}
                  />
                }
                onClick={() => setActiveContainer("package")}
              >
                Package
              </PMButton>
            </div>
          </div>

          {/* Portfolio Container */}
          {activeContainer === "portfolio" && (
            <>
              {/* Tabs + Category */}
              <div className="media-tabs">
                <div className="tabs-left">
                  <button
                    type="button"
                    className={`tab ${activeTab === "photos" ? "active" : ""}`}
                    onClick={() => {
                      setActiveTab("photos");
                      setSelectedCategory("all");
                      setCatsOpen(false);
                    }}
                  >
                    <span className="tab-text">PHOTOS</span>
                    <span className="chev" />
                    <span className="underline" />
                  </button>

                  <button
                    type="button"
                    className={`tab ${activeTab === "videos" ? "active" : ""}`}
                    onClick={() => {
                      setActiveTab("videos");
                      setSelectedCategory("all");
                      setCatsOpen(false);
                    }}
                  >
                    <span className="tab-text">VIDEOS</span>
                    <span className="chev" />
                    <span className="underline" />
                  </button>

                  <button
                    type="button"
                    className={`tab ${activeTab === "reviews" ? "active" : ""}`}
                    onClick={() => {
                      setActiveTab("reviews");
                      setCatsOpen(false);
                    }}
                  >
                    <span className="tab-text">REVIEWS</span>
                    <span className="underline" />
                  </button>
                </div>

                {activeTab !== "reviews" && (
                  <div className="tabs-right">
                    <button
                      type="button"
                      className="category-toggle as-tab"
                      onClick={() => setCatsOpen((v) => !v)}
                      aria-expanded={catsOpen}
                    >
                      <span className="cat-text">CATEGORY TYPE</span>
                      <span className={`chev ${catsOpen ? "open" : ""}`} />
                    </button>

                    {catsOpen && (
                      <ul className="category-menu">
                        {categories.map((cat) => (
                          <li
                            key={cat}
                            className={`cat-item ${
                              cat === selectedCategory ? "selected" : ""
                            }`}
                            onClick={() => {
                              setSelectedCategory(cat);
                              setCatsOpen(false);
                            }}
                          >
                            {String(cat).replace(/_/g, " ")}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>

              {/* Tab Content */}
              {activeTab === "reviews" ? (
                <div className="reviews-section">
                  {reviewsLoading && reviews.length === 0 && (
                    <div className="ph-profile-loading">Loading reviews…</div>
                  )}

                  {reviewsError && (
                    <p className="ph-profile-error">{reviewsError}</p>
                  )}

                  {!reviewsLoading && !reviewsError && reviews.length === 0 && (
                    <div className="empty-reviews">No reviews yet.</div>
                  )}

                  {reviews.length > 0 && (
                    <>
                      <div className="reviews-grid">
                        {reviews.map((r) => (
                          <ReviewCard
                            key={r.id}
                            reviewerName={r.reviewerName}
                            reviewText={r.reviewText}
                            date={r.date}
                            rating={r.rating}
                            avatarUrl={r.avatarUrl}
                          />
                        ))}
                      </div>

                      {hasMoreReviews && (
                        <div className="reviews-actions">
                          <button
                            type="button"
                            className="load-more-reviews"
                            onClick={() => {
                              // Implement load more functionality if needed
                            }}
                            disabled={reviewsLoading}
                          >
                            {reviewsLoading ? "Loading…" : "Load more"}
                          </button>
                        </div>
                      )}
                    </>
                  )}
                </div>
              ) : (
                <div className="media-grid">
                  {mediaItems.length > 0 ? (
                    mediaItems.map((url, i) =>
                      activeTab === "photos" ? (
                        <img
                          key={i}
                          src={url}
                          alt="photo"
                          className="media-thumb"
                        />
                      ) : (
                        <video key={i} controls className="media-thumb">
                          <source src={url} type="video/mp4" />
                        </video>
                      )
                    )
                  ) : (
                    <p className="no-media-text">No {activeTab} available.</p>
                  )}
                </div>
              )}
            </>
          )}

          {/* Package Container */}
          {activeContainer === "package" && (
            <div className="package-container">
              {/* Package Tabs */}
              <div className="media-tabs">
                <div className="tabs-left">
                  <button type="button" className="tab active">
                    <span className="tab-text">CHOOSE PACKAGE</span>
                    <span className="underline" />
                  </button>
                </div>
              </div>

              {/* Package Cards Grid */}
              <div className="package-cards-grid">
                {packagesLoading && packages.length === 0 && (
                  <div className="ph-profile-loading">Loading packages...</div>
                )}

                {packagesError && (
                  <p className="ph-profile-error">{packagesError}</p>
                )}

                {!packagesLoading &&
                  !packagesError &&
                  packages.length === 0 && (
                    <p className="no-packages-text">No packages available.</p>
                  )}

                {packages.map((pkg) => (
                  <PackageCard
                    key={pkg.id || pkg._id}
                    packageData={pkg}
                    size="small"
                    isSelected={selectedPackage === (pkg.id || pkg._id)}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default PhotographerProfile;
