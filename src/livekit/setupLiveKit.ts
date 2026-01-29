import { registerGlobals } from '@livekit/react-native';

// 🔥 This must run before any WebRTC / LiveKit code
export function setupLiveKit() {
  registerGlobals();
}
