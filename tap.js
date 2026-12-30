/* hands the sound to engine.js in 20 ms pieces, at 16 kHz */
registerProcessor('tap', class extends AudioWorkletProcessor {
  constructor() { super(); this.b = new Float32Array(320); this.n = 0; }
  process(inp) {
    const x = inp[0] && inp[0][0]; if (!x) return true;
    for (let i = 0; i < x.length; i++) { this.b[this.n++] = x[i]; if (this.n === 320) { this.port.postMessage(this.b); this.b = new Float32Array(320); this.n = 0; } }
    return true;
  }
});
