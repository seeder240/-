import { useCallback, useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import { collection, deleteDoc, doc, onSnapshot, setDoc } from 'firebase/firestore';
import { AuthPanel } from './components/AuthPanel';
import { db, firebaseReady } from './lib/firebase';
import { Pet } from './data/pets';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PetCatalog } from './components/PetCatalog';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { AdoptionModal } from './components/AdoptionModal';
import { PetDetailModal } from './components/PetDetailModal';

export default function App() {
  const [adoptModalOpen, setAdoptModalOpen] = useState(false);
  const [adoptPet, setAdoptPet] = useState<Pet | null>(null);
  const [detailPet, setDetailPet] = useState<Pet | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const handleUserChange = useCallback((next: User | null) => setUser(next), []);
  useEffect(() => {
    if (!user || !firebaseReady) { setFavoriteIds([]); return; }
    return onSnapshot(collection(db, 'users', user.uid, 'favorites'), (snapshot) => setFavoriteIds(snapshot.docs.map((item) => item.id)));
  }, [user]);
  const toggleFavorite = async (pet: Pet) => {
    if (!user) { window.alert('Увійдіть через Google або GitHub, щоб зберігати улюбленців.'); return; }
    const favoriteRef = doc(db, 'users', user.uid, 'favorites', pet.id);
    if (favoriteIds.includes(pet.id)) await deleteDoc(favoriteRef);
    else await setDoc(favoriteRef, { petId: pet.id, name: pet.name, species: pet.species, image: pet.image, savedAt: new Date().toISOString() });
  };

  const handleOpenAdopt = (pet: Pet | null = null) => {
    setDetailPet(null);
    setAdoptPet(pet);
    setAdoptModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBFCF8] text-[#253A2A]">
      <Header onOpenAdopt={() => handleOpenAdopt(null)} />
      <div className="max-w-[1200px] w-full mx-auto px-5 sm:px-8 lg:px-12 py-3 flex justify-end"><AuthPanel onUserChange={handleUserChange} /></div>

      <main className="flex-1">
        <Hero onOpenAdopt={() => handleOpenAdopt(null)} />
        <PetCatalog
          onSelectPetForAdoption={(pet) => handleOpenAdopt(pet)}
          onOpenPetDetails={(pet) => setDetailPet(pet)}
          favoriteIds={favoriteIds}
          onToggleFavorite={toggleFavorite}
        />
        <AboutSection onOpenAdopt={() => handleOpenAdopt(null)} />
      </main>

      <Footer onOpenAdopt={() => handleOpenAdopt(null)} />

      <PetDetailModal
        pet={detailPet}
        onClose={() => setDetailPet(null)}
        onAdopt={(pet) => handleOpenAdopt(pet)}
      />

      <AdoptionModal
        isOpen={adoptModalOpen}
        initialPet={adoptPet}
        onClose={() => setAdoptModalOpen(false)}
      />
    </div>
  );
}
