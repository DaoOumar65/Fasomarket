import React, { useRef, useState } from 'react';
import './ImageUpload.css';

const ImageUpload = ({ images = [], onImagesChange, maxImages = 6, minImages = 1 }) => {
  const fileInputRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);
  const [errors, setErrors] = useState([]);

  const validateImages = (newImages) => {
    const newErrors = [];

    if (newImages.length < minImages) {
      newErrors.push(`Au moins ${minImages} image(s) requise(s)`);
    }

    if (newImages.length > maxImages) {
      newErrors.push(`Maximum ${maxImages} images autorisées`);
    }

    // Vérifier la taille des fichiers (max 5MB par image)
    newImages.forEach((image, index) => {
      if (image.file && image.file.size > 5 * 1024 * 1024) {
        newErrors.push(`L'image ${index + 1} dépasse 5MB`);
      }
    });

    setErrors(newErrors);
    return newErrors.length === 0;
  };

  const handleFileSelect = (files) => {
    const newImages = [...images];
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

    Array.from(files).forEach(file => {
      if (!allowedTypes.includes(file.type)) {
        setErrors(['Format d\'image non supporté. Utilisez JPG, PNG ou WebP']);
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const newImage = {
          id: Date.now() + Math.random(),
          url: e.target.result,
          file: file
        };

        newImages.push(newImage);

        if (validateImages(newImages)) {
          onImagesChange(newImages);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelect(files);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleClick = () => {
    if (images.length < maxImages) {
      fileInputRef.current?.click();
    }
  };

  const handleFileInputChange = (e) => {
    const files = e.target.files;
    if (files.length > 0) {
      handleFileSelect(files);
    }
    // Reset input value to allow re-uploading the same file
    e.target.value = '';
  };

  const removeImage = (imageId) => {
    const newImages = images.filter(img => img.id !== imageId);
    validateImages(newImages);
    onImagesChange(newImages);
  };

  const canAddMore = images.length < maxImages;

  return (
    <div className="image-upload">
      <div className="image-upload-header">
        <label className="form-label">
          Photos du produit <span className="required">*</span>
        </label>
        <span className="image-count">
          {images.length}/{maxImages} images
        </span>
      </div>

      <div className="images-grid">
        {/* Images existantes */}
        {images.map((image, index) => (
          <div key={image.id} className="image-item">
            <div className="image-container">
              <img
                src={image.url}
                alt={`Produit ${index + 1}`}
                className="uploaded-image"
              />
              {index === 0 && (
                <div className="main-image-badge">Principale</div>
              )}
              <button
                type="button"
                onClick={() => removeImage(image.id)}
                className="remove-image-btn"
                title="Supprimer l'image"
              >
                ×
              </button>
            </div>
          </div>
        ))}

        {/* Zone d'upload */}
        {canAddMore && (
          <div
            className={`upload-zone ${dragOver ? 'drag-over' : ''}`}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onClick={handleClick}
          >
            <div className="upload-content">
              <div className="upload-icon">📷</div>
              <div className="upload-text">
                <div className="upload-primary">
                  Cliquez pour ajouter
                </div>
                <div className="upload-secondary">
                  ou glissez-déposez vos images ici
                </div>
              </div>
              <div className="upload-hint">
                JPG, PNG, WebP • Max 5MB par image
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Messages de validation */}
      <div className="image-validation">
        {errors.map((error, index) => (
          <div key={index} className="validation-error">
            {error}
          </div>
        ))}

        {images.length >= minImages && images.length <= maxImages && errors.length === 0 && (
          <div className="validation-hint">
            Images validées ✓
          </div>
        )}
      </div>

      {/* Input caché pour la sélection de fichiers */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/jpeg,image/jpg,image/png,image/webp"
        onChange={handleFileInputChange}
        style={{ display: 'none' }}
      />
    </div>
  );
};

export default ImageUpload;
