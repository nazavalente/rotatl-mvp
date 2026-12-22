import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Volume2, VolumeX, Sparkles, Compass, MessageCircle, ChevronDown, ChevronUp, Map, Volume1 } from 'lucide-react';

const MASCOT_TIPS = {
  en: [
    "Hey there! I'm Lafaek, your travel buddy around Timor-Leste! 🐊",
    "Pro tip: microlets cost a flat $0.25 around Dili — cheap and easy!",
    "Wanna hop off? Just say 'Para, ba!' or tap a coin on the metal rail.",
    "Hop on Microlet #10 and it'll drop you right at the gorgeous Tasi Tolu salt lakes!",
    "Heading to Cristo Rei? Microlet #12 runs straight along that coastal road!",
    "Craving fresh seafood? Farol and Metiaut beach come alive with grills every evening!",
    "Fancy a boat trip? The Nakroma Ferry sails from Dili port to Atauro Island!",
    "Got an emergency? Tap the Emergency Panel up top — I've got your back!"
  ],
  pt: [
    "Olá! Sou o Lafaek, o teu companheiro de viagem por Timor-Leste! 🐊",
    "Dica: o microlet custa sempre $0,25 em Díli — baratinho e prático!",
    "Queres descer? Diz 'Para, ba!' ou bate uma moeda na barra de metal!",
    "Apanha o Microlet nº 10 e chegas direitinho aos lagos salgados de Tasi Tolu!",
    "Vais a Cristo Rei? O Microlet nº 12 segue mesmo pela estrada da costa!",
    "Apetece-te marisco fresco? A praia do Farol ou de Metiaut enche-se ao final da tarde!",
    "Experimenta o ferry Nakroma, que sai do porto de Díli rumo à Ilha de Ataúro!",
    "Alguma emergência? Abre o Painel de Emergência no menu — estou aqui para ajudar!"
  ],
  id: [
    "Hai! Aku Lafaek, teman jalan-jalanmu di Timor-Leste! 🐊",
    "Tips nih: naik microlet di Dili cukup $0,25 aja, murah banget!",
    "Mau turun? Bilang aja 'Para, ba!' atau ketuk koin ke besi angkotnya.",
    "Naik Microlet #10 buat sampai ke Danau Tasi Tolu yang cantik banget!",
    "Mau ke Cristo Rei? Microlet #12 langsung lewat jalur pantainya, lho!",
    "Pengen makan ikan segar? Pantai Farol atau Metiaut ramai bakar-bakar tiap sore!",
    "Coba deh naik Kapal Feri Nakroma dari pelabuhan Dili ke Pulau Atauro!",
    "Ada keadaan darurat? Klik Panel Darurat di menu atas, aku bantu kamu!"
  ]
};

function getTips(language) {
  return MASCOT_TIPS[language] || MASCOT_TIPS.en;
}

// Persistent Web Audio Context helper with auto-resume on user gesture
function getAudioContext(audioCtxRef) {
  try {
    if (!audioCtxRef.current) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        audioCtxRef.current = new AudioCtx();
      }
    }
    const ctx = audioCtxRef.current;
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  } catch {
    return null;
  }
}

// Sound Synthesizer Effects (callers check whether sound is enabled)
function playSoundEffect(audioCtxRef, type = 'bounce') {
  const ctx = getAudioContext(audioCtxRef);
  if (!ctx) return;

  try {
    if (type === 'bounce') {
      // Double tone cheerful boing sound
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();

      osc1.type = 'sine';
      osc2.type = 'triangle';

      osc1.frequency.setValueAtTime(320, ctx.currentTime);
      osc1.frequency.exponentialRampToValueAtTime(640, ctx.currentTime + 0.18);

      osc2.frequency.setValueAtTime(480, ctx.currentTime);
      osc2.frequency.exponentialRampToValueAtTime(960, ctx.currentTime + 0.18);

      gain.gain.setValueAtTime(0.25, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.22);

      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);

      osc1.start();
      osc2.start();
      osc1.stop(ctx.currentTime + 0.22);
      osc2.stop(ctx.currentTime + 0.22);
    } else if (type === 'tip') {
      // Pop chime sound
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.12);

      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.15);
    } else if (type === 'map') {
      // Rustle tone
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(330, ctx.currentTime + 0.14);

      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.16);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.16);
    }
  } catch {
    // Audio safely handled
  }
}

// Text-to-Speech Voice Greeting for Lafaek (callers check whether sound is enabled)
function speakTip(text, language, setIsSpeaking) {
  if (!('speechSynthesis' in window)) return;

  try {
    window.speechSynthesis.cancel();

    // Clean emojis from text
    const cleanText = text.replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, '');
    const utterance = new SpeechSynthesisUtterance(cleanText);

    // A slightly slower rate and a mild (not exaggerated) pitch lift read as
    // friendly without the "chipmunk" distortion that makes browser TTS
    // slur words - pitch 1.25 was pushing pronunciation past intelligible.
    utterance.rate = 0.95;
    utterance.pitch = 1.08;

    if (language === 'id') {
      utterance.lang = 'id-ID';
    } else if (language === 'pt') {
      utterance.lang = 'pt-PT';
    } else {
      utterance.lang = 'en-US';
    }

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = (event) => {
      console.warn('Lafaek speech synthesis error:', event.error);
      setIsSpeaking(false);
    };

    window.speechSynthesis.speak(utterance);
  } catch {
    setIsSpeaking(false);
  }
}

export default function Mascot3DWidget({ language = 'en', onOpenMicroletGuide }) {
  const mountRef = useRef(null);
  const audioCtxRef = useRef(null);
  const [currentTipIndex, setCurrentTipIndex] = useState(0);
  const [isMinimized, setIsMinimized] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showSpeechBubble, setShowSpeechBubble] = useState(true);
  const [isInspectingMap, setIsInspectingMap] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // The three.js scene below is built once. Its animation loop and click
  // handler read the latest UI state through this ref. Listing that state as
  // effect dependencies used to tear down and rebuild the whole WebGL scene
  // (new context, leaked GPU buffers, interrupted jump) every time Lafaek
  // started or stopped talking.
  const liveStateRef = useRef({ soundEnabled, isInspectingMap, isSpeaking, isMinimized, currentTipIndex, language });
  const loopControlRef = useRef(null);

  useEffect(() => {
    liveStateRef.current = { soundEnabled, isInspectingMap, isSpeaking, isMinimized, currentTipIndex, language };
  }, [soundEnabled, isInspectingMap, isSpeaking, isMinimized, currentTipIndex, language]);

  // The render loop stops while minimized; restart it when shown again.
  useEffect(() => {
    if (!isMinimized) loopControlRef.current?.start();
  }, [isMinimized]);

  const tipsList = getTips(language);

  const playEffect = (type) => {
    if (soundEnabled) playSoundEffect(audioCtxRef, type);
  };

  const sayTip = (text) => {
    if (soundEnabled) speakTip(text, language, setIsSpeaking);
  };

  const toggleSound = () => {
    const nextSound = !soundEnabled;
    setSoundEnabled(nextSound);
    if (!nextSound && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    } else if (nextSound) {
      playSoundEffect(audioCtxRef, 'tip');
    }
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Dimensions
    const width = 170;
    const height = 195;

    // Scene Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 1000);
    camera.position.set(0, 0.45, 4.3);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);

    // Lighting (Warm Pixar Sun & Rim Accent)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xfff5ea, 1.25);
    sunLight.position.set(3, 6, 4);
    sunLight.castShadow = true;
    scene.add(sunLight);

    const oceanRimLight = new THREE.PointLight(0x38bdf8, 1.4, 6);
    oceanRimLight.position.set(-2.5, 1, 2.5);
    scene.add(oceanRimLight);

    const warmAccentLight = new THREE.PointLight(0xf59e0b, 1.1, 5);
    warmAccentLight.position.set(2, -1, 2);
    scene.add(warmAccentLight);

    // Root Mascot Group
    const mascotGroup = new THREE.Group();
    scene.add(mascotGroup);

    // --- MATERIALS ---
    const skinMaterial = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      roughness: 0.4,
      metalness: 0.05,
    });
    const bellyMaterial = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      roughness: 0.5,
    });
    const blueShirtMat = new THREE.MeshStandardMaterial({
      color: 0x1d4ed8,
      roughness: 0.35,
    });
    const khakiShortsMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      roughness: 0.6,
    });
    const bootsMat = new THREE.MeshStandardMaterial({
      color: 0x78350f,
      roughness: 0.5,
    });
    const taisRedMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.3 });
    const taisYellowMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.3 });
    const taisBlackMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.3 });
    const eyeWhiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.15 });
    const irisMat = new THREE.MeshStandardMaterial({ color: 0x7c2d12, roughness: 0.1 });
    const pupilMat = new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.05 });
    const mouthMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.4 });
    const teethMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.1 });
    const backpackMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.6 });
    const sleepingPadMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.4 });
    const mapPaperMat = new THREE.MeshStandardMaterial({ color: 0xfffbeb, roughness: 0.2 });

    // 1. Torso & Explorer Blue Shirt
    const shirtGeo = new THREE.CylinderGeometry(0.48, 0.54, 0.75, 18);
    const shirt = new THREE.Mesh(shirtGeo, blueShirtMat);
    shirt.position.y = -0.05;
    shirt.castShadow = true;
    mascotGroup.add(shirt);

    // Collar
    const collarGeo = new THREE.TorusGeometry(0.44, 0.06, 10, 20);
    collarGeo.rotateX(Math.PI / 2);
    const collar = new THREE.Mesh(collarGeo, taisBlackMat);
    collar.position.set(0, 0.32, 0);
    mascotGroup.add(collar);

    // Badge
    const badgeGeo = new THREE.BoxGeometry(0.16, 0.12, 0.04);
    const badge = new THREE.Mesh(badgeGeo, taisRedMat);
    badge.position.set(-0.2, 0.12, 0.49);
    badge.rotation.y = -0.2;
    mascotGroup.add(badge);

    const badgeStarGeo = new THREE.ConeGeometry(0.04, 0.03, 5);
    const badgeStar = new THREE.Mesh(badgeStarGeo, eyeWhiteMat);
    badgeStar.position.set(-0.2, 0.12, 0.52);
    badgeStar.rotation.x = Math.PI / 2;
    mascotGroup.add(badgeStar);

    // Belly Patch
    const bellyGeo = new THREE.CylinderGeometry(0.35, 0.4, 0.6, 16, 1, false, -Math.PI * 0.38, Math.PI * 0.76);
    const belly = new THREE.Mesh(bellyGeo, bellyMaterial);
    belly.position.set(0, -0.05, 0.06);
    mascotGroup.add(belly);

    // 2. Shorts & Boots
    const shortsGeo = new THREE.CylinderGeometry(0.53, 0.51, 0.42, 16);
    const shorts = new THREE.Mesh(shortsGeo, khakiShortsMat);
    shorts.position.y = -0.58;
    shorts.castShadow = true;
    mascotGroup.add(shorts);

    const pocketGeo = new THREE.BoxGeometry(0.12, 0.16, 0.08);
    const pocketL = new THREE.Mesh(pocketGeo, khakiShortsMat);
    pocketL.position.set(-0.52, -0.58, 0);
    const pocketR = new THREE.Mesh(pocketGeo, khakiShortsMat);
    pocketR.position.set(0.52, -0.58, 0);
    mascotGroup.add(pocketL, pocketR);

    const legGeo = new THREE.CylinderGeometry(0.14, 0.13, 0.35, 12);
    const legL = new THREE.Mesh(legGeo, skinMaterial);
    legL.position.set(-0.24, -0.9, 0);
    const legR = new THREE.Mesh(legGeo, skinMaterial);
    legR.position.set(0.24, -0.9, 0);
    mascotGroup.add(legL, legR);

    const bootGeo = new THREE.BoxGeometry(0.24, 0.22, 0.38);
    const bootL = new THREE.Mesh(bootGeo, bootsMat);
    bootL.position.set(-0.24, -1.08, 0.08);
    bootL.castShadow = true;
    const bootR = new THREE.Mesh(bootGeo, bootsMat);
    bootR.position.set(0.24, -1.08, 0.08);
    bootR.castShadow = true;
    mascotGroup.add(bootL, bootR);

    // 3. Backpack
    const backpackGroup = new THREE.Group();
    backpackGroup.position.set(0, -0.05, -0.48);
    mascotGroup.add(backpackGroup);

    const packGeo = new THREE.BoxGeometry(0.65, 0.75, 0.38);
    const packMesh = new THREE.Mesh(packGeo, backpackMat);
    packMesh.castShadow = true;
    backpackGroup.add(packMesh);

    const rollGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.82, 16);
    rollGeo.rotateZ(Math.PI / 2);
    const rollMesh = new THREE.Mesh(rollGeo, sleepingPadMat);
    rollMesh.position.set(0, 0.48, 0);
    backpackGroup.add(rollMesh);

    // 4. Head Group
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.55, 0);
    mascotGroup.add(headGroup);

    const headBaseGeo = new THREE.BoxGeometry(0.72, 0.52, 0.68);
    const headBase = new THREE.Mesh(headBaseGeo, skinMaterial);
    headBase.position.set(0, 0.12, -0.04);
    headGroup.add(headBase);

    const snoutGeo = new THREE.BoxGeometry(0.66, 0.34, 0.68);
    const snout = new THREE.Mesh(snoutGeo, skinMaterial);
    snout.position.set(0, 0.04, 0.4);
    headGroup.add(snout);

    // Mouth / Jaw
    const jawGroup = new THREE.Group();
    jawGroup.position.set(0, -0.16, 0.4);
    headGroup.add(jawGroup);

    const jawGeo = new THREE.BoxGeometry(0.6, 0.14, 0.62);
    const jaw = new THREE.Mesh(jawGeo, skinMaterial);
    jawGroup.add(jaw);

    const mouthInsideGeo = new THREE.BoxGeometry(0.54, 0.03, 0.58);
    const mouthInside = new THREE.Mesh(mouthInsideGeo, mouthMat);
    mouthInside.position.y = 0.07;
    jawGroup.add(mouthInside);

    for (let i = -0.21; i <= 0.21; i += 0.14) {
      const toothGeo = new THREE.ConeGeometry(0.04, 0.09, 4);
      toothGeo.rotateX(Math.PI);
      const tooth = new THREE.Mesh(toothGeo, teethMat);
      tooth.position.set(i, 0.07, 0.28);
      jawGroup.add(tooth);
    }

    const nostrilGeo = new THREE.SphereGeometry(0.038, 8, 8);
    const nostrilL = new THREE.Mesh(nostrilGeo, taisBlackMat);
    nostrilL.position.set(-0.16, 0.19, 0.72);
    const nostrilR = new THREE.Mesh(nostrilGeo, taisBlackMat);
    nostrilR.position.set(0.16, 0.19, 0.72);
    headGroup.add(nostrilL, nostrilR);

    // Eyes
    const eyePivotGroup = new THREE.Group();
    eyePivotGroup.position.set(0, 0.32, 0.22);
    headGroup.add(eyePivotGroup);

    const eyeRidgeGeo = new THREE.SphereGeometry(0.2, 14, 14);
    const eyeRidgeL = new THREE.Mesh(eyeRidgeGeo, skinMaterial);
    eyeRidgeL.position.set(-0.23, 0, 0);
    const eyeRidgeR = new THREE.Mesh(eyeRidgeGeo, skinMaterial);
    eyeRidgeR.position.set(0.23, 0, 0);
    eyePivotGroup.add(eyeRidgeL, eyeRidgeR);

    const eyeWhiteGeo = new THREE.SphereGeometry(0.15, 18, 18);
    const eyeL = new THREE.Mesh(eyeWhiteGeo, eyeWhiteMat);
    eyeL.position.set(-0.23, 0.02, 0.06);
    const eyeR = new THREE.Mesh(eyeWhiteGeo, eyeWhiteMat);
    eyeR.position.set(0.23, 0.02, 0.06);
    eyePivotGroup.add(eyeL, eyeR);

    const pupilGroupL = new THREE.Group();
    pupilGroupL.position.set(-0.23, 0.02, 0.17);
    eyePivotGroup.add(pupilGroupL);

    const pupilGroupR = new THREE.Group();
    pupilGroupR.position.set(0.23, 0.02, 0.17);
    eyePivotGroup.add(pupilGroupR);

    const irisGeo = new THREE.SphereGeometry(0.09, 14, 14);
    const irisL = new THREE.Mesh(irisGeo, irisMat);
    const irisR = new THREE.Mesh(irisGeo, irisMat);
    pupilGroupL.add(irisL);
    pupilGroupR.add(irisR);

    const pupilGeo = new THREE.SphereGeometry(0.055, 12, 12);
    const pupilL = new THREE.Mesh(pupilGeo, pupilMat);
    const pupilR = new THREE.Mesh(pupilGeo, pupilMat);
    pupilL.position.z = 0.03;
    pupilR.position.z = 0.03;
    pupilGroupL.add(pupilL);
    pupilGroupR.add(pupilR);

    const shineGeo = new THREE.SphereGeometry(0.03, 8, 8);
    const shineL = new THREE.Mesh(shineGeo, eyeWhiteMat);
    shineL.position.set(0.03, 0.03, 0.06);
    const shineR = new THREE.Mesh(shineGeo, eyeWhiteMat);
    shineR.position.set(0.03, 0.03, 0.06);
    pupilGroupL.add(shineL);
    pupilGroupR.add(shineR);

    // 5. Scarf
    const scarfGroup = new THREE.Group();
    scarfGroup.position.set(0, 0.44, 0);
    mascotGroup.add(scarfGroup);

    const scarfRingGeo = new THREE.TorusGeometry(0.5, 0.09, 12, 26);
    scarfRingGeo.rotateX(Math.PI / 2);
    const scarfRingRed = new THREE.Mesh(scarfRingGeo, taisRedMat);
    scarfGroup.add(scarfRingRed);

    const stripeGeo = new THREE.CylinderGeometry(0.51, 0.51, 0.04, 26);
    const stripeYellow = new THREE.Mesh(stripeGeo, taisYellowMat);
    stripeYellow.position.y = 0.02;
    const stripeBlack = new THREE.Mesh(stripeGeo, taisBlackMat);
    stripeBlack.position.y = -0.02;
    scarfGroup.add(stripeYellow, stripeBlack);

    const scarfTailGeo = new THREE.BoxGeometry(0.2, 0.48, 0.05);
    const scarfTail = new THREE.Mesh(scarfTailGeo, taisRedMat);
    scarfTail.position.set(0.18, -0.24, 0.48);
    scarfTail.rotation.z = -0.15;
    scarfTail.rotation.y = 0.15;
    scarfGroup.add(scarfTail);

    const scarfFringeGeo = new THREE.BoxGeometry(0.21, 0.08, 0.06);
    const scarfFringe = new THREE.Mesh(scarfFringeGeo, taisYellowMat);
    scarfFringe.position.set(0.21, -0.48, 0.48);
    scarfGroup.add(scarfFringe);

    // 6. Arms & Map
    const leftArmGroup = new THREE.Group();
    leftArmGroup.position.set(-0.52, 0.02, 0.05);
    mascotGroup.add(leftArmGroup);

    const armGeo = new THREE.CylinderGeometry(0.09, 0.08, 0.48, 12);
    const armL = new THREE.Mesh(armGeo, skinMaterial);
    armL.position.set(-0.12, -0.18, 0.15);
    armL.rotation.z = -0.4;
    armL.rotation.x = -0.6;
    leftArmGroup.add(armL);

    const mapGroup = new THREE.Group();
    mapGroup.position.set(-0.25, -0.32, 0.35);
    mapGroup.rotation.x = 0.4;
    mapGroup.rotation.y = 0.3;
    leftArmGroup.add(mapGroup);

    const mapSheetGeo = new THREE.BoxGeometry(0.42, 0.32, 0.02);
    const mapSheet = new THREE.Mesh(mapSheetGeo, mapPaperMat);
    mapGroup.add(mapSheet);

    const mapTitleGeo = new THREE.BoxGeometry(0.36, 0.06, 0.03);
    const mapTitle = new THREE.Mesh(mapTitleGeo, taisRedMat);
    mapTitle.position.set(0, 0.1, 0.01);
    mapGroup.add(mapTitle);

    const rightArmGroup = new THREE.Group();
    rightArmGroup.position.set(0.52, 0.08, 0.05);
    mascotGroup.add(rightArmGroup);

    const armR = new THREE.Mesh(armGeo, skinMaterial);
    armR.position.set(0.15, -0.15, 0);
    armR.rotation.z = -0.6;
    rightArmGroup.add(armR);

    const handGeo = new THREE.SphereGeometry(0.11, 10, 10);
    const handR = new THREE.Mesh(handGeo, skinMaterial);
    handR.position.set(0.26, -0.34, 0);
    rightArmGroup.add(handR);

    // 7. Tail
    const tailGroup = new THREE.Group();
    tailGroup.position.set(0, -0.65, -0.25);
    mascotGroup.add(tailGroup);

    const tailGeo1 = new THREE.CylinderGeometry(0.35, 0.2, 0.55, 12);
    tailGeo1.rotateX(-Math.PI / 4);
    const tailSeg1 = new THREE.Mesh(tailGeo1, skinMaterial);
    tailSeg1.position.set(0, -0.15, -0.2);
    tailGroup.add(tailSeg1);

    const tailGeo2 = new THREE.CylinderGeometry(0.18, 0.04, 0.55, 12);
    tailGeo2.rotateX(-Math.PI / 3);
    const tailSeg2 = new THREE.Mesh(tailGeo2, skinMaterial);
    tailSeg2.position.set(0, -0.4, -0.52);
    tailGroup.add(tailSeg2);

    for (let i = 0; i < 4; i++) {
      const spikeGeo = new THREE.ConeGeometry(0.065, 0.14, 4);
      const spike = new THREE.Mesh(spikeGeo, taisYellowMat);
      spike.position.set(0, 0.1 + i * 0.24, -0.36);
      spike.rotation.x = 0.5;
      mascotGroup.add(spike);
    }

    // --- ANIMATIONS & MOUSE TRACKING ---
    let mouseX = 0;
    let mouseY = 0;
    let targetRotX = 0;
    let targetRotY = 0;

    const handleMouseMove = (event) => {
      const windowHalfX = window.innerWidth / 2;
      const windowHalfY = window.innerHeight / 2;
      mouseX = (event.clientX - windowHalfX) / windowHalfX;
      mouseY = (event.clientY - windowHalfY) / windowHalfY;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Respect the user's reduced-motion preference: keep the mascot visible
    // and still responsive to clicks/speech, but drop the constant ambient
    // idle float/wave/tail-sway loop that runs even when nobody is interacting.
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const clock = new THREE.Clock();
    let jumpTime = 0;
    let isJumpingActive = false;
    let animId = null;

    const animate = () => {
      const live = liveStateRef.current;

      // Don't render while minimized (the canvas is hidden); the effect on
      // `isMinimized` restarts the loop through loopControlRef.
      if (live.isMinimized) {
        animId = null;
        return;
      }

      animId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      if (prefersReducedMotion) {
        // Hold a calm resting pose instead of the constant idle animation.
        mascotGroup.position.y = -0.12;
        rightArmGroup.rotation.z = 0.45;
        rightArmGroup.rotation.x = 0;
      } else {
        // 1. Idle Floating Motion
        mascotGroup.position.y = Math.sin(elapsedTime * 2.2) * 0.07 - 0.12;

        // 2. Friendly Waving Arm Animation
        rightArmGroup.rotation.z = Math.sin(elapsedTime * 4.5) * 0.35 + 0.45;
        rightArmGroup.rotation.x = Math.cos(elapsedTime * 3.5) * 0.15;
      }

      // 3. Mouth Animation when Speaking
      if (live.isSpeaking) {
        jawGroup.rotation.x = Math.sin(elapsedTime * 14) * 0.18 + 0.08;
      } else {
        jawGroup.rotation.x = THREE.MathUtils.lerp(jawGroup.rotation.x, 0, 0.1);
      }

      // 4. Left Arm & Map Movement
      if (live.isInspectingMap) {
        leftArmGroup.rotation.x = THREE.MathUtils.lerp(leftArmGroup.rotation.x, 0.5, 0.1);
        leftArmGroup.rotation.y = THREE.MathUtils.lerp(leftArmGroup.rotation.y, 0.4, 0.1);
      } else {
        leftArmGroup.rotation.x = THREE.MathUtils.lerp(leftArmGroup.rotation.x, Math.sin(elapsedTime * 2) * 0.08, 0.08);
        leftArmGroup.rotation.y = THREE.MathUtils.lerp(leftArmGroup.rotation.y, 0, 0.08);
      }

      // 5. Tail Swaying
      tailGroup.rotation.y = prefersReducedMotion ? 0 : Math.sin(elapsedTime * 2.8) * 0.25;

      // 6. Head & Eye Cursor Tracking
      targetRotY = mouseX * 0.45;
      targetRotX = mouseY * 0.28;

      headGroup.rotation.y += (targetRotY - headGroup.rotation.y) * 0.08;
      headGroup.rotation.x += (targetRotX - headGroup.rotation.x) * 0.08;

      pupilGroupL.position.x = -0.23 + mouseX * 0.035;
      pupilGroupL.position.y = 0.02 - mouseY * 0.035;
      pupilGroupR.position.x = 0.23 + mouseX * 0.035;
      pupilGroupR.position.y = 0.02 - mouseY * 0.035;

      // 7. Jump & Spin Action
      if (isJumpingActive) {
        jumpTime += 0.075;
        mascotGroup.position.y += Math.sin(jumpTime * Math.PI) * 0.65;
        mascotGroup.rotation.y = jumpTime * Math.PI * 2;

        if (jumpTime >= 1) {
          isJumpingActive = false;
          mascotGroup.rotation.y = 0;
          jumpTime = 0;
        }
      }

      renderer.render(scene, camera);
    };

    const startLoop = () => {
      if (animId === null) animId = requestAnimationFrame(animate);
    };
    loopControlRef.current = { start: startLoop };
    startLoop();

    // Canvas Click Trigger
    const handleCanvasClick = () => {
      isJumpingActive = true;
      jumpTime = 0;
      startLoop();

      const live = liveStateRef.current;
      if (!live.soundEnabled) return;

      const tips = getTips(live.language);
      playSoundEffect(audioCtxRef, 'bounce');
      speakTip(tips[live.currentTipIndex % tips.length], live.language, setIsSpeaking);
    };

    const canvasEl = renderer.domElement;
    canvasEl.style.cursor = 'pointer';
    canvasEl.addEventListener('click', handleCanvasClick);

    // Cleanup
    return () => {
      if (animId !== null) cancelAnimationFrame(animId);
      loopControlRef.current = null;
      window.removeEventListener('mousemove', handleMouseMove);
      canvasEl.removeEventListener('click', handleCanvasClick);

      // renderer.dispose() does not free geometries or materials, and the
      // WebGL context otherwise lingers until garbage collection.
      scene.traverse((object) => {
        object.geometry?.dispose();
        const materials = Array.isArray(object.material) ? object.material : [object.material];
        materials.forEach((material) => material?.dispose());
      });
      renderer.dispose();
      renderer.forceContextLoss();

      if (canvasEl.parentNode === container) {
        container.removeChild(canvasEl);
      }
    };
  }, []);

  const handleNextTip = () => {
    const nextIdx = (currentTipIndex + 1) % tipsList.length;
    setCurrentTipIndex(nextIdx);
    playEffect('tip');
    sayTip(tipsList[nextIdx]);
  };

  const toggleInspectMap = () => {
    setIsInspectingMap(!isInspectingMap);
    playEffect('map');
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end pointer-events-none select-none transition-all duration-300">
      {/* Speech Bubble / Travel Assistant Card */}
      {!isMinimized && showSpeechBubble && (
        <div className="pointer-events-auto mb-3 max-w-xs w-76 rounded-3xl border border-blue-200/90 bg-white/95 p-4 shadow-2xl backdrop-blur-md transition-all duration-300 transform animate-in fade-in slide-in-from-bottom-3">
          {/* Header Badge */}
          <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-2">
            <div className="flex items-center space-x-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-white font-extrabold text-xs shadow-sm">
                3D
              </span>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-black text-slate-900 text-sm">Lafaek</span>
                  {isSpeaking ? (
                    <span className="text-[10px] font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-300 animate-pulse flex items-center gap-1">
                      <Volume1 className="h-3 w-3" /> Berbicara...
                    </span>
                  ) : (
                    <span className="text-[10px] font-extrabold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200/60">
                      Official Mascot
                    </span>
                  )}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowSpeechBubble(false)}
              className="text-slate-400 hover:text-slate-600 text-xs p-1 rounded-full hover:bg-slate-100"
              title="Sembunyikan Pesan"
              aria-label="Sembunyikan Pesan"
            >
              ✕
            </button>
          </div>

          {/* Tip Content */}
          <p className="text-xs leading-relaxed font-medium text-slate-700 min-h-[46px] flex items-center">
            {tipsList[currentTipIndex]}
          </p>

          {/* Action buttons */}
          <div className="mt-3 flex items-center justify-between gap-1.5 pt-2.5 border-t border-slate-100">
            <button
              onClick={handleNextTip}
              className="flex items-center gap-1 text-[11px] font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 px-2.5 py-1.5 rounded-xl transition"
            >
              <Sparkles className="h-3 w-3 text-blue-600" />
              Tip Lainnya
            </button>

            <button
              onClick={toggleInspectMap}
              className="flex items-center gap-1 text-[11px] font-bold text-amber-800 bg-amber-50 hover:bg-amber-100 px-2.5 py-1.5 rounded-xl border border-amber-200/60 transition"
              title="Lihat Peta Lafaek"
            >
              <Map className="h-3 w-3 text-amber-600" />
              Peta Lafaek
            </button>

            {onOpenMicroletGuide && (
              <button
                onClick={onOpenMicroletGuide}
                className="flex items-center gap-1 text-[11px] font-bold text-white bg-blue-600 hover:bg-blue-700 px-2.5 py-1.5 rounded-xl shadow-sm transition"
              >
                <Compass className="h-3 w-3" />
                Angkot
              </button>
            )}
          </div>
        </div>
      )}

      {/* 3D WebGL Canvas Container & Floating Controls */}
      <div className="pointer-events-auto relative flex flex-col items-end justify-center">
        {/* Full 3D Canvas Group */}
        <div
          className={`relative group transition-all duration-300 transform ${
            isMinimized
              ? 'h-0 w-0 opacity-0 overflow-hidden pointer-events-none scale-50'
              : 'h-48 w-44 opacity-100 scale-100'
          }`}
        >
          {/* 3D WebGL Mount */}
          <div
            ref={mountRef}
            role="button"
            tabIndex={0}
            aria-label="Lafaek, maskot RotaTL. Tekan untuk melihatnya melompat & mendengar tip perjalanan."
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                mountRef.current?.querySelector('canvas')?.click();
              }
            }}
            className="w-44 h-48 cursor-pointer filter drop-shadow-2xl transition-transform duration-300 hover:scale-105 active:scale-95 outline-none focus-visible:ring-4 focus-visible:ring-blue-400/60 rounded-2xl"
            title="Klik Lafaek untuk melihatnya melompat & berbicara!"
          />

          {/* Floating action buttons bar */}
          <div className="absolute -top-3 left-0 right-0 flex items-center justify-center gap-1.5 opacity-90 transition group-hover:opacity-100">
            <button
              onClick={toggleSound}
              className={`flex h-7 w-7 items-center justify-center rounded-full shadow-md border transition ${
                soundEnabled
                  ? 'bg-blue-600 text-white border-blue-500'
                  : 'bg-white/90 text-slate-400 border-slate-200/80 hover:text-slate-600'
              }`}
              title={soundEnabled ? 'Matikan Suara & Suara Bicara' : 'Aktifkan Suara & Suara Bicara'}
            >
              {soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            </button>

            <button
              onClick={() => setShowSpeechBubble(!showSpeechBubble)}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-slate-600 shadow-md border border-slate-200/80 hover:bg-blue-50 hover:text-blue-600 transition"
              title="Tampilkan / Sembunyikan Tips"
            >
              <MessageCircle className="h-3.5 w-3.5" />
            </button>

            <button
              onClick={() => {
                setIsMinimized(true);
                if ('speechSynthesis' in window) window.speechSynthesis.cancel();
              }}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-slate-600 shadow-md border border-slate-200/80 hover:bg-blue-50 hover:text-blue-600 transition"
              title="Kecilkan Maskot"
            >
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Minimized State Floating Button */}
        {isMinimized && (
          <button
            onClick={() => {
              setIsMinimized(false);
              setShowSpeechBubble(true);
              playEffect('bounce');
              sayTip(tipsList[currentTipIndex]);
            }}
            className="flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2.5 text-xs font-bold text-white shadow-2xl hover:bg-blue-700 hover:scale-105 active:scale-95 transition-all duration-300 border-2 border-blue-400/50 animate-in fade-in zoom-in-95"
          >
            <span className="text-base">🐊</span>
            <span>Lafaek 3D</span>
            <ChevronUp className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
