"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import {
  House,
  ShoppingBag,
  Plus,
  ChatCircle,
  Heart,
  BookmarkSimple,
  ShareNetwork,
  MusicNote,
  MagnifyingGlass,
  SlidersHorizontal,
  Play,
  Pause,
} from "@phosphor-icons/react";
import { posts, exploreData } from "@/data/mockData";
import type { Post, ExploreItem } from "@/data/mockData";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatCount(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(/\.0$/, "") + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1).replace(/\.0$/, "") + "K";
  return String(n);
}

// ─── Loading Screen ───────────────────────────────────────────────────────────

function LoadingScreen() {
  return (
    // fix-loading-bg: #000000
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black">
      <div className="flex items-center gap-3">
        <svg
          width="50"
          height="51"
          viewBox="0 0 50 51"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect x="24.8322" y="0" width="25.1678" height="50.3356" fill="white" />
          <rect x="0.5" y="0.5" width="24.1678" height="49.3356" fill="black" stroke="white" />
          <path
            d="M24.4966 6.04028C35.6163 6.04028 44.6302 15.0544 44.6304 26.1741C44.6304 37.2939 35.6165 46.3088 24.4966 46.3088V6.04028Z"
            fill="black"
          />
          <path
            d="M24.4966 6.04028C13.377 6.04029 4.36309 15.0544 4.36285 26.1741C4.36285 37.2939 13.3768 46.3088 24.4966 46.3088V6.04028Z"
            fill="white"
          />
          <path d="M28.856 28.6918H24.4966V21.141L28.856 28.6918Z" fill="white" />
          <path d="M24.4969 28.6918H20.1375L24.4969 21.141V28.6918Z" fill="black" />
        </svg>
        <span className="font-alliance text-[42px] font-normal leading-none tracking-[-0.02em] text-white">
          SoMe
        </span>
      </div>
    </div>
  );
}

// ─── Top Nav ──────────────────────────────────────────────────────────────────

interface TopNavProps {
  activeTab: string;
  setActiveTab: (t: string) => void;
  overlay?: boolean;
}

function TopNav({ activeTab, setActiveTab, overlay = false }: TopNavProps) {
  const isFyp = activeTab === "fyp";
  return (
    <div
      className={[
        overlay ? "absolute top-0 left-0" : "relative shrink-0",
        "z-20 flex h-[86px] w-full items-center px-[14px]",
        isFyp ? "bg-transparent" : "bg-black",
      ].join(" ")}
    >
      <div className="mx-auto flex items-center">
        <button
          onClick={() => setActiveTab("explore")}
          className={`font-alliance text-[20px] leading-none transition-colors ${
            !isFyp ? "font-bold text-white" : "font-normal text-[#909090]"
          }`}
        >
          Explore
        </button>
        <div className="mx-[10px] h-[20px] w-px bg-[#A9A9A9]" />
        <button
          onClick={() => setActiveTab("fyp")}
          className={`font-alliance text-[20px] leading-none transition-colors ${
            isFyp ? "font-bold text-white" : "font-normal text-[#909090]"
          }`}
        >
          For You
        </button>
      </div>
      {isFyp && (
        <button className="absolute right-[14px] top-1/2 -translate-y-1/2">
          <MagnifyingGlass size={20} color="white" weight="regular" />
        </button>
      )}
    </div>
  );
}

// ─── Bottom Nav ───────────────────────────────────────────────────────────────

interface BottomNavProps {
  activeTab: string;
  setActiveTab: (t: string) => void;
  overlay?: boolean;
  navHidden?: boolean;
}

function BottomNav({
  activeTab,
  setActiveTab,
  overlay = false,
  navHidden = false,
}: BottomNavProps) {
  const iconItems = [
    { id: "fyp", Icon: House },
    { id: "bag", Icon: ShoppingBag },
    { id: "post", Icon: Plus },
    { id: "chat", Icon: ChatCircle },
  ];

  const isHomeActive = activeTab === "fyp" || activeTab === "explore";

  return (
    <div
      className={[
        overlay ? "absolute bottom-0 left-0" : "relative shrink-0",
        "z-20 flex h-[75px] w-full items-center bg-black px-[30px]",
        // fix-nav-hide: smooth slide on Explore page
        "transition-transform duration-300",
        navHidden ? "translate-y-full" : "translate-y-0",
      ].join(" ")}
    >
      <div className="flex w-full items-center justify-between">
        {iconItems.map(({ id, Icon }) => {
          const active = id === "fyp" ? isHomeActive : activeTab === id;
          return (
            <button
              key={id}
              onClick={() => setActiveTab(id === "fyp" ? "fyp" : id)}
              aria-label={id}
              className="flex items-center justify-center"
            >
              <Icon
                size={24}
                weight={active ? "fill" : "regular"}
                color={active ? "white" : "#909090"}
              />
            </button>
          );
        })}
        {/* Circular profile picture */}
        <button
          onClick={() => setActiveTab("profile")}
          aria-label="Profile"
          className="flex items-center justify-center"
        >
          <div
            className={`h-[28px] w-[28px] overflow-hidden rounded-full border ${
              activeTab === "profile" ? "border-white" : "border-white/30"
            }`}
          >
            <Image
              src="/profile-picture.JPG"
              alt="Profile"
              width={28}
              height={28}
              className="h-full w-full object-cover"
              unoptimized
            />
          </div>
        </button>
      </div>
    </div>
  );
}

// ─── FYP Card ─────────────────────────────────────────────────────────────────

interface FYPCardProps {
  post: Post;
  isActive: boolean;
  isPlaying: boolean;
  audioProgress: number;
  showProgressBar: boolean;
  onTapToggle: () => void;
}

function FYPCard({
  post,
  isActive,
  isPlaying,
  audioProgress,
  showProgressBar,
  onTapToggle,
}: FYPCardProps) {
  // Swipeable: direct DOM manipulation for 60fps drag
  const sliderRef = useRef<HTMLDivElement>(null);
  const swipeContainerRef = useRef<HTMLDivElement>(null);
  const startXRef = useRef(0);
  const startYRef = useRef(0);
  const panelBaseRef = useRef(0);
  const dirRef = useRef<"h" | "v" | null>(null);
  const didSwipeRef = useRef(false);
  const [swipePanel, setSwipePanel] = useState(0);

  const FRAME_W = 393;

  const videoRef = useRef<HTMLVideoElement>(null);
  const swipeVideoRef = useRef<HTMLVideoElement>(null);
  const [videoProgress, setVideoProgress] = useState(0);
  const [mediaPaused, setMediaPaused] = useState(false);
  const [showPlayIcon, setShowPlayIcon] = useState(false);
  const iconTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const hasVideo = post.type === "video" || post.type === "swipeable";

  const toggleVideo = useCallback((vid: HTMLVideoElement | null) => {
    if (!vid) return false;
    const nowPaused = !vid.paused;
    if (nowPaused) {
      vid.pause();
    } else {
      vid.play().catch(() => {});
    }
    return nowPaused;
  }, []);

  const flashPlayIcon = useCallback((paused: boolean) => {
    setMediaPaused(paused);
    setShowPlayIcon(true);
    if (iconTimerRef.current) clearTimeout(iconTimerRef.current);
    iconTimerRef.current = setTimeout(() => setShowPlayIcon(false), 700);
  }, []);

  // Reset media + swipe state when post changes
  useEffect(() => {
    setVideoProgress(0);
    setMediaPaused(false);
    setSwipePanel(0);
    panelBaseRef.current = 0;
    if (sliderRef.current) {
      sliderRef.current.style.transition = "none";
      sliderRef.current.style.transform = "translateX(0px)";
    }
  }, [post.id]);

  // Pause video when leaving post or switching to product panel
  useEffect(() => {
    if (post.type === "video" && videoRef.current) {
      if (!isActive) {
        videoRef.current.pause();
      }
    }
    if (post.type === "swipeable" && swipeVideoRef.current) {
      const vid = swipeVideoRef.current;
      if (!isActive || swipePanel !== 0) {
        vid.pause();
        vid.muted = true;
        return;
      }
      // Video stays muted; background track plays via FYPFeed <audio>
      vid.muted = true;
      vid.play().catch(() => {});
      setMediaPaused(false);
    }
  }, [isActive, post.type, swipePanel]);

  // Block vertical scroll while swiping horizontally
  useEffect(() => {
    const el = swipeContainerRef.current;
    if (!el || post.type !== "swipeable") return;

    const onTouchMove = (e: TouchEvent) => {
      if (dirRef.current === "h") e.preventDefault();
    };
    el.addEventListener("touchmove", onTouchMove, { passive: false });
    return () => el.removeEventListener("touchmove", onTouchMove);
  }, [post.type]);

  const handleTap = useCallback(() => {
    onTapToggle();

    if (post.type === "video") {
      const nowPaused = toggleVideo(videoRef.current);
      flashPlayIcon(nowPaused);
      return;
    }

    if (post.type === "swipeable") {
      if (swipePanel === 0) {
        const nowPaused = toggleVideo(swipeVideoRef.current);
        flashPlayIcon(nowPaused);
      } else {
        flashPlayIcon(!isPlaying);
      }
      return;
    }

    // Image posts: audio toggled in parent; show pause icon if we were playing
    flashPlayIcon(isPlaying);
  }, [onTapToggle, post.type, swipePanel, toggleVideo, flashPlayIcon, isPlaying]);

  // Swipeable touch handlers
  const beginSwipeGesture = useCallback((clientX: number, clientY: number) => {
    startXRef.current = clientX;
    startYRef.current = clientY;
    dirRef.current = null;
    didSwipeRef.current = false;
    // Keep ref in sync with snapped panel before each gesture
    panelBaseRef.current = swipePanel === 1 ? -FRAME_W : 0;
    if (sliderRef.current) {
      sliderRef.current.style.transition = "none";
      sliderRef.current.style.transform = `translateX(${panelBaseRef.current}px)`;
    }
  }, [swipePanel]);

  const onTouchStart = useCallback(
    (e: React.TouchEvent) => {
      e.stopPropagation();
      beginSwipeGesture(e.touches[0].clientX, e.touches[0].clientY);
    },
    [beginSwipeGesture]
  );

  const onPointerDown = useCallback(
    (e: React.PointerEvent) => {
      if (e.button !== 0) return;
      beginSwipeGesture(e.clientX, e.clientY);
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    },
    [beginSwipeGesture]
  );

  const snapSwipePanel = useCallback((panel: 0 | 1) => {
    const newBase = panel === 1 ? -FRAME_W : 0;
    panelBaseRef.current = newBase;
    setSwipePanel(panel);
    if (sliderRef.current) {
      sliderRef.current.style.transition = "transform 0.3s ease";
      sliderRef.current.style.transform = `translateX(${newBase}px)`;
    }
  }, []);

  const onSwipeMove = useCallback((clientX: number, clientY: number) => {
    const dx = clientX - startXRef.current;
    const dy = clientY - startYRef.current;
    if (dirRef.current === null && (Math.abs(dx) > 5 || Math.abs(dy) > 5)) {
      dirRef.current = Math.abs(dx) > Math.abs(dy) ? "h" : "v";
    }
    if (dirRef.current === "h") {
      // Finger/mouse left (dx < 0) → product image; right (dx > 0) → video
      const raw = panelBaseRef.current + dx;
      const clamped = Math.max(-FRAME_W, Math.min(0, raw));
      if (sliderRef.current) {
        sliderRef.current.style.transform = `translateX(${clamped}px)`;
      }
    }
  }, []);

  const onTouchMove = useCallback(
    (e: React.TouchEvent) => {
      if (dirRef.current === "h") {
        e.preventDefault();
        e.stopPropagation();
      }
      onSwipeMove(e.touches[0].clientX, e.touches[0].clientY);
    },
    [onSwipeMove]
  );

  const onPointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (e.buttons !== 1) return;
      onSwipeMove(e.clientX, e.clientY);
    },
    [onSwipeMove]
  );

  const endSwipeGesture = useCallback(
    (clientX: number, clientY: number) => {
      const dx = clientX - startXRef.current;
      const dy = clientY - startYRef.current;

      if (dirRef.current !== "h") {
        if (Math.abs(dx) < 10 && Math.abs(dy) < 10 && swipePanel === 0) {
          handleTap();
        }
        dirRef.current = null;
        return;
      }

      didSwipeRef.current = true;
      // dx < 0 = finger moved left → product panel; dx > 0 = finger moved right → video
      if (panelBaseRef.current === 0) {
        snapSwipePanel(dx < -50 ? 1 : 0);
      } else {
        snapSwipePanel(dx > 50 ? 0 : 1);
      }
      dirRef.current = null;
    },
    [handleTap, snapSwipePanel, swipePanel]
  );

  const onTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      e.stopPropagation();
      endSwipeGesture(e.changedTouches[0].clientX, e.changedTouches[0].clientY);
    },
    [endSwipeGesture]
  );

  const onPointerUp = useCallback(
    (e: React.PointerEvent) => {
      endSwipeGesture(e.clientX, e.clientY);
    },
    [endSwipeGesture]
  );

  const renderMedia = () => {
    if (post.type === "video") {
      return (
        <video
          ref={videoRef}
          src={post.mediaSrc}
          autoPlay={isActive}
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
          onTimeUpdate={() => {
            const v = videoRef.current;
            if (v?.duration) setVideoProgress(v.currentTime / v.duration);
          }}
        />
      );
    }

    if (post.type === "swipeable") {
      return (
        <div ref={swipeContainerRef} className="absolute inset-0 overflow-hidden">
          <div
            ref={sliderRef}
            className="flex h-full"
            style={{ width: `${FRAME_W * 2}px`, transform: "translateX(0px)" }}
          >
            {/* Panel 1 — video (swipe left to see product) */}
            <div className="relative flex h-full w-[393px] shrink-0 flex-col bg-black">
              <div className="flex min-h-0 flex-1 items-center justify-center">
                <div className="relative flex max-h-full max-w-full flex-col items-center">
                  <div
                    className="relative cursor-pointer"
                    onClick={
                      swipePanel === 0
                        ? () => {
                            if (!didSwipeRef.current) handleTap();
                            didSwipeRef.current = false;
                          }
                        : undefined
                    }
                    onKeyDown={(e) => {
                      if (swipePanel === 0 && (e.key === "Enter" || e.key === " ")) {
                        e.preventDefault();
                        handleTap();
                      }
                    }}
                    role="button"
                    tabIndex={swipePanel === 0 ? 0 : -1}
                    aria-label="Play or pause video"
                  >
                    <video
                      ref={swipeVideoRef}
                      src={post.mediaSrc}
                      loop
                      playsInline
                      className="max-h-[min(720px,100%)] w-auto max-w-[393px] object-contain"
                      onTimeUpdate={() => {
                        const v = swipeVideoRef.current;
                        if (v?.duration) setVideoProgress(v.currentTime / v.duration);
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
            {/* Panel 2 — product image at native aspect ratio */}
            <div className="flex h-full w-[393px] shrink-0 items-center justify-center bg-black">
              {post.productImageSrc && (
                <div className="relative h-full w-full">
                  <Image
                    src={post.productImageSrc}
                    alt={post.description}
                    fill
                    className="object-contain"
                    unoptimized
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      );
    }

    // Image post — 4:3 letterbox or full-screen
    if (post.displayAspect === "4:3") {
      return (
        <div className="absolute inset-0 flex items-center bg-black">
          <div className="relative w-full" style={{ aspectRatio: "4/3" }}>
            <Image
              src={post.mediaSrc}
              alt={post.description}
              fill
              className="object-cover"
              priority={isActive}
              unoptimized
            />
          </div>
        </div>
      );
    }

    // Default: full-screen image
    return (
      <Image
        src={post.mediaSrc}
        alt={post.description}
        fill
        className="object-cover"
        priority={isActive}
        unoptimized
      />
    );
  };

  const displayProgress =
    post.type === "swipeable"
      ? audioProgress
      : hasVideo && post.type === "video"
        ? videoProgress
        : audioProgress;

  const showPausedIcon = hasVideo ? mediaPaused : mediaPaused;

  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* Media layer */}
      <div className="absolute inset-0">{renderMedia()}</div>

      {/* Tap layer — not on swipeable (gesture layer handles swipe + tap) */}
      {post.type !== "swipeable" && (
        <button
          type="button"
          aria-label={isPlaying || !mediaPaused ? "Pause" : "Play"}
          className="absolute inset-0 z-[5] cursor-pointer bg-transparent"
          onClick={handleTap}
        />
      )}

      {/* Full-frame swipe capture — above media, below action rail; fixes in-frame swipe */}
      {post.type === "swipeable" && (
        <div
          className="absolute inset-0 z-[15] touch-none"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
        />
      )}

      {/* Page dots — above seller name row (both swipe panels) */}
      {post.type === "swipeable" && (
        <div className="pointer-events-none absolute bottom-[158px] left-1/2 z-30 flex -translate-x-1/2 gap-[6px]">
          <div
            className={`h-[6px] w-[6px] rounded-full shadow-[0_0_6px_rgba(0,0,0,0.9)] transition-colors duration-200 ${
              swipePanel === 0 ? "bg-white" : "bg-white/40"
            }`}
          />
          <div
            className={`h-[6px] w-[6px] rounded-full shadow-[0_0_6px_rgba(0,0,0,0.9)] transition-colors duration-200 ${
              swipePanel === 1 ? "bg-white" : "bg-white/40"
            }`}
          />
        </div>
      )}

      {/* Scrim */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/20 via-transparent via-[45%] to-black/90" />

      {/* Play/Pause flash icon */}
      {showPlayIcon && (
        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
          <div className="flex h-[64px] w-[64px] items-center justify-center rounded-full bg-black/50">
            {showPausedIcon ? (
              <Pause size={32} color="white" weight="fill" />
            ) : (
              <Play size={32} color="white" weight="fill" />
            )}
          </div>
        </div>
      )}

      {/* Action rail — Figma-aligned, sits just above 30×30 album art */}
      <div className="absolute bottom-[127px] right-[14px] z-20 flex flex-col items-center gap-[28px]">
        {/* Like */}
        <div className="flex flex-col items-center gap-[4px]">
          <Heart size={28} color="white" weight="regular" />
          <span className="font-alliance text-[12px] text-white">{formatCount(post.likes)}</span>
        </div>
        {/* Cart — no count below */}
        <ShoppingBag size={28} color="white" weight="regular" />
        {/* Bookmark */}
        <div className="flex flex-col items-center gap-[4px]">
          <BookmarkSimple size={28} color="white" weight="regular" />
          <span className="font-alliance text-[12px] text-white">{formatCount(post.saves)}</span>
        </div>
        {/* Share */}
        <div className="flex flex-col items-center gap-[4px]">
          <ShareNetwork size={28} color="white" weight="regular" />
          <span className="font-alliance text-[12px] text-white">{formatCount(post.shares)}</span>
        </div>
      </div>

      {/* Bottom overlay: seller info + static album art disc */}
      <div
        className={`absolute bottom-[80px] left-0 right-0 z-10 flex items-end justify-between px-4 ${
          post.type === "swipeable" ? "pointer-events-none" : ""
        }`}
      >
        <div className="max-w-[280px]">
          <p className="font-alliance text-[16px] font-bold text-white">{post.sellerName}</p>
          <p className="mt-[4px] line-clamp-2 font-alliance text-[14px] text-white/90">
            {post.description}
            <span className="text-[#ECDCD2]"> ...more</span>
          </p>
          <div className="mt-[8px] flex items-center gap-[6px]">
            <MusicNote size={11} color="white" weight="regular" />
            <span className="font-alliance truncate text-[11px] text-white/70">
              {post.trackTitle} — {post.artistName}
            </span>
          </div>
        </div>
        {/* Album art — 30×30, nudged 2px above bottom nav */}
        <div className="mb-[2px] h-[30px] w-[30px] shrink-0 overflow-hidden rounded-[8px] border border-white/20">
          <Image
            src={post.albumArt}
            alt={post.trackTitle}
            width={30}
            height={30}
            className="h-full w-full object-cover"
            unoptimized
          />
        </div>
      </div>

      {/* Progress bar — visible after tap, above BottomNav */}
      {isActive && showProgressBar && (
        <div className="pointer-events-none absolute bottom-[75px] left-0 right-0 z-30">
          <div className="relative h-[2px] w-full bg-white/25">
            <div
              className="absolute left-0 top-0 h-full bg-white"
              style={{ width: `${displayProgress * 100}%` }}
            />
            <div
              className="absolute top-1/2 h-[10px] w-[10px] -translate-y-1/2 rounded-full bg-white shadow-sm"
              style={{ left: `calc(${displayProgress * 100}% - 5px)` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

// ─── FYP Feed ─────────────────────────────────────────────────────────────────

interface FYPFeedProps {
  isVisible: boolean;
}

function FYPFeed({ isVisible }: FYPFeedProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);
  const [showProgressBar, setShowProgressBar] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const postRefs = useRef<(HTMLDivElement | null)[]>([]);
  const ignoreRef = useRef(false);

  const loopedPosts = [...posts, posts[0]];

  const onTapToggle = useCallback(() => {
    setShowProgressBar(true);
    const post = posts[currentIndex % posts.length];
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  }, [currentIndex]);

  // Track audio progress for progress bar on image posts
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTimeUpdate = () => {
      if (audio.duration) {
        setAudioProgress(audio.currentTime / audio.duration);
      }
    };
    audio.addEventListener("timeupdate", onTimeUpdate);
    return () => audio.removeEventListener("timeupdate", onTimeUpdate);
  }, []);

  // Audio: switch track on index change
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    setShowProgressBar(false);
    setAudioProgress(0);

    if (!isVisible) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    const post = posts[currentIndex % posts.length];

    if (audio.src !== window.location.origin + post.audioSrc) {
      audio.src = post.audioSrc;
      audio.load();
    }
    const promise = audio.play();
    if (promise) {
      promise.then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    }
  }, [currentIndex, isVisible]);

  // Intersection Observer
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const idx = postRefs.current.findIndex((r) => r === entry.target);
          if (idx === -1) continue;

          if (ignoreRef.current) {
            ignoreRef.current = false;
            continue;
          }

          if (idx === posts.length) {
            ignoreRef.current = true;
            requestAnimationFrame(() => {
              if (scrollRef.current) scrollRef.current.scrollTop = 0;
            });
            setCurrentIndex(0);
          } else {
            setCurrentIndex(idx);
          }
        }
      },
      { threshold: 0.5 }
    );

    const refs = postRefs.current;
    refs.forEach((el) => { if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  return (
    <div className="absolute inset-0">
      <audio ref={audioRef} loop preload="none" />
      <div
        ref={scrollRef}
        className="h-full w-full overflow-y-scroll snap-y snap-mandatory"
        style={{ scrollbarWidth: "none", touchAction: "pan-y" }}
      >
        {loopedPosts.map((post, i) => (
          <div
            key={`${post.id}-${i}`}
            ref={(el) => { postRefs.current[i] = el; }}
            className="h-full w-full shrink-0 snap-start"
          >
            <FYPCard
              post={post}
              isActive={i === currentIndex}
              isPlaying={i === currentIndex && isPlaying}
              audioProgress={audioProgress}
              showProgressBar={i === currentIndex && showProgressBar}
              onTapToggle={onTapToggle}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Explore Card ─────────────────────────────────────────────────────────────

function ExploreCard({ item }: { item: ExploreItem }) {
  const INFO_BAR_H = 20;
  const scaledTotal = Math.round((item.imgHeight / 180) * 178);
  const imgH = scaledTotal - INFO_BAR_H;

  return (
    <div className="overflow-hidden rounded-[2px] border border-white/20">
      <div className="relative w-full bg-[#111]" style={{ height: imgH }}>
        <Image src={item.mediaUrl} alt={item.itemName} fill className="object-cover" unoptimized />
      </div>
      <div
        className="flex h-[20px] items-center justify-between px-[6px]"
        style={{ backgroundColor: item.infoBg }}
      >
        <span className="font-alliance truncate text-[12px] font-light tracking-wide text-white">
          {item.itemName}
        </span>
        <span className="font-alliance ml-[6px] shrink-0 text-[12px] font-light tracking-[0.05em] text-white">
          ₹{item.price}
        </span>
      </div>
    </div>
  );
}

// ─── Explore Grid ─────────────────────────────────────────────────────────────

// fix-pills-marquee: 2-row layout matching Figma, 10px gap between rows
const PILLS_ROW_1 = ["y3k", "skater-boy", "y2k", "acubi", "fairy-grunge"];
const PILLS_ROW_2 = ["indo-western", "cyber-grunge", "old money"];

interface ExploreGridProps {
  setNavHidden: (h: boolean) => void;
  navHidden: boolean;
}

function ExploreGrid({ setNavHidden, navHidden }: ExploreGridProps) {
  const [displayedItems, setDisplayedItems] = useState<ExploreItem[]>([...exploreData]);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);

  // Infinite scroll sentinel
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setDisplayedItems((prev) => [...prev, ...exploreData]);
        }
      },
      { threshold: 0.1 }
    );
    if (sentinelRef.current) obs.observe(sentinelRef.current);
    return () => obs.disconnect();
  }, []);

  const leftCol = displayedItems.filter((_, i) => i % 2 === 0);
  const rightCol = displayedItems.filter((_, i) => i % 2 !== 0);

  return (
    <div className="flex h-full min-h-0 flex-col bg-black">
      {/* Sticky header — search + pills always visible (Figma Explore layout) */}
      <div className="relative z-10 shrink-0 bg-black">
        <div className="flex items-center gap-[9px] pb-[10px] pl-[18px] pr-[17px] pt-[8px]">
          <div className="flex h-[35px] flex-1 items-center gap-[8px] rounded-full border border-white px-[14px]">
            <span className="font-alliance flex-1 text-[16px] font-normal text-[#909090]">
              Search
            </span>
            <MagnifyingGlass size={20} color="white" weight="regular" />
          </div>
          <SlidersHorizontal size={25} color="white" weight="regular" />
        </div>

        <div
          className="overflow-hidden pb-[12px] pt-[2px]"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
            maskImage:
              "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
          }}
        >
          <div className="flex animate-marquee-r2l gap-[8px] whitespace-nowrap">
            {[...PILLS_ROW_1, ...PILLS_ROW_1].map((pill, i) => (
              <button
                key={`r1-${pill}-${i}`}
                className="font-alliance shrink-0 rounded-full border border-white px-[14px] py-[3px] text-[16px] font-normal leading-none text-white"
              >
                {pill}
              </button>
            ))}
          </div>
          <div className="mt-[10px] flex animate-marquee-r2l-slow gap-[8px] whitespace-nowrap">
            {[...PILLS_ROW_2, ...PILLS_ROW_2].map((pill, i) => (
              <button
                key={`r2-${pill}-${i}`}
                className="font-alliance shrink-0 rounded-full border border-white px-[14px] py-[3px] text-[16px] font-normal leading-none text-white"
              >
                {pill}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Scrollable product grid — extends under bottom nav, no dead gap when nav hides */}
      <div
        className={`min-h-0 flex-1 overflow-y-auto transition-[padding] duration-300 ${
          navHidden ? "pb-0" : "pb-[75px]"
        }`}
        style={{ scrollbarWidth: "none" }}
        onScroll={(e) => {
          const curr = e.currentTarget.scrollTop;
          const diff = curr - lastScrollY.current;
          if (diff > 8) setNavHidden(true);
          else if (diff < -8) setNavHidden(false);
          lastScrollY.current = curr;
        }}
      >
        <div className="mt-[4px] flex gap-[7px] px-[15px] pb-[16px]">
          <div className="flex flex-1 flex-col gap-[7px]">
            {leftCol.map((item, i) => (
              <ExploreCard key={`${item.id}-left-${i}`} item={item} />
            ))}
          </div>
          <div className="flex flex-1 flex-col gap-[7px]">
            {rightCol.map((item, i) => (
              <ExploreCard key={`${item.id}-right-${i}`} item={item} />
            ))}
          </div>
        </div>
        <div ref={sentinelRef} className="h-[1px] w-full" />
      </div>
    </div>
  );
}

// ─── Home (default export) ────────────────────────────────────────────────────

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("fyp");
  const [navHidden, setNavHidden] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(t);
  }, []);

  // Reset nav visibility when leaving Explore
  useEffect(() => {
    if (activeTab !== "explore") setNavHidden(false);
  }, [activeTab]);

  if (isLoading) return <LoadingScreen />;

  const isFyp = activeTab === "fyp";

  if (isFyp) {
    return (
      <div className="relative h-full w-full overflow-hidden">
        <FYPFeed isVisible />
        <TopNav activeTab={activeTab} setActiveTab={setActiveTab} overlay />
        <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} overlay />
      </div>
    );
  }

  return (
    <div className="relative flex h-full flex-col overflow-hidden">
      <TopNav activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="relative min-h-0 flex-1 overflow-hidden">
        <ExploreGrid setNavHidden={setNavHidden} navHidden={navHidden} />
        <BottomNav
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          overlay
          navHidden={navHidden}
        />
      </main>
    </div>
  );
}
