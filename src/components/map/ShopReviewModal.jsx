import { useState, useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { getShopReviews, submitReview, deleteReview } from "../../services/reviewServices";
import { uploadFile } from "../../services/uploadServices";
import "../../styles/ShopReviewModal.css";

const MAX_IMAGES = 3;

function timeAgo(dateStr) {
  const diffMin = Math.floor((Date.now() - new Date(dateStr).getTime()) / 60000);
  if (diffMin < 1) return "Abhi abhi update hua";
  if (diffMin < 60) return `${diffMin} min pehle update hua`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr} ghante pehle update hua`;
  return `${Math.floor(diffHr / 24)} din pehle update hua`;
}

function StarPicker({ value, onChange, size = 26, disabled }) {
  return (
    <div className="srm-stars">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          className="srm-star-btn"
          style={{ fontSize: size, color: n <= value ? "#f59e0b" : "var(--border)" }}
          onClick={() => !disabled && onChange(n)}
          disabled={disabled}
          aria-label={`${n} star`}
        >
          ★
        </button>
      ))}
    </div>
  );
}

export default function ShopReviewModal({ shop, onClose }) {
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const shopId = shop._id || shop.id;

  const [reviews, setReviews] = useState([]);
  const [myReview, setMyReview] = useState(null);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [existingImages, setExistingImages] = useState([]);
  const [newImages, setNewImages] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  const fileInputRef = useRef(null);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getShopReviews(shopId);
        setReviews(data.reviews || []);
        setMyReview(data.myReview || null);
        if (data.myReview) {
          setRating(data.myReview.rating);
          setComment(data.myReview.comment || "");
          setExistingImages(data.myReview.images || []);
        }
      } catch (err) {
        toast.error("Reviews load nahi ho paayi");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [shopId]);

  const handleImageSelect = (e) => {
    const files = Array.from(e.target.files);
    const slots = MAX_IMAGES - existingImages.length - newImages.length;
    if (slots <= 0) { toast.error(`Max ${MAX_IMAGES} images allowed`); return; }

    const added = files.slice(0, slots).map((file) => ({
      id: crypto.randomUUID(),
      file,
      preview: URL.createObjectURL(file),
    }));
    setNewImages((prev) => [...prev, ...added]);
    e.target.value = "";
  };

  const removeNewImage = (id) => {
    setNewImages((prev) => {
      const img = prev.find((i) => i.id === id);
      if (img?.preview) URL.revokeObjectURL(img.preview);
      return prev.filter((i) => i.id !== id);
    });
  };

  const handleSubmit = async () => {
    if (rating === 0) { toast.error("Kam se kam 1 star do"); return; }

    setSubmitting(true);
    try {
      const uploadedUrls = [];
      for (const img of newImages) {
        const url = await uploadFile(img.file);
        uploadedUrls.push(url);
      }

      await submitReview(shopId, {
        rating,
        comment: comment.trim(),
        images: [...existingImages, ...uploadedUrls],
      });

      toast.success(myReview ? "Review update ho gayi!" : "Review submit ho gayi! 🎉");
      const data = await getShopReviews(shopId);
      setReviews(data.reviews || []);
      setMyReview(data.myReview || null);
      setNewImages([]);
    } catch (err) {
      toast.error(err.response?.data?.message || "Review submit nahi ho paayi");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Apni review delete karo?")) return;
    try {
      await deleteReview(myReview._id);
      setMyReview(null);
      setRating(0);
      setComment("");
      setExistingImages([]);
      toast.success("Review delete ho gayi");
      const data = await getShopReviews(shopId);
      setReviews(data.reviews || []);
    } catch {
      toast.error("Delete nahi ho paaya");
    }
  };

  return (
    <div className="srm-overlay" onClick={onClose}>
      <div className="srm-modal" onClick={(e) => e.stopPropagation()}>
        <div className="srm-header">
          <div>
            <h3>{shop.name}</h3>
            {shop.reviewCount > 0 ? (
              <p className="srm-subtitle">⭐ {shop.avgRating?.toFixed(1)} · {shop.reviewCount} reviews</p>
            ) : (
              <p className="srm-subtitle">Abhi koi review nahi hai</p>
            )}
          </div>
          <button className="srm-close" onClick={onClose}>×</button>
        </div>

        <div className="srm-body">
          {/* ✅ Photo gallery — shop ki saari images (owner ne jitni bhi daali hon) */}
          {(() => {
            const galleryImages = shop.images?.length ? shop.images : (shop.image ? [shop.image] : []);
            if (galleryImages.length === 0) return null;
            return (
              <div className="srm-gallery">
                <img src={galleryImages[galleryIndex]} alt={shop.name} className="srm-gallery-img" />
                {galleryImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="srm-gallery-arrow srm-gallery-prev"
                      onClick={() => setGalleryIndex((i) => (i - 1 + galleryImages.length) % galleryImages.length)}
                      aria-label="Previous photo"
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      className="srm-gallery-arrow srm-gallery-next"
                      onClick={() => setGalleryIndex((i) => (i + 1) % galleryImages.length)}
                      aria-label="Next photo"
                    >
                      ›
                    </button>
                    <div className="srm-gallery-dots">
                      {galleryImages.map((_, i) => (
                        <button
                          key={i}
                          type="button"
                          className={`srm-gallery-dot${i === galleryIndex ? " active" : ""}`}
                          onClick={() => setGalleryIndex(i)}
                          aria-label={`Photo ${i + 1}`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>
            );
          })()}

          {/* ✅ Owner ka status note */}
          {shop.statusNote ? (
            <div className="srm-status-card">
              <p className="srm-status-text">📌 {shop.statusNote}</p>
              {shop.statusNoteUpdatedAt && (
                <p className="srm-status-time">{timeAgo(shop.statusNoteUpdatedAt)}</p>
              )}
            </div>
          ) : null}

          {/* Review form */}
          {!user ? (
            <div className="srm-form-card">
              <p className="srm-hint">Review dene ke liye login karo</p>
              <button className="srm-login-btn" onClick={() => navigate("/login")}>
                Login Karo
              </button>
            </div>
          ) : (
            <div className="srm-form-card">
              <h4>{myReview ? "Apni review edit karo" : "Review do"}</h4>
              <StarPicker value={rating} onChange={setRating} disabled={submitting} />

              <textarea
                className="srm-textarea"
                placeholder="Kaisa experience raha? (optional)"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                maxLength={500}
                disabled={submitting}
              />

              {(existingImages.length + newImages.length) < MAX_IMAGES && !submitting && (
                <button className="srm-addphoto-btn" onClick={() => fileInputRef.current?.click()}>
                  📸 Photo Add Karo
                </button>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                multiple
                style={{ display: "none" }}
                onChange={handleImageSelect}
              />

              {(existingImages.length > 0 || newImages.length > 0) && (
                <div className="srm-thumbs">
                  {existingImages.map((url) => (
                    <img key={url} src={url} alt="review" className="srm-thumb" />
                  ))}
                  {newImages.map((img) => (
                    <div key={img.id} className="srm-thumb-wrap">
                      <img src={img.preview} alt="new" className="srm-thumb" />
                      {!submitting && (
                        <button className="srm-thumb-remove" onClick={() => removeNewImage(img.id)}>×</button>
                      )}
                    </div>
                  ))}
                </div>
              )}

              <button className="srm-submit-btn" onClick={handleSubmit} disabled={submitting}>
                {submitting ? "Submit ho raha hai…" : myReview ? "Update Karo" : "Submit Karo"}
              </button>

              {myReview && !submitting && (
                <button className="srm-delete-link" onClick={handleDelete}>
                  Apni review delete karo
                </button>
              )}
            </div>
          )}

          <h4 className="srm-section-title">Saari Reviews ({reviews.length})</h4>

          {loading ? (
            <p className="srm-hint">Load ho raha hai…</p>
          ) : reviews.length === 0 ? (
            <p className="srm-hint">Sabse pehle review dene wale bano!</p>
          ) : (
            reviews.map((r) => (
              <div key={r._id} className="srm-review-card">
                <div className="srm-review-header">
                  <span className="srm-review-user">{r.user?.name || "Anonymous"}</span>
                  <span className="srm-review-stars">
                    {"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}
                  </span>
                </div>
                {r.comment && <p className="srm-review-comment">{r.comment}</p>}
                {r.images?.length > 0 && (
                  <div className="srm-thumbs">
                    {r.images.map((url) => (
                      <img key={url} src={url} alt="review" className="srm-thumb" />
                    ))}
                  </div>
                )}
                <p className="srm-review-date">
                  {new Date(r.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
