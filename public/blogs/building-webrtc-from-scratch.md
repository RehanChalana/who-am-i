# Building a WebRTC Video Chat from Scratch

WebRTC is one of those technologies that sounds simple on the surface but hides enormous complexity underneath. Here's what I learned building a peer-to-peer video chat application.

## The Architecture

At its core, WebRTC enables direct browser-to-browser communication. But "direct" is misleading — you still need:

1. **A signaling server** to exchange connection metadata (SDP offers/answers)
2. **STUN servers** to discover your public IP address
3. **TURN servers** as a fallback when direct connections fail (which happens more often than you'd think)

## The Signaling Dance

The most confusing part of WebRTC is the signaling process. Here's the simplified flow:

```
Peer A                    Server                    Peer B
  |--- create offer -------->|                        |
  |                          |--- forward offer ----->|
  |                          |<--- create answer -----|
  |<--- forward answer ------|                        |
  |--- ICE candidates ------>|                        |
  |                          |--- ICE candidates ---->|
  |<=============== P2P Connection =================>|
```

I used **Socket.IO** for the signaling server since it handles WebSocket connections with automatic reconnection.

## Challenges I Faced

### NAT Traversal
Most users are behind NATs, which means their devices don't have public IP addresses. STUN helps discover the public IP, but symmetric NATs (common in corporate networks) block even that. That's where TURN servers come in — they relay all traffic through a server, which defeats the purpose of P2P but at least makes it work.

### Media Stream Management
Handling camera and microphone permissions, switching devices mid-call, and managing stream tracks when users mute/unmute required careful state management.

```typescript
const stream = await navigator.mediaDevices.getUserMedia({
  video: { width: 1280, height: 720 },
  audio: { echoCancellation: true, noiseSuppression: true }
});
```

### Screen Sharing
Adding screen sharing meant replacing video tracks on an active connection without renegotiating the entire peer connection. The `replaceTrack()` API made this possible.

## Key Takeaways

- **Always have a TURN server fallback** — direct connections fail in ~20% of real-world scenarios
- **Test on mobile early** — mobile browsers handle WebRTC differently
- **ICE candidate trickling** significantly improves connection time vs. waiting for all candidates

## What's Next

I'm planning to add multi-participant rooms using an SFU (Selective Forwarding Unit) architecture instead of mesh topology, which doesn't scale beyond 4-5 participants.

---

*The full source code is available on my GitHub. PRs welcome!*
