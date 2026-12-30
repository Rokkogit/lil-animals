// Opens the back camera into `video` and returns a one-hand MediaPipe tracker.
const MP = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.5.0';
const MODEL = 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';

export async function openHand(video, status) {
  if (!navigator.mediaDevices?.getUserMedia) throw new Error('This browser is not giving the page a camera. Open the https link in Safari or Chrome.');
  const stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 } } });
  try {
    video.srcObject = stream; await video.play();
    status('Loading hand tracking. The first time can take a little while.');
    const { FilesetResolver, HandLandmarker } = await import(MP + '/vision_bundle.mjs');
    const files = await FilesetResolver.forVisionTasks(MP + '/wasm');
    const make = delegate => HandLandmarker.createFromOptions(files, { baseOptions: { modelAssetPath: MODEL, delegate }, runningMode: 'VIDEO', numHands: 1 });
    return await make('GPU').catch(() => make('CPU'));
  } catch (e) { stream.getTracks().forEach(t => t.stop()); throw e; }
}

export const whyNot = e => e.name === 'NotAllowedError'
  ? 'The camera was blocked. Allow it in your browser settings and try again, or use touch.'
  : 'Hand tracking did not start: ' + e.message;

// lm: 21 MediaPipe points. aspect = video width / height, so distances are not skewed.
export function gesture(lm, aspect, was) {
  const d = (a, b) => Math.hypot((lm[a].x - lm[b].x) * aspect, lm[a].y - lm[b].y);
  const up = [[8, 6], [12, 10], [16, 14], [20, 18]].filter(([tip, mid]) => d(tip, 0) > d(mid, 0)).length;
  if (was !== 'pinch' && up === 0) return 'none';
  // Two thresholds so holding on is easier than grabbing, and an animal is not dropped by a wobble.
  if (d(4, 8) / (d(0, 9) || 1) < (was === 'pinch' ? 0.6 : 0.35)) return 'pinch';
  return up === 4 ? 'palm' : 'none';
}

// Wrist to middle knuckle is about 9 cm, so its size on screen says how far away the hand is, in metres.
export const handDepth = (spanPx, focalPx) => Math.min(0.9, Math.max(0.3, (focalPx * 0.09) / Math.max(spanPx, 1)));

// Closest spot within reach of x,y. spots: { x, y, r } in pixels.
export function nearest(spots, x, y) {
  let best = null, far = Infinity;
  for (const s of spots) { const d = Math.hypot(s.x - x, s.y - y); if (d < Math.max(60, s.r * 1.7) && d < far) { best = s; far = d; } }
  return best;
}
