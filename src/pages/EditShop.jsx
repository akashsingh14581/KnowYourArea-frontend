import { useState, useEffect, useRef } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { getShopById, updateShop } from "../services/shopServices";
import { fetchCategories } from "../services/categoryServices";
import { uploadFile } from "../services/uploadServices";

const MAX_IMAGES   = 4;
const MAX_SIZE_MB  = 5;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

/* ── Validator ── */
const validate = (form, existingImages, newImages) => {
  if (!form.name.trim())
    return "Shop name required hai";
  if (!/^[6-9]\d{9}$/.test(form.mobileNumber))
    return "Valid 10-digit Indian mobile number daalo";
  if (!form.category)
    return "Category select karo";
  if (!form.latitude || !form.longitude)
    return "Location zaroori hai 📍";
  if (existingImages.length + newImages.length === 0)
    return "Kam se kam ek image zaroori hai 🖼️";
  return null;
};

function EditShop() {
  const navigate = useNavigate();
  const { shopId } = useParams();

  const [form, setForm] = useState({
    name: "",
    shopType: "fixed",
    mobileNumber: "",
    latitude: "",
    longitude: "",
    category: "",
    tags: "",
  });

  const [loadingShop, setLoadingShop]         = useState(true);
  const [loadError, setLoadError]             = useState("");
  const [existingImages, setExistingImages]   = useState([]); // ✅ pehle se uploaded URLs
  const [newImages, setNewImages]             = useState([]); // ✅ nayi files
  const [categories, setCategories]           = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [loadingLocation, setLoadingLocation] = useState(false);
  const [submitting, setSubmitting]           = useState(false);
  const [uploadProgress, setUploadProgress]   = useState(0);
  const [submitted, setSubmitted]             = useState(false);

  const fileInputRef = useRef(null);

  /* Shop data load — pre-fill ke liye */
  useEffect(() => {
    const loadShop = async () => {
      try {
        const data = await getShopById(shopId);
        const shop = data.shop;
        setForm({
          name: shop.name || "",
          shopType: shop.shopType || "fixed",
          mobileNumber: shop.mobileNumber || "",
          latitude: shop.latitude ?? "",
          longitude: shop.longitude ?? "",
          category: shop.category?._id || shop.category || "",
          tags: (shop.tags || []).join(", "),
        });
        setExistingImages(shop.images?.length ? shop.images : (shop.image ? [shop.image] : []));
      } catch (err) {
        setLoadError(err.response?.data?.message || "Shop load nahi ho paayi");
      } finally {
        setLoadingShop(false);
      }
    };
    loadShop();
  }, [shopId]);

  /* Categories load */
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await fetchCategories(true); // ✅ sirf active categories
        setCategories(data.categories || []);
      } catch (err) {
        console.error("Categories load error:", err);
        setCategories([]);
      } finally {
        setLoadingCategories(false);
      }
    };
    loadCategories();
  }, []);

  /* Cleanup object URLs on unmount */
  useEffect(() => {
    return () => {
      newImages.forEach((img) => URL.revokeObjectURL(img.preview));
    };
  }, [newImages]);

  /* ── Update Location (permanent shift) ── */
  const getMyLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Aapka browser geolocation support nahi karta");
      return;
    }
    setLoadingLocation(true);

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setForm((prev) => ({
          ...prev,
          latitude: coords.latitude,
          longitude: coords.longitude,
        }));
        setLoadingLocation(false);
        toast.success("Location update ho gayi 📍");
      },
      () => {
        toast.error(
          "Location permission denied. Browser settings mein location allow karo."
        );
        setLoadingLocation(false);
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  /* ── Form Change ── */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  /* ── Image Select (naya add karna) ── */
  const handleImageSelect = (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    const slots = MAX_IMAGES - existingImages.length - newImages.length;
    if (slots <= 0) {
      toast.error(`Max ${MAX_IMAGES} images allowed hain`);
      e.target.value = "";
      return;
    }

    const invalidType = files.find((f) => !ALLOWED_TYPES.includes(f.type));
    if (invalidType) {
      toast.error("Sirf JPG, PNG, ya WebP images allowed hain");
      e.target.value = "";
      return;
    }

    const tooBig = files.find((f) => f.size > MAX_SIZE_MB * 1024 * 1024);
    if (tooBig) {
      toast.error(`Har image max ${MAX_SIZE_MB}MB honi chahiye`);
      e.target.value = "";
      return;
    }

    const added = files.slice(0, slots).map((file) => ({
      id: crypto.randomUUID(),
      file,
      preview: URL.createObjectURL(file),
    }));

    setNewImages((prev) => [...prev, ...added]);
    e.target.value = "";
  };

  const removeExistingImage = (url) => {
    setExistingImages((prev) => prev.filter((i) => i !== url));
  };

  const removeNewImage = (id) => {
    setNewImages((prev) => {
      const img = prev.find((i) => i.id === id);
      if (img?.preview) URL.revokeObjectURL(img.preview);
      return prev.filter((i) => i.id !== id);
    });
  };

  /* ── Submit ── */
  const handleSubmit = async (e) => {
    e.preventDefault();

    const err = validate(form, existingImages, newImages);
    if (err) { toast.error(err); return; }

    setSubmitting(true);
    setUploadProgress(0);

    try {
      // Step 1: Naye images upload karo (agar koi add ki hain)
      const uploadedUrls = [];
      for (let i = 0; i < newImages.length; i++) {
        const url = await uploadFile(newImages[i].file);
        uploadedUrls.push(url);
        setUploadProgress(Math.round(((i + 1) / (newImages.length || 1)) * 80));
      }

      const finalImages = [...existingImages, ...uploadedUrls];

      // Step 2: Shop update
      setUploadProgress(90);
      await updateShop(shopId, {
        name:         form.name.trim(),
        shopType:     form.shopType,
        mobileNumber: form.mobileNumber,
        latitude:     Number(form.latitude),
        longitude:    Number(form.longitude),
        category:     form.category || undefined,
        tags: form.tags
          ? form.tags.split(",").map((t) => t.trim().toLowerCase()).filter(Boolean)
          : [],
        image:  finalImages[0],
        images: finalImages,
      });

      setUploadProgress(100);
      setSubmitted(true);
      toast.success("Shop update ho gayi! 🎉");

      setTimeout(() => navigate("/dashboard"), 1500);
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || err.message || "Kuch galat hua, dobara try karo.");
    } finally {
      setSubmitting(false);
    }
  };

  const btnLabel = () => {
    if (submitted) return "✅ Update Ho Gaya! Redirect ho raha hai…";
    if (submitting && newImages.length > 0 && uploadProgress < 80)
      return `Images upload ho rahi hain… ${uploadProgress}%`;
    if (submitting) return "Shop update ho rahi hai…";
    return "💾 Save Changes";
  };

  if (loadingShop) {
    return (
      <div className="cs-page">
        <div className="cs-card" style={{ textAlign: "center", padding: 60 }}>
          Shop load ho rahi hai…
        </div>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="cs-page">
        <div className="cs-card" style={{ textAlign: "center", padding: 60 }}>
          <p style={{ marginBottom: 16 }}>⚠ {loadError}</p>
          <Link to="/dashboard" className="cs-submit-btn" style={{ textDecoration: "none", display: "inline-block" }}>
            Dashboard pe wapas jao
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cs-page">
      <div className="cs-orb cs-orb1" />
      <div className="cs-orb cs-orb2" />

      <form className="cs-card" onSubmit={handleSubmit} noValidate>
        <div className="cs-header">
          <div className="cs-header-icon">✏️</div>
          <div>
            <h2>Edit Shop</h2>
            <p>Shop details update karo</p>
          </div>
        </div>

        <div className="cs-divider" />

        <div className="cs-body">

          {/* Shop Name */}
          <div className="cs-field">
            <label className="cs-label">Shop Name</label>
            <div className="cs-input-wrap">
              <span className="cs-input-icon">🏪</span>
              <input
                type="text"
                name="name"
                placeholder="e.g. Sharma Kirana Store"
                value={form.name}
                onChange={handleChange}
                disabled={submitting}
                maxLength={100}
              />
            </div>
          </div>

          {/* Shop Type */}
          <div className="cs-field">
            <label className="cs-label">Shop Type</label>
            <div className="cs-type-row">
              <button
                type="button"
                className={`cs-type-btn${form.shopType === "fixed" ? " cs-type-active" : ""}`}
                onClick={() => setForm((p) => ({ ...p, shopType: "fixed" }))}
                disabled={submitting}
              >
                <div className="cs-type-emoji">🏠</div>
                <div className="cs-type-title">Fixed Shop</div>
                <div className="cs-type-sub">Ek permanent jagah pe hai</div>
              </button>
              <button
                type="button"
                className={`cs-type-btn${form.shopType === "mobile" ? " cs-type-active" : ""}`}
                onClick={() => setForm((p) => ({ ...p, shopType: "mobile" }))}
                disabled={submitting}
              >
                <div className="cs-type-emoji">🛺</div>
                <div className="cs-type-title">Mobile Vendor</div>
                <div className="cs-type-sub">Ghoomte hue bechte ho</div>
              </button>
            </div>
          </div>

          {/* Mobile */}
          <div className="cs-field">
            <label className="cs-label">Mobile Number</label>
            <div className="cs-input-wrap">
              <span className="cs-input-icon">📱</span>
              <input
                type="tel"
                name="mobileNumber"
                placeholder="e.g. 9876543210"
                value={form.mobileNumber}
                onChange={handleChange}
                disabled={submitting}
                maxLength={10}
              />
            </div>
          </div>

          {/* Category */}
          <div className="cs-field">
            <label className="cs-label">Category</label>
            <div className="cs-input-wrap cs-select-wrap">
              <span className="cs-input-icon">🗂️</span>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                disabled={loadingCategories || submitting}
              >
                <option value="">
                  {loadingCategories ? "Loading…" : "Select Category"}
                </option>
                {categories.map((cat) => (
                  <option key={cat._id} value={cat._id}>
                    {cat.icon} {cat.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Tags */}
          <div className="cs-field">
            <label className="cs-label">Tags (comma separated)</label>
            <div className="cs-input-wrap">
              <span className="cs-input-icon">🏷️</span>
              <input
                type="text"
                name="tags"
                placeholder="e.g. veg, organic, 24x7"
                value={form.tags}
                onChange={handleChange}
                disabled={submitting}
              />
            </div>
          </div>

          {/* Images */}
          <div className="cs-field">
            <label className="cs-label">
              Shop Images{" "}
              <span className="cs-img-counter">
                {existingImages.length + newImages.length}/{MAX_IMAGES}
              </span>
            </label>

            {existingImages.length + newImages.length < MAX_IMAGES && !submitting && (
              <button
                type="button"
                className="cs-upload-btn"
                onClick={() => fileInputRef.current?.click()}
              >
                <span>📸</span> Aur Add Karo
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
              <div className="cs-img-grid">
                {existingImages.map((url, index) => (
                  <div key={url} className="cs-img-thumb">
                    <img src={url} alt={`existing ${index + 1}`} />
                    {index === 0 && newImages.length === 0 && (
                      <div className="cs-img-main-badge">Cover</div>
                    )}
                    {!submitting && (
                      <button
                        type="button"
                        className="cs-img-remove"
                        onClick={() => removeExistingImage(url)}
                        title="Remove"
                      >
                        ×
                      </button>
                    )}
                  </div>
                ))}
                {newImages.map((img) => (
                  <div key={img.id} className="cs-img-thumb">
                    <img src={img.preview} alt="new upload" />
                    {submitting && (
                      <div className="cs-img-overlay">
                        <div className="cs-img-spinner" />
                      </div>
                    )}
                    {!submitting && (
                      <button
                        type="button"
                        className="cs-img-remove"
                        onClick={() => removeNewImage(img.id)}
                        title="Remove"
                      >
                        ×
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}

            <p className="cs-img-hint">
              Pehli image cover photo hogi · Max {MAX_SIZE_MB}MB · JPG/PNG/WebP
            </p>
          </div>

          {/* Location */}
          <div className="cs-field">
            <label className="cs-label">Location</label>
            <button
              type="button"
              className="cs-loc-btn"
              onClick={getMyLocation}
              disabled={loadingLocation || submitting}
            >
              {loadingLocation
                ? "Location mil rahi hai…"
                : "📍 Current Location Se Update Karo"}
            </button>

            {form.latitude && (
              <div className="cs-coords">
                <div className="cs-coord">
                  Latitude
                  <span>{Number(form.latitude).toFixed(6)}</span>
                </div>
                <div className="cs-coord">
                  Longitude
                  <span>{Number(form.longitude).toFixed(6)}</span>
                </div>
              </div>
            )}
            <p className="cs-img-hint" style={{ marginTop: 8 }}>
              Agar dukaan permanently doosri jagah shift ho gayi hai, to yahan se location update kar do.
            </p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className={`cs-submit-btn${submitted ? " cs-submitted" : ""}`}
            disabled={submitting || submitted}
          >
            {btnLabel()}
          </button>

          <Link to="/dashboard" className="cs-img-hint" style={{ display: "block", textAlign: "center", marginTop: 12 }}>
            ← Cancel, dashboard pe wapas jao
          </Link>

        </div>
      </form>
    </div>
  );
}

export default EditShop;
