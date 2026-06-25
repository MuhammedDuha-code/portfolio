import { useState } from 'react';

export default function Contact() {
  // 1. ADIM: Form verilerini saklamak için tek bir state objesi kullanıyoruz
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  // Hata durumlarını saklayan state
  const [errors, setErrors] = useState({});
  // Formun başarıyla gönderilip gönderilmediğini tutan state
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Input alanlarındaki değişiklikleri tek bir fonksiyonla yakalıyoruz
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });

    // Kullanıcı yazmaya başladığında ilgili hatayı temizliyoruz
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  // Form doğrulama (Validation) işlemleri
  const validateForm = () => {
    let formErrors = {};
    if (!formData.name.trim()) {
      formErrors.name = "Lütfen isminizi giriniz.";
    }
    if (!formData.email.trim()) {
      formErrors.email = "Lütfen e-posta adresinizi giriniz.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      formErrors.email = "Geçersiz e-posta formatı.";
    }
    if (!formData.message.trim()) {
      formErrors.message = "Lütfen mesajınızı yazınız.";
    }
    return formErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // Sayfanın yeniden yüklenmesini engelliyoruz
    
    const formErrors = validateForm();
    if (Object.keys(formErrors).length === 0) {
      // Hata yoksa gönderim başarılı
      console.log("Form Verileri:", formData);
      setIsSubmitted(true);
      // Formu sıfırla
      setFormData({ name: '', email: '', message: '' });
    } else {
      setErrors(formErrors);
    }
  };

  return (
    <section id="contact" className="section">
      <h2 className="section-title">İletişime Geç</h2>
      <p className="section-subtitle">Staj fırsatları veya ortak projeler için benimle irtibata geçebilirsiniz</p>
      
      <div className="contact-container glass">
        {isSubmitted ? (
          <div className="success-message">
            <div className="success-icon">✓</div>
            <h3>Mesajınız Başarıyla İletildi!</h3>
            <p>En kısa sürede e-posta adresiniz üzerinden sizinle iletişime geçeceğim.</p>
            <button className="btn btn-primary" onClick={() => setIsSubmitted(false)}>
              Yeni Mesaj Gönder
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Adınız Soyadınız</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Örn. Ahmet Yılmaz"
                className={errors.name ? 'input-error' : ''}
              />
              {errors.name && <span className="error-text">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email">E-Posta Adresiniz</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="ahmet@example.com"
                className={errors.email ? 'input-error' : ''}
              />
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="message">Mesajınız</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Mesajınızı buraya yazınız..."
                rows="5"
                className={errors.message ? 'input-error' : ''}
              ></textarea>
              {errors.message && <span className="error-text">{errors.message}</span>}
            </div>

            <button type="submit" className="btn btn-primary w-full">
              Gönder
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
