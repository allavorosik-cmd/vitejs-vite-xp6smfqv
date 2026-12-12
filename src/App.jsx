import React, { useState, useEffect, useMemo } from 'react';
import {
  ADMIN_EMAIL,
  TRANSLATIONS,
  INITIAL_USERS,
  INITIAL_BOOKS,
  INITIAL_CLUB,
} from './data/mockData';
import Navbar from './components/Navbar';
import AuthModal from './components/AuthModal';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import ChatPage from './pages/ChatPage';
import ClubPage from './pages/ClubPage';
import ProfilePage from './pages/ProfilePage';
import AdminPage from './pages/AdminPage';

export default function App() {
  const [lang, setLang] = useState(
    () => localStorage.getItem('bl_lang') || 'uk'
  );
  const t = TRANSLATIONS[lang];

  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('bl_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('bl_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [selectedCity, setSelectedCity] = useState(() => {
    const savedUser = localStorage.getItem('bl_current_user');
    if (savedUser) return JSON.parse(savedUser).city;
    return localStorage.getItem('bl_city') || 'Львів';
  });

  const [books, setBooks] = useState(() => {
    const saved = localStorage.getItem('bl_books');
    return saved ? JSON.parse(saved) : INITIAL_BOOKS;
  });

  const [chats, setChats] = useState(() => {
    const saved = localStorage.getItem('bl_chats');
    return saved ? JSON.parse(saved) : [];
  });

  const [clubBooks, setClubBooks] = useState(() => {
    const saved = localStorage.getItem('bl_club');
    return saved ? JSON.parse(saved) : INITIAL_CLUB;
  });

  const [activeTab, setActiveTab] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [dealFilter, setDealFilter] = useState('all');
  const [genreFilter, setGenreFilter] = useState('all');
  const [activeChatId, setActiveChatId] = useState(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const isAdmin =
    currentUser &&
    currentUser.email.toLowerCase() === ADMIN_EMAIL.toLowerCase();

  useEffect(() => {
    localStorage.setItem('bl_lang', lang);
  }, [lang]);
  useEffect(() => {
    localStorage.setItem('bl_users', JSON.stringify(users));
  }, [users]);
  useEffect(() => {
    localStorage.setItem('bl_books', JSON.stringify(books));
  }, [books]);
  useEffect(() => {
    localStorage.setItem('bl_chats', JSON.stringify(chats));
  }, [chats]);
  useEffect(() => {
    localStorage.setItem('bl_club', JSON.stringify(clubBooks));
  }, [clubBooks]);
  useEffect(() => {
    localStorage.setItem('bl_city', selectedCity);
  }, [selectedCity]);
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('bl_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('bl_current_user');
    }
  }, [currentUser]);

  const handleAuth = ({ mode, name, email, pass, city }) => {
    const emailClean = email.trim().toLowerCase();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailClean);
    if (!emailValid || pass.length < 6) return false;

    if (mode === 'login') {
      const found = users.find((u) => u.email.toLowerCase() === emailClean && u.password === pass);
      if (!found) {
        if (emailClean === ADMIN_EMAIL.toLowerCase() && pass.length >= 6) {
          const adminObj = { id: 'admin-1', name: 'Alla (Admin)', email: ADMIN_EMAIL, password: pass, city, role: 'admin' };
          setUsers((prev) => [...prev, adminObj]);
          setCurrentUser(adminObj);
          setSelectedCity(adminObj.city);
          setAuthModalOpen(false);
          return true;
        }
        return false;
      }
      setCurrentUser(found);
      setSelectedCity(found.city);
      setAuthModalOpen(false);
      return true;
    } else {
      if (name.trim().length < 2) return false;
      const existing = users.find((u) => u.email.toLowerCase() === emailClean);
      if (existing) {
        return false;
      }
      const newUser = {
        id: 'u-' + Date.now(),
        name: name.trim(),
        email: emailClean,
        password: pass,
        city,
        role: emailClean === ADMIN_EMAIL.toLowerCase() ? 'admin' : 'user',
      };
      setUsers((prev) => [...prev, newUser]);
      setCurrentUser(newUser);
      setSelectedCity(city);
      setAuthModalOpen(false);
      return true;
    }
  };

  const handleCityChange = (city) => {
    setSelectedCity(city);
    if (currentUser) {
      const updated = { ...currentUser, city };
      setCurrentUser(updated);
      setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
    }
  };

  const handleAddBook = ({
    title,
    author,
    genre,
    district,
    type,
    wantInReturn,
    price,
    coverTheme,
  }) => {
    const created = {
      id: 'b-' + Date.now(),
      title: title.trim(),
      author: author.trim(),
      genre,
      city: selectedCity,
      district: district.trim() || 'Центр міста',
      condition: 'Дуже добрий стан',
      type,
      wantInReturn:
        type === 'swap' ? wantInReturn.trim() || 'Розгляну пропозиції' : '',
      price: type === 'sell' ? price.trim() || '150 грн' : '',
      ownerId: currentUser.id,
      ownerName: currentUser.name,
      coverTheme,
      x: Math.floor(22 + Math.random() * 56),
      y: Math.floor(24 + Math.random() * 52),
    };
    setBooks((prev) => [created, ...prev]);
  };

  const handleStartChat = (book) => {
    if (!currentUser) {
      setAuthModalOpen(true);
      return;
    }
    const existingChat = chats.find(
      (c) => c.bookId === book.id && c.buyerId === currentUser.id
    );
    if (existingChat) {
      setActiveChatId(existingChat.id);
      setActiveTab('chat');
      return;
    }
    const firstMsg =
      book.type === 'swap'
        ? lang === 'uk'
          ? `Привіт! Хочу обмінятися на вашу книгу «${book.title}».`
          : `Hi! I would like to swap for your book "${book.title}".`
        : lang === 'uk'
        ? `Привіт! Чи актуальний продаж книги «${book.title}» (${book.price})?`
        : `Hi! Is "${book.title}" (${book.price}) still available?`;

    const newChat = {
      id: 'ch-' + Date.now(),
      bookId: book.id,
      bookTitle: book.title,
      bookAuthor: book.author,
      bookType: book.type,
      bookWant: book.wantInReturn,
      bookPrice: book.price,
      coverTheme: book.coverTheme,
      ownerName: book.ownerName,
      buyerId: currentUser.id,
      confirmed: false,
      messages: [
        { id: 'm1', sender: 'me', text: firstMsg, time: 'Щойно' },
        {
          id: 'm2',
          sender: 'other',
          text:
            lang === 'uk'
              ? `Вітаю! Так, книга «${book.title}» в наявності в районі ${book.district}. Коли зручно зустрітися?`
              : `Hello! Yes, "${book.title}" is available around ${book.district}. When would you like to meet?`,
          time: 'Щойно',
        },
      ],
    };
    setChats((prev) => [newChat, ...prev]);
    setActiveChatId(newChat.id);
    setActiveTab('chat');
  };

  const handleSendMessage = (chatId, text) => {
    setChats((prev) =>
      prev.map((ch) =>
        ch.id !== chatId
          ? ch
          : {
              ...ch,
              messages: [
                ...ch.messages,
                { id: 'm-' + Date.now(), sender: 'me', text, time: 'Зараз' },
                {
                  id: 'm-auto-' + Date.now(),
                  sender: 'other',
                  text:
                    lang === 'uk'
                      ? 'Чудово, домовились! Натисніть «Підтвердити обмін» зверху, щоб зафіксувати угоду.'
                      : 'Sounds great! Click "Confirm swap" above to lock in the deal.',
                  time: 'Зараз',
                },
              ],
            }
      )
    );
  };

  const handleConfirmDeal = (chatId) => {
    setChats((prev) =>
      prev.map((ch) =>
        ch.id !== chatId
          ? ch
          : {
              ...ch,
              confirmed: true,
              messages: [
                ...ch.messages,
                {
                  id: 'sys-' + Date.now(),
                  sender: 'system',
                  text: t.dealConfirmedBadge,
                  time: 'Зараз',
                },
              ],
            }
      )
    );
  };

  const handlePostReview = (clubBookId, text, rating) => {
    if (!currentUser) {
      setAuthModalOpen(true);
      return;
    }
    setClubBooks((prev) =>
      prev.map((cb) =>
        cb.id !== clubBookId
          ? cb
          : {
              ...cb,
              reviews: [
                {
                  id: 'rev-' + Date.now(),
                  userName: currentUser.name,
                  rating,
                  text,
                  date: 'Щойно',
                },
                ...cb.reviews,
              ],
            }
      )
    );
  };

  const cityBooks = useMemo(
    () => books.filter((b) => b.city === selectedCity),
    [books, selectedCity]
  );

  const filteredCatalogBooks = useMemo(() => {
    return books.filter((b) => {
      const matchCity = b.city === selectedCity;
      const matchDeal = dealFilter === 'all' || b.type === dealFilter;
      const matchGenre = genreFilter === 'all' || b.genre === genreFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q);
      return matchCity && matchDeal && matchGenre && matchSearch;
    });
  }, [books, selectedCity, dealFilter, genreFilter, searchQuery]);
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        t={t}
        lang={lang}
        setLang={setLang}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        selectedCity={selectedCity}
        onCityChange={handleCityChange}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        currentUser={currentUser}
        isAdmin={isAdmin}
        onOpenAuth={() => setAuthModalOpen(true)}
        onLogout={() => {
          setCurrentUser(null);
          if (activeTab === 'admin' || activeTab === 'profile')
            setActiveTab('home');
        }}
        cityBooksCount={cityBooks.length}
        chatsCount={chats.length}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6 sm:py-8">
        {activeTab === 'home' && (
          <HomePage
            t={t}
            lang={lang}
            selectedCity={selectedCity}
            cityBooks={cityBooks}
            allBooks={books}
            currentUser={currentUser}
            isAdmin={isAdmin}
            setActiveTab={setActiveTab}
            setDealFilter={setDealFilter}
            onOpenAuth={() => setAuthModalOpen(true)}
            onStartChat={handleStartChat}
            onDeleteBook={(id) =>
              setBooks((prev) => prev.filter((b) => b.id !== id))
            }
          />
        )}

        {activeTab === 'catalog' && (
          <CatalogPage
            t={t}
            lang={lang}
            selectedCity={selectedCity}
            books={filteredCatalogBooks}
            dealFilter={dealFilter}
            setDealFilter={setDealFilter}
            genreFilter={genreFilter}
            setGenreFilter={setGenreFilter}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            currentUser={currentUser}
            isAdmin={isAdmin}
            onStartChat={handleStartChat}
            onDeleteBook={(id) =>
              setBooks((prev) => prev.filter((b) => b.id !== id))
            }
          />
        )}

        {activeTab === 'chat' && (
          <ChatPage
            t={t}
            lang={lang}
            chats={chats}
            activeChatId={activeChatId}
            setActiveChatId={setActiveChatId}
            onSendMessage={handleSendMessage}
            onConfirmDeal={handleConfirmDeal}
          />
        )}

        {activeTab === 'club' && (
          <ClubPage
            t={t}
            clubBooks={clubBooks}
            isAdmin={isAdmin}
            onPostReview={handlePostReview}
            onDeleteReview={(cbId, revId) =>
              setClubBooks((prev) =>
                prev.map((cb) =>
                  cb.id !== cbId
                    ? cb
                    : {
                        ...cb,
                        reviews: cb.reviews.filter((r) => r.id !== revId),
                      }
                )
              )
            }
          />
        )}

        {activeTab === 'profile' && (
          <ProfilePage
            t={t}
            currentUser={currentUser}
            isAdmin={isAdmin}
            selectedCity={selectedCity}
            onCityChange={handleCityChange}
            userBooks={
              currentUser
                ? books.filter((b) => b.ownerId === currentUser.id)
                : []
            }
            onOpenAuth={() => setAuthModalOpen(true)}
            onAddBook={handleAddBook}
            onDeleteBook={(id) =>
              setBooks((prev) => prev.filter((b) => b.id !== id))
            }
          />
        )}

        {activeTab === 'admin' && isAdmin && (
          <AdminPage
            t={t}
            users={users}
            books={books}
            onDeleteUser={(id) =>
              setUsers((prev) => prev.filter((u) => u.id !== id))
            }
            onDeleteBook={(id) =>
              setBooks((prev) => prev.filter((b) => b.id !== id))
            }
          />
        )}
      </main>

      <AuthModal
        t={t}
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onAuth={handleAuth}
      />
    </div>
  );
}
