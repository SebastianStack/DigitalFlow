import React, { useRef } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Services from '../components/Services';
import WhyUs from '../components/WhyUs';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import LiveChat from '../components/LiveChat';
import ElementInspector from '../components/ElementInspector';
import ScreenshotCapture from '../components/ScreenshotCapture';
import Watermark from '../components/Watermark';

const App = () => {
  const liveChatRef = useRef(null);

  const handleOpenChat = () => {
    if (liveChatRef.current && liveChatRef.current.openChat) {
      liveChatRef.current.openChat();
    }
  };

  return (
    <ElementInspector>
      <div className="font-sans">
        <Header />
        <Hero onOpenChat={handleOpenChat} />
        <Services />
        <WhyUs />
        <Contact />
        <Footer />
        <LiveChat ref={liveChatRef} />
        <ScreenshotCapture />
        <Watermark />
      </div>
    </ElementInspector>
  );
};

export default App;