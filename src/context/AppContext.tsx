import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, QuizResult, Order } from '../types';

interface AppContextType {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  quizResult: QuizResult | null;
  setQuizResult: (result: QuizResult) => void;
  orders: Order[];
  addOrder: (order: Order) => void;
  language: 'en' | 'ko';
  setLanguage: (lang: 'en' | 'ko') => void;
  t: (key: string) => string;
}

const TRANSLATIONS = {
  en: {
    shop: 'Shop',
    subscription: 'Subscription',
    curation: 'Curation',
    brewing: 'Brewing',
    tracking: 'Tracking',
    cart: 'Cart',
    hero_subtitle: 'Curated Specialty Coffee',
    hero_title: 'The Art of Slow Brewing',
    hero_cta: 'Explore Beans',
    hero_secondary: 'Find Your Taste',
    welcome_offer: 'Welcome Offer',
    off_first_order: '10% OFF YOUR FIRST ORDER',
    collection_title: 'The Collection',
    collection_subtitle: 'Small batch, ethically sourced.',
    roast_level: 'Roast',
    add_to_bag: 'Add to Bag',
    brewing_guide: 'Brewing Guide',
    community_notes: 'Community Notes',
    your_bag: 'Your Bag',
    empty_bag: 'Your bag is currently empty.',
    start_shopping: 'Start Shopping',
    summary: 'Summary',
    subtotal: 'Subtotal',
    shipping: 'Shipping',
    total: 'Total',
    checkout: 'Checkout',
    track_title: 'Track Your Archive',
    track_subtitle: 'Real-time roasting & delivery status',
    track_placeholder: 'Enter Order ID (e.g. #CA-1234)',
    track_button: 'Track',
    searching: 'Searching...',
    order_id: 'Order ID',
    status: 'Status',
    step_placed: 'Order Placed',
    step_roasting: 'Roasting',
    step_shipping: 'Shipping',
    step_delivered: 'Delivered',
    sub_title: 'Never Run Out',
    sub_subtitle: 'The Archive Subscription Service',
    sub_frequency: '01. Choose Frequency',
    sub_grind: '02. Grind Type',
    sub_plan: 'Your Archive Plan',
    sub_total_delivery: 'Total per delivery',
    sub_start: 'Start Subscription',
    quiz_step: 'Step',
    quiz_match: 'Your Perfect Match',
    quiz_recommend: 'The Archive Recommends',
    view_details: 'View Details',
    retake: 'Retake',
    lost_aroma: 'Lost in the Aroma?',
    return_home: 'Return to Home',
    footer_desc: "Dedicated to the pursuit of the perfect cup. We source, roast, and archive the world's most exceptional specialty coffees.",
    explore: 'Explore',
    support: 'Support',
    faq: 'FAQ',
    contact: 'Contact',
    privacy: 'Privacy Policy',
  },
  ko: {
    shop: '상점',
    subscription: '정기 구독',
    curation: '큐레이션',
    brewing: '브루잉 가이드',
    tracking: '배송 조회',
    cart: '장바구니',
    hero_subtitle: '엄선된 스페셜티 커피',
    hero_title: '슬로우 브루잉의 미학',
    hero_cta: '원두 둘러보기',
    hero_secondary: '나만의 취향 찾기',
    welcome_offer: '웰컴 혜택',
    off_first_order: '첫 구매 시 10% 할인',
    collection_title: '컬렉션',
    collection_subtitle: '소량 생산, 윤리적 소싱.',
    roast_level: '로스팅',
    add_to_bag: '장바구니 담기',
    brewing_guide: '브루잉 가이드',
    community_notes: '커뮤니티 노트',
    your_bag: '장바구니',
    empty_bag: '장바구니가 비어 있습니다.',
    start_shopping: '쇼핑 시작하기',
    summary: '주문 요약',
    subtotal: '소계',
    shipping: '배송비',
    total: '합계',
    checkout: '결제하기',
    track_title: '아카이브 추적',
    track_subtitle: '실시간 로스팅 및 배송 현황',
    track_placeholder: '주문 번호를 입력하세요 (예: #CA-1234)',
    track_button: '조회',
    searching: '조회 중...',
    order_id: '주문 번호',
    status: '상태',
    step_placed: '주문 완료',
    step_roasting: '로스팅 중',
    step_shipping: '배송 중',
    step_delivered: '배송 완료',
    sub_title: '끊기지 않는 즐거움',
    sub_subtitle: '아카이브 정기 구독 서비스',
    sub_frequency: '01. 배송 주기 선택',
    sub_grind: '02. 분쇄도 선택',
    sub_plan: '나의 구독 플랜',
    sub_total_delivery: '회당 결제 금액',
    sub_start: '구독 시작하기',
    quiz_step: '단계',
    quiz_match: '완벽한 매치',
    quiz_recommend: '아카이브의 추천',
    view_details: '상세 보기',
    retake: '다시 하기',
    lost_aroma: '커피 향을 잃으셨나요?',
    return_home: '홈으로 돌아가기',
    footer_desc: '완벽한 한 잔을 향한 집념. 세계에서 가장 뛰어난 스페셜티 커피를 소싱하고 로스팅하여 아카이브에 담습니다.',
    explore: '탐색',
    support: '고객 지원',
    faq: '자주 묻는 질문',
    contact: '문의하기',
    privacy: '개인정보 처리방침',
  },
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [quizResult, setQuizResultState] = useState<QuizResult | null>(() => {
    const saved = localStorage.getItem('quizResult');
    return saved ? JSON.parse(saved) : null;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('orders');
    return saved ? JSON.parse(saved) : [];
  });

  const [language, setLanguageState] = useState<'en' | 'ko'>(() => {
    const saved = localStorage.getItem('language');
    return (saved as 'en' | 'ko') || 'en';
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('quizResult', JSON.stringify(quizResult));
  }, [quizResult]);

  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const addToCart = (item: CartItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i));
      }
      return [...prev, item];
    });
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const clearCart = () => setCart([]);

  const setQuizResult = (result: QuizResult) => setQuizResultState(result);

  const addOrder = (order: Order) => setOrders((prev) => [order, ...prev]);

  const setLanguage = (lang: 'en' | 'ko') => setLanguageState(lang);

  const t = (key: string) => {
    return (TRANSLATIONS[language] as any)[key] || key;
  };

  return (
    <AppContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        quizResult,
        setQuizResult,
        orders,
        addOrder,
        language,
        setLanguage,
        t,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};
