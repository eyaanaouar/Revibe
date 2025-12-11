import React, { useState } from 'react';
import { Heart, Upload, Sparkles, User, ShoppingBag, Menu, X, Instagram, Facebook, Mail, Phone, MapPin, ChevronRight, Star, CheckCircle } from 'lucide-react';

const RevibePlatform = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [uploadedImages, setUploadedImages] = useState([]);
  const [orderForm, setOrderForm] = useState({
    name: '',
    email: '',
    phone: '',
    category: '',
    style: '',
    description: ''
  });

  const categories = [
    { id: 'baskets', name: 'Baskets', icon: '👟', price: 'À partir de 45€' },
    { id: 'vetements', name: 'Vêtements', icon: '👕', price: 'À partir de 60€' },
    { id: 'sacs', name: 'Sacs & Maroquinerie', icon: '👜', price: 'À partir de 50€' },
    { id: 'deco', name: 'Déco & Mobilier', icon: '🪑', price: 'Sur devis' }
  ];

  const styles = [
    { id: 'street', name: 'Street Art', desc: 'Graffiti, couleurs vives, style urbain' },
    { id: 'vintage', name: 'Vintage Rapiécé', desc: 'Patches, broderies, esprit rétro' },
    { id: 'minimal', name: 'Minimaliste', desc: 'Épuré, sobre, élégant' },
    { id: 'baroque', name: 'Baroque', desc: 'Broderies riches, détails luxueux' }
  ];

  const transformations = [
    {
      id: 1,
      before: '🟤',
      after: '🎨',
      title: 'Baskets Nike Air Max',
      artisan: 'Léa Martinez',
      style: 'Street Art',
      description: 'Transformation avec graffiti personnalisé et peinture acrylique'
    },
    {
      id: 2,
      before: '👕',
      after: '✨',
      title: 'Blouson en jean vintage',
      artisan: 'Thomas Dubois',
      style: 'Vintage Rapiécé',
      description: 'Patches brodés main et customisation dos'
    },
    {
      id: 3,
      before: '👜',
      after: '💫',
      title: 'Sac en cuir',
      artisan: 'Sarah Chen',
      style: 'Minimaliste',
      description: 'Réparation et ajout de détails dorés'
    }
  ];

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const newImages = files.map(file => URL.createObjectURL(file));
    setUploadedImages([...uploadedImages, ...newImages]);
  };

  const handleFormChange = (field, value) => {
    setOrderForm({ ...orderForm, [field]: value });
  };

  // Navigation
  const Navigation = () => (
    <nav className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setCurrentPage('home')}>
            <Sparkles className="h-8 w-8 text-purple-600" />
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Revibe
            </span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => setCurrentPage('home')} className="text-gray-700 hover:text-purple-600 transition">
              Accueil
            </button>
            <button onClick={() => setCurrentPage('transformations')} className="text-gray-700 hover:text-purple-600 transition">
              Transformations
            </button>
            <button onClick={() => setCurrentPage('process')} className="text-gray-700 hover:text-purple-600 transition">
              Le Processus
            </button>
            <button onClick={() => setCurrentPage('order')} className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-full hover:shadow-lg transition">
              Commander
            </button>
          </div>

          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 py-3 space-y-3">
            <button onClick={() => { setCurrentPage('home'); setMenuOpen(false); }} className="block w-full text-left text-gray-700">
              Accueil
            </button>
            <button onClick={() => { setCurrentPage('transformations'); setMenuOpen(false); }} className="block w-full text-left text-gray-700">
              Transformations
            </button>
            <button onClick={() => { setCurrentPage('process'); setMenuOpen(false); }} className="block w-full text-left text-gray-700">
              Le Processus
            </button>
            <button onClick={() => { setCurrentPage('order'); setMenuOpen(false); }} className="block w-full text-left bg-purple-600 text-white px-4 py-2 rounded-full">
              Commander
            </button>
          </div>
        </div>
      )}
    </nav>
  );

  // Page d'accueil
  const HomePage = () => (
    <div className="pt-16">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Ne jetez pas votre histoire,<br />
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              customisez-la
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            L'atelier qui transforme vos objets usés en pièces uniques à votre image
          </p>
          <button 
            onClick={() => setCurrentPage('order')}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transition transform hover:scale-105"
          >
            Commencer ma transformation
          </button>
        </div>
      </div>

      {/* Catégories */}
      <div className="max-w-7xl mx-auto py-16 px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Que souhaitez-vous transformer ?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map(cat => (
            <div key={cat.id} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition cursor-pointer transform hover:scale-105">
              <div className="text-6xl mb-4 text-center">{cat.icon}</div>
              <h3 className="text-xl font-bold text-center mb-2">{cat.name}</h3>
              <p className="text-purple-600 text-center font-semibold">{cat.price}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Le Concept */}
      <div className="bg-gray-50 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">L'Alchimie en 3 Étapes</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Upload className="text-purple-600" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">1. Partagez votre vision</h3>
              <p className="text-gray-600">
                Uploadez les photos de votre objet et décrivez votre style idéal
              </p>
            </div>
            <div className="text-center">
              <div className="bg-pink-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Sparkles className="text-pink-600" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">2. Magie artisanale</h3>
              <p className="text-gray-600">
                Nos artisans transforment votre objet selon votre brief créatif
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Heart className="text-blue-600" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">3. Révélation unique</h3>
              <p className="text-gray-600">
                Recevez votre pièce unique avec son histoire de transformation
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Final */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Prêt à donner une seconde vie à vos objets ?</h2>
          <button 
            onClick={() => setCurrentPage('order')}
            className="bg-white text-purple-600 px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transition"
          >
            Lancer ma transformation
          </button>
        </div>
      </div>
    </div>
  );

  // Page Transformations
  const TransformationsPage = () => (
    <div className="pt-16 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-12 px-4">
        <h1 className="text-4xl font-bold text-center mb-4">Nos Transformations</h1>
        <p className="text-center text-gray-600 mb-12">Découvrez les métamorphoses réalisées par nos artisans</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {transformations.map(item => (
            <div key={item.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition">
              <div className="flex items-center justify-center p-8 bg-gradient-to-br from-gray-100 to-gray-200">
                <div className="text-center">
                  <div className="text-8xl mb-4">{item.before}</div>
                  <ChevronRight className="mx-auto text-purple-600" size={32} />
                  <div className="text-8xl mt-4">{item.after}</div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <div className="flex items-center text-sm text-gray-600 mb-3">
                  <User size={16} className="mr-2" />
                  <span>Par {item.artisan}</span>
                </div>
                <div className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm inline-block mb-3">
                  {item.style}
                </div>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Page de Commande
  const OrderPage = () => (
    <div className="pt-16 min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto py-12 px-4">
        <h1 className="text-4xl font-bold text-center mb-4">Commencer ma Transformation</h1>
        <p className="text-center text-gray-600 mb-12">Remplissez le formulaire et uploadez les photos de votre objet</p>
        
        <div className="bg-white rounded-2xl shadow-lg p-8">
          {/* Étape 1: Informations */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-6 flex items-center">
              <div className="bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3 text-sm">1</div>
              Vos informations
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Nom complet"
                value={orderForm.name}
                onChange={(e) => handleFormChange('name', e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-600"
              />
              <input
                type="email"
                placeholder="Email"
                value={orderForm.email}
                onChange={(e) => handleFormChange('email', e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-600"
              />
              <input
                type="tel"
                placeholder="Téléphone"
                value={orderForm.phone}
                onChange={(e) => handleFormChange('phone', e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-600 md:col-span-2"
              />
            </div>
          </div>

          {/* Étape 2: Catégorie */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-6 flex items-center">
              <div className="bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3 text-sm">2</div>
              Catégorie d'objet
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => handleFormChange('category', cat.id)}
                  className={`p-4 rounded-xl border-2 transition ${
                    orderForm.category === cat.id
                      ? 'border-purple-600 bg-purple-50'
                      : 'border-gray-200 hover:border-purple-300'
                  }`}
                >
                  <div className="text-4xl mb-2">{cat.icon}</div>
                  <div className="text-sm font-semibold">{cat.name}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Étape 3: Style */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-6 flex items-center">
              <div className="bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3 text-sm">3</div>
              Choisissez votre style
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {styles.map(style => (
                <button
                  key={style.id}
                  onClick={() => handleFormChange('style', style.id)}
                  className={`p-4 rounded-xl border-2 text-left transition ${
                    orderForm.style === style.id
                      ? 'border-purple-600 bg-purple-50'
                      : 'border-gray-200 hover:border-purple-300'
                  }`}
                >
                  <div className="font-bold mb-1">{style.name}</div>
                  <div className="text-sm text-gray-600">{style.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Étape 4: Photos */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-6 flex items-center">
              <div className="bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3 text-sm">4</div>
              Uploadez vos photos
            </h2>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-purple-600 transition cursor-pointer">
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                id="file-upload"
              />
              <label htmlFor="file-upload" className="cursor-pointer">
                <Upload className="mx-auto text-gray-400 mb-4" size={48} />
                <p className="text-gray-600 mb-2">Cliquez pour uploader ou glissez-déposez</p>
                <p className="text-sm text-gray-400">PNG, JPG jusqu'à 10MB (plusieurs angles recommandés)</p>
              </label>
            </div>
            {uploadedImages.length > 0 && (
              <div className="grid grid-cols-3 md:grid-cols-5 gap-4 mt-4">
                {uploadedImages.map((img, idx) => (
                  <div key={idx} className="relative">
                    <img src={img} alt={`Upload ${idx}`} className="w-full h-24 object-cover rounded-lg" />
                    <CheckCircle className="absolute top-1 right-1 text-green-500 bg-white rounded-full" size={20} />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Étape 5: Brief créatif */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-6 flex items-center">
              <div className="bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3 text-sm">5</div>
              Votre vision créative
            </h2>
            <textarea
              placeholder="Décrivez votre idée : couleurs souhaitées, motifs, éléments à ajouter, histoire à raconter..."
              value={orderForm.description}
              onChange={(e) => handleFormChange('description', e.target.value)}
              rows={6}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-600"
            />
          </div>

          <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-full text-lg font-semibold hover:shadow-xl transition">
            Envoyer ma demande de transformation
          </button>
        </div>
      </div>
    </div>
  );

  // Footer
  const Footer = () => (
    <footer className="bg-gray-900 text-white py-12 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <Sparkles className="h-6 w-6 text-purple-400" />
            <span className="text-xl font-bold">Revibe</span>
          </div>
          <p className="text-gray-400 text-sm">
            Transformez vos objets usés en pièces uniques
          </p>
        </div>
        <div>
          <h3 className="font-bold mb-4">Liens rapides</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li><button onClick={() => setCurrentPage('home')}>Accueil</button></li>
            <li><button onClick={() => setCurrentPage('transformations')}>Transformations</button></li>
            <li><button onClick={() => setCurrentPage('order')}>Commander</button></li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold mb-4">Contact</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li className="flex items-center"><Mail size={16} className="mr-2" /> contact@revibe.com</li>
            <li className="flex items-center"><Phone size={16} className="mr-2" /> +33 1 23 45 67 89</li>
            <li className="flex items-center"><MapPin size={16} className="mr-2" /> Paris, France</li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold mb-4">Suivez-nous</h3>
          <div className="flex space-x-4">
            <Instagram className="text-gray-400 hover:text-white cursor-pointer transition" />
            <Facebook className="text-gray-400 hover:text-white cursor-pointer transition" />
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-gray-800 text-center text-gray-400 text-sm">
        © 2025 Revibe. Tous droits réservés.
      </div>
    </footer>
  );

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      {currentPage === 'home' && <HomePage />}
      {currentPage === 'transformations' && <TransformationsPage />}
      {currentPage === 'order' && <OrderPage />}
      <Footer />
    </div>
  );
};

export default RevibePlatform;