const VoiceChat = {
  stream: null,
  peer: null,
  active: false,

  async toggle(btn) {
    if (this.active) {
      this.stop(btn);
      return;
    }
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      this.peer = new RTCPeerConnection();
      this.stream.getTracks().forEach((t) =&gt; this.peer.addTrack(t, this.stream));
      this.active = true;
      btn.textContent = "🎤 Açık";
    } catch (err) {
      alert("Mikrofon izni alınamadı: " + err.message);
    }
  },

  stop(btn) {
    if (this.stream) {
      this.stream.getTracks().forEach((t) =&gt; t.stop());
      this.stream = null;
    }
    if (this.peer) {
      this.peer.close();
      this.peer = null;
    }
    this.active = false;
    btn.textContent = "🎤 Kapalı";
  }
};

window.addEventListener("DOMContentLoaded", () =&gt; {
  const micBtn = document.getElementById("mic-btn");
  if (micBtn) micBtn.onclick = () =&gt; VoiceChat.toggle(micBtn);
});
