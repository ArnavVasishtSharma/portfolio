import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { cardData } from '../../lib/utils';
import { PearlButton } from './PearlButton';

gsap.registerPlugin(ScrollTrigger);

function ExpandOverlay({ card, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: 'rgba(0,0,0,0.75)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '3rem',
        padding: '2rem',
        flexWrap: 'wrap',
      }}
    >
      <motion.div
        layoutId={`card-${card.id}`}
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 240,
          height: 320,
          borderRadius: 24,
          background: 'linear-gradient(145deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))',
          backdropFilter: 'blur(25px) saturate(180%)',
          border: '1px solid rgba(255,255,255,0.2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.5rem',
          textAlign: 'center',
          flexShrink: 0,
        }}
      >
        <h3 style={{ color: '#fff', fontSize: '1.2rem', fontWeight: 600 }}>{card.title}</h3>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, rotateY: 90, x: -30 }}
        animate={{ opacity: 1, rotateY: 0, x: 0 }}
        exit={{ opacity: 0, rotateY: 90, x: -30 }}
        transition={{ type: 'spring', stiffness: 260, damping: 28 }}
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'relative',
          width: 420,
          maxWidth: '90vw',
          minHeight: 340,
          borderRadius: 24,
          transformStyle: 'preserve-3d',
          background: 'linear-gradient(145deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03))',
          backdropFilter: 'blur(25px) saturate(180%)',
          border: `1px solid ${card.color.replace('0.8', '0.35')}`,
          boxShadow: '0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.2)',
          padding: '2.5rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          color: '#fff',
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: 16,
            right: 16,
            background: 'none',
            border: 'none',
            color: 'rgba(255,255,255,0.6)',
            cursor: 'pointer',
            padding: 4,
          }}
          aria-label="Close"
        >
          <X size={20} />
        </button>

        <span
          style={{
            fontSize: '0.7rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: card.color.replace('0.8', '1'),
            fontFamily: 'monospace',
            marginBottom: '0.75rem',
          }}
        >
          Project detail
        </span>
        <h3 style={{ fontSize: 'clamp(1.4rem, 2.6vw, 2rem)', fontWeight: 600, marginBottom: '1rem' }}>
          {card.title}
        </h3>
        <p style={{ fontSize: '0.95rem', lineHeight: 1.7, color: 'rgba(255,255,255,0.75)', marginBottom: '1.75rem' }}>
          {card.description}
        </p>

        {card.href ? (
          <div style={{ transform: 'scale(0.7)', transformOrigin: 'left center' }}>
            <PearlButton label="Code" onClick={() => window.open(card.href, '_blank', 'noreferrer')} />
          </div>
        ) : (
          <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', fontFamily: 'monospace' }}>
            No public repository yet
          </span>
        )}
      </motion.div>
    </motion.div>
  );
}

const Card = ({ card, index, totalCards, onExpand, scrollContainerRef }) => {
    const cardRef = useRef(null);
    const containerRef = useRef(null);

    useEffect(() => {
        const cardEl = cardRef.current;
        const container = containerRef.current;
        const scroller = scrollContainerRef?.current;
        if (!cardEl || !container) return;

        const targetScale = 1 - (totalCards - index) * 0.05;

        gsap.set(cardEl, {
            scale: 1,
            transformOrigin: "center top"
        });

        const trigger = ScrollTrigger.create({
            trigger: container,
            scroller: scroller || window,
            start: "top center",
            end: "bottom center",
            scrub: 1,
            onUpdate: (self) => {
                const progress = self.progress;
                const scale = gsap.utils.interpolate(1, targetScale, progress);

                gsap.set(cardEl, {
                    scale: Math.max(scale, targetScale),
                    transformOrigin: "center top"
                });
            }
        });

        return () => {
            trigger.kill();
        };
    }, [index, totalCards, scrollContainerRef]);

    return (
        <div
            ref={containerRef}
            style={{
                height: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'sticky',
                top: 0
            }}
        >
            <motion.div
                layoutId={`card-${card.id}`}
                onClick={() => onExpand(card.id)}
                style={{
                    position: 'relative',
                    width: '70vmin',
                    maxWidth: '560px',
                    height: '450px',
                    borderRadius: '24px',
                    isolation: 'isolate',
                    top: `calc(-5vh + ${index * 25}px)`,
                    cursor: 'pointer',
                }}
            >
                <div ref={cardRef} style={{ width: '100%', height: '100%', transformOrigin: 'center top' }}>
                    <div
                        style={{
                            position: 'absolute',
                            inset: '-3px',
                            borderRadius: '27px',
                            padding: '3px',
                            background: `conic-gradient(
                                from 0deg,
                                transparent 0deg,
                                ${card.color} 60deg,
                                ${card.color.replace('0.8', '0.6')} 120deg,
                                transparent 180deg,
                                ${card.color.replace('0.8', '0.4')} 240deg,
                                transparent 360deg
                            )`,
                            zIndex: -1
                        }}
                    />

                    <div style={{
                        position: 'relative',
                        width: '100%',
                        height: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRadius: '24px',
                        background: `
                            linear-gradient(145deg, 
                                rgba(255, 255, 255, 0.1), 
                                rgba(255, 255, 255, 0.05)
                            )
                        `,
                        backdropFilter: 'blur(25px) saturate(180%)',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        boxShadow: `
                            0 8px 32px rgba(0, 0, 0, 0.3),
                            0 2px 8px rgba(0, 0, 0, 0.2),
                            inset 0 1px 0 rgba(255, 255, 255, 0.3),
                            inset 0 -1px 0 rgba(255, 255, 255, 0.1)
                        `,
                        overflow: 'hidden'
                    }}>
                        <div style={{
                            position: 'absolute', top: 0, left: 0, right: 0, height: '60%',
                            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.1) 50%, transparent 100%)',
                            pointerEvents: 'none', borderRadius: '24px 24px 0 0'
                        }} />
                        <div style={{
                            position: 'absolute', top: '10px', left: '10px', right: '10px', height: '2px',
                            background: 'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.6) 50%, transparent 100%)',
                            borderRadius: '1px', pointerEvents: 'none'
                        }} />
                        <div style={{
                            position: 'absolute', top: 0, left: 0, width: '2px', height: '100%',
                            background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.3) 0%, transparent 50%)',
                            borderRadius: '24px 0 0 24px', pointerEvents: 'none'
                        }} />
                        <div style={{
                            position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                            backgroundImage: `
                                radial-gradient(circle at 20% 30%, rgba(255,255,255,0.1) 1px, transparent 2px),
                                radial-gradient(circle at 80% 70%, rgba(255,255,255,0.08) 1px, transparent 2px),
                                radial-gradient(circle at 40% 80%, rgba(255,255,255,0.06) 1px, transparent 2px)
                            `,
                            backgroundSize: '30px 30px, 25px 25px, 35px 35px',
                            pointerEvents: 'none', borderRadius: '24px', opacity: 0.7
                        }} />

                        <h3 style={{
                            position: 'relative',
                            zIndex: 1,
                            fontSize: 'clamp(1.4rem, 2.8vw, 2rem)',
                            fontWeight: 600,
                            color: '#ffffff',
                            textAlign: 'center',
                            padding: '0 2rem',
                        }}>
                            {card.title}
                        </h3>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export const StackedCards = ({ scrollContainerRef }) => {
    const containerRef = useRef(null);
    const [expandedId, setExpandedId] = useState(null);
    const expandedCard = cardData.find((c) => c.id === expandedId) || null;

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        gsap.fromTo(container,
            { opacity: 0 },
            { opacity: 1, duration: 1.2, ease: "power2.out" }
        );
    }, []);

    useEffect(() => {
        if (!scrollContainerRef?.current) return;
        ScrollTrigger.refresh();
    }, [scrollContainerRef]);

    return (
        <main ref={containerRef} style={{ background: '#0a0a0a' }}>
            <section style={{ color: '#ffffff', width: '100%' }}>
                {cardData.map((card, index) => (
                    <Card
                        key={card.id}
                        card={card}
                        index={index}
                        totalCards={cardData.length}
                        onExpand={setExpandedId}
                        scrollContainerRef={scrollContainerRef}
                    />
                ))}
            </section>

            {typeof document !== 'undefined' &&
                createPortal(
                    <AnimatePresence>
                        {expandedCard && (
                            <ExpandOverlay card={expandedCard} onClose={() => setExpandedId(null)} />
                        )}
                    </AnimatePresence>,
                    document.body
                )}
        </main>
    );
};