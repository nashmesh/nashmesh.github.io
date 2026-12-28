<h1 class="page-title-with-logo"><img src="../../static/images/meshcore-logo.png" class="page-title-logo" alt="MeshCore">MeshCore</h1>

## Basic Setup { #quick-setup }

<p style="font-size:0.85em;color:#76869a">Updated for official MeshCore firmware 1.19.0 and app 1.52.0 (December 2026). For older firmware, menu labels and available settings may differ. <a href="https://docs.meshcore.io/">Official documentation</a> · <a href="https://apps.apple.com/us/app/meshcore/id6742354151">iOS app</a> · <a href="https://play.google.com/store/apps/details?id=com.liamcottle.meshcore.android">Android app</a>.</p>

<div class="content-section content-section--a">
<h4>Companion</h4>
<ol class="meshcore-steps">
<li><div class="meshcore-step-text">Attach the correct antenna. Use the <a href="https://flasher.meshcore.io">MeshCore Web Flasher</a> to select your exact hardware and latest stable <strong>Companion (BLE)</strong> firmware. Back up settings and identity before upgrading; do not erase an existing MeshCore node just to update it.</div></li>
<li><div class="meshcore-step-text">Open the official MeshCore app, connect to your node via Bluetooth, and complete onboarding. Give your node a recognizable name. Share your location only if you want it included in adverts. Change any known default BLE PIN when supported.</div></li>
<li><div class="meshcore-step-text">In <strong>Settings → Radio Settings</strong> (Configure Radio), select the USA/Canada preset and verify Nashville’s values. Tap the check mark to save.</div>
<div class="fc-settings-list" style="margin:0.3rem 0 0.5rem">
  <div class="fc-setting"><span class="fc-setting-label">Frequency</span><span class="fc-setting-value">910.525 MHz</span></div>
  <div class="fc-setting"><span class="fc-setting-label">Bandwidth</span><span class="fc-setting-value">62.5 kHz</span></div>
  <div class="fc-setting"><span class="fc-setting-label">Spreading Factor</span><span class="fc-setting-value">7</span></div>
  <div class="fc-setting fc-setting--last"><span class="fc-setting-label">Coding Rate</span><span class="fc-setting-value">5</span></div>
</div></li>
<li><div class="meshcore-step-text">Open <strong>Settings → Network Settings → Default Path Hash Size → 2-byte (max 32 hops)</strong>. Save it after selecting the radio preset, since presets can change the hash size. Requires firmware 1.14+; older repeaters may drop 2-byte packets.</div></li>
<li><div class="meshcore-step-text">Tap the advert/signal icon to announce yourself. Send a zero-hop advert for nearby nodes or a flood advert to reach further. Say hello in Public or try a message on <code>#test</code>; add contacts from Discover for direct messages. To immediately find repeaters you can reach directly, tap <strong>⋯ → Tools → Discover Nearby Nodes → Discover Repeaters</strong>. The results show live link metrics; tap Add for a repeater you want in Contacts.</div></li>
</ol>
<p style="font-size:0.85em;color:#76869a;margin:0.6rem 0 0">Optional: regions are not required to get started. See <a href="#regions">Regions</a> for per-channel scoping; leave default scope unset until your intended routes are confirmed.</p>
</div>

<div class="content-section content-section--a" style="margin-top:0.5rem">
<h4>Repeater</h4>
<ol class="meshcore-steps">
<li><div class="meshcore-step-text">Attach the correct antenna and flash the latest stable <strong>Repeater</strong> firmware for your exact board using the <a href="https://flasher.meshcore.io">MeshCore Web Flasher</a>. Back up existing configuration and identity before any firmware update.</div></li>
<li><div class="meshcore-step-text">Keep the node connected by USB. Open the <a href="https://config.meshcore.io/">MeshCore USB configurator</a>, connect to its serial port, give it a name and (for a fixed site) set its coordinates. Set a unique admin password before deployment. Leave guest access open only if you intend to share public owner information and status.</div></li>
<li><div class="meshcore-step-text">Set the radio to NashMesh’s preset and reboot. You can use the configurator or enter these individual commands in its Console:</div>
<div class="copyable-code"><pre style="padding-right:5.6rem !important;white-space:pre-wrap;overflow-wrap:anywhere"><code style="white-space:inherit;overflow-wrap:inherit">set radio 910.525,62.5,7,5</code></pre></div>
<div class="copyable-code"><pre style="padding-right:5.6rem !important;white-space:pre-wrap;overflow-wrap:anywhere"><code style="white-space:inherit;overflow-wrap:inherit">reboot</code></pre></div>
<div class="copyable-code"><pre style="padding-right:5.6rem !important;white-space:pre-wrap;overflow-wrap:anywhere"><code style="white-space:inherit;overflow-wrap:inherit">get radio</code></pre></div></li>
<li><div class="meshcore-step-text">Set the advert path hash to 2 bytes, and confirm repeating is enabled (if it reports off on an intended repeater, set it on using the configurator). The setting only controls the repeater’s own adverts; firmware 1.14+ forwards all supported hash sizes.</div>
<div class="copyable-code"><pre style="padding-right:5.6rem !important;white-space:pre-wrap;overflow-wrap:anywhere"><code style="white-space:inherit;overflow-wrap:inherit">set path.hash.mode 1</code></pre></div>
<div class="copyable-code"><pre style="padding-right:5.6rem !important;white-space:pre-wrap;overflow-wrap:anywhere"><code style="white-space:inherit;overflow-wrap:inherit">get repeat</code></pre></div></li>
<li><div class="meshcore-step-text">Set the proposed NashMesh repeater advert intervals: zero-hop every 240 minutes (4 hours) and flood every 47 hours. This preserves passive local discovery while reducing shared airtime on the interconnected eastern mesh.</div>
<div class="copyable-code"><pre style="padding-right:5.6rem !important;white-space:pre-wrap;overflow-wrap:anywhere"><code style="white-space:inherit;overflow-wrap:inherit">set advert.interval 240</code></pre></div>
<div class="copyable-code"><pre style="padding-right:5.6rem !important;white-space:pre-wrap;overflow-wrap:anywhere"><code style="white-space:inherit;overflow-wrap:inherit">set flood.advert.interval 47</code></pre></div></li>
<li><div class="meshcore-step-text">Set public owner contact information (replace the example). Check the clock before deployment; use the remote app’s clock sync if needed.</div>
<div class="copyable-code"><pre style="padding-right:5.6rem !important;white-space:pre-wrap;overflow-wrap:anywhere"><code style="white-space:inherit;overflow-wrap:inherit">set owner.info N0CALL | contact | site name</code></pre></div></li>
<li><div class="meshcore-step-text">Send an advert, then confirm the repeater is discovered and you can log in over the mesh using your new password. Export the final configuration and store the identity securely.</div></li>
</ol>
<p style="font-size:0.85em;color:#76869a;margin:0.6rem 0 0">Optional: <a href="#repeater-setup">add the proposed region hierarchy</a> after confirming the expected scopes. Advanced tuning is <strong>not required or recommended for every node</strong>; start with the firmware defaults. See <a href="#advanced-settings">Advanced Settings</a> below for reference.</p>
</div>

---

## Guide

<p>Reference material for anyone interested in how MeshCore works. The basic setup above is all you need to start; the tuning controls are optional.</p>

<p style="font-size:0.85em;color:#76869a;margin:0 0 1rem">Want the full reference in print? <a href="#field-cards">Download the Field Cards PDF ↓</a></p>

### Radio & Channel

##### Radio Settings

<div class="fc-card-header meshcore-card-meta">
  <div class="fc-badges">
    <span class="fc-badge fc-badge--green">PRESET <strong>USA/Canada</strong></span>
    <span class="fc-badge">FREQ <strong>910.525 MHz</strong></span>
    <span class="fc-badge">BW <strong>62.5 kHz</strong></span>
    <span class="fc-badge">SF <strong>7</strong></span>
    <span class="fc-badge">CR <strong>5</strong></span>
    <span class="fc-badge">RULE <strong>must match the mesh</strong></span>
  </div>
</div>

<div class="content-section content-section--b">
  <div class="fc-steps-grid">
    <div class="fc-steps-col">
      <h4>Companion app</h4>
      <ol class="meshcore-steps">
<li><div class="meshcore-step-text">Select <strong>USA/Canada</strong> under Radio Settings, then verify the values.</div></li>
      <li><div class="meshcore-step-text">Confirm frequency <strong>910.525</strong>, bandwidth <strong>62.5</strong>, SF <strong>7</strong>, CR <strong>5</strong>.</div></li>
      <li><div class="meshcore-step-text">Match frequency, bandwidth and spreading factor across the mesh. CR5 is the NashMesh default, but coding rate may vary by packet.</div></li>
</ol>
    </div>
    <div class="fc-steps-col">
      <h4>Repeater (CLI)</h4>
      <ol class="meshcore-steps">
<li><div class="meshcore-step-text">Set all four radio params in one command, then reboot to apply.</div>
      <div class="copyable-code" style="margin-top:0.5rem"><pre><code>set radio 910.525,62.5,7,5</code></pre></div>
      <div class="copyable-code"><pre><code>reboot</code></pre></div>
      <div class="copyable-code"><pre><code>get radio</code></pre></div></li>
</ol>
    </div>
  </div>
  <p>Frequency, bandwidth and spreading factor together define a LoRa <strong>channel</strong>. If these do not match, ordinary MeshCore nodes generally cannot communicate. Coding rate is described separately below.</p>
  <div class="fc-diagram">
    <svg viewBox="0 0 820 150" role="img" style="width:100%;display:block">
      <g font-family="'Fira Mono',monospace" font-size="14">
        <text x="20" y="24" fill="#37e08a" font-weight="700">MATCH → linked</text>
        <g fill="#0c1118" stroke="#37e08a" stroke-width="2"><circle cx="115" cy="74" r="21"/><circle cx="300" cy="74" r="21"/></g>
        <circle cx="115" cy="74" r="3.6" fill="#37e08a"/><circle cx="300" cy="74" r="3.6" fill="#37e08a"/>
        <line x1="138" y1="74" x2="277" y2="74" stroke="#37e08a" stroke-width="2.6"/>
        <g stroke="#37e08a" stroke-width="1.6" opacity=".55" fill="none"><path d="M192 60 q15 -11 30 0"/><path d="M192 88 q15 11 30 0"/></g>
        <text x="115" y="113" text-anchor="middle" fill="#9bf0c4" font-size="15" font-weight="700">910.525</text>
        <text x="300" y="113" text-anchor="middle" fill="#9bf0c4" font-size="15" font-weight="700">910.525</text>
        <text x="115" y="133" text-anchor="middle" fill="#6f8a7e" font-size="12.5">62.5 · SF7</text>
        <text x="300" y="133" text-anchor="middle" fill="#6f8a7e" font-size="12.5">62.5 · SF7</text>
        <line x1="410" y1="14" x2="410" y2="140" stroke="#1f2a37"/>
        <text x="442" y="24" fill="#ff6678" font-weight="700">MISMATCH → silence</text>
        <g fill="#0c1118" stroke="#2c3a4d" stroke-width="2"><circle cx="540" cy="74" r="21"/><circle cx="740" cy="74" r="21"/></g>
        <circle cx="540" cy="74" r="3.6" fill="#6b7785"/><circle cx="740" cy="74" r="3.6" fill="#ff6678"/>
        <line x1="563" y1="74" x2="717" y2="74" stroke="#ff4d63" stroke-width="2.2" stroke-dasharray="3,7"/>
        <text x="640" y="82" text-anchor="middle" fill="#ff6678" font-size="23" font-weight="700">✕</text>
        <text x="540" y="113" text-anchor="middle" fill="#c9d6e3" font-size="15" font-weight="700">910.525</text>
        <text x="740" y="113" text-anchor="middle" fill="#ff9aa6" font-size="15" font-weight="700">915.0</text>
        <text x="540" y="133" text-anchor="middle" fill="#6b7785" font-size="12.5">62.5 · SF7</text>
        <text x="740" y="133" text-anchor="middle" fill="#ff8593" font-size="12.5">62.5 · SF7</text>
      </g>
      <g class="nm-fx nm-anim-layer">
        <circle class="nm-fx nm-ping" cx="115" cy="74" r="21" fill="none" stroke="#37e08a" stroke-width="1.8">
          <animate attributeName="r" values="21;51" dur="2.6s" begin="-0.0s" repeatCount="indefinite" calcMode="spline" keyTimes="0;1" keySplines="0.2 0 0.4 1"/>
          <animate attributeName="opacity" values="0.55;0" dur="2.6s" begin="-0.0s" repeatCount="indefinite"/>
        </circle>
        <circle class="nm-fx nm-ping" cx="115" cy="74" r="21" fill="none" stroke="#37e08a" stroke-width="1.8">
          <animate attributeName="r" values="21;51" dur="2.6s" begin="-1.3s" repeatCount="indefinite" calcMode="spline" keyTimes="0;1" keySplines="0.2 0 0.4 1"/>
          <animate attributeName="opacity" values="0.55;0" dur="2.6s" begin="-1.3s" repeatCount="indefinite"/>
        </circle>
        <circle class="nm-fx nm-pkt" r="3.2" fill="#37e08a" opacity="0.95">
          <animateMotion dur="2.2s" begin="-0.0s" repeatCount="indefinite" calcMode="linear" path="M138 74 L277 74"/>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.14;0.86;1" dur="2.2s" begin="-0.0s" repeatCount="indefinite"/>
        </circle>
        <circle class="nm-fx nm-pkt" r="3.2" fill="#37e08a" opacity="0.95">
          <animateMotion dur="2.2s" begin="-1.1s" repeatCount="indefinite" calcMode="linear" path="M138 74 L277 74"/>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.14;0.86;1" dur="2.2s" begin="-1.1s" repeatCount="indefinite"/>
        </circle>
      </g>
    </svg>
    <p class="fc-caption">Match frequency, bandwidth and spreading factor for interoperability.</p>
  </div>
</div>

---

#### Frequency

<div class="fc-card-header meshcore-card-meta">
  <div class="fc-badges">
    <span class="fc-badge fc-badge--green">NASHMESH <strong>910.525 MHz</strong></span>
    <span class="fc-badge">BAND <strong>US 902–928</strong></span>
    <span class="fc-badge">RULE <strong>must match exactly</strong></span>
    <span class="fc-badge">REBOOT <strong>to apply</strong></span>
  </div>
</div>

<div class="content-section content-section--b">
  <p>Frequency is the center of your radio channel: the precise point in the band where every transmission happens. Two radios on different frequencies are like two people on different stations: each is talking, neither hears the other. It's the <strong>first</strong> thing that has to match across the mesh.</p>
  <div class="fc-diagram">
    <svg viewBox="0 0 820 120" role="img" style="width:100%;display:block">
      <g font-family="'Fira Mono',monospace" font-size="14.5">
        <text x="14" y="16" fill="#c6e96b" font-weight="700">US ISM band · 902 – 928 MHz</text>
        <line x1="20" y1="64" x2="660" y2="64" stroke="#3a4757" stroke-width="2"/>
        <line x1="20" y1="58" x2="20" y2="70" stroke="#5a6b7d"/><text x="20" y="90" fill="#76869a" font-size="12">902</text>
        <line x1="660" y1="58" x2="660" y2="70" stroke="#5a6b7d"/><text x="660" y="90" fill="#76869a" font-size="12">928</text>
        <line x1="250" y1="54" x2="250" y2="64" stroke="#a3e635" stroke-width="2.5"/>
        <circle cx="250" cy="54" r="6.5" fill="#a3e635" stroke="#fff" stroke-width="1.5"/>
        <text x="250" y="44" text-anchor="middle" fill="#c6e96b" font-weight="700" font-size="15">910.525</text>
        <text x="250" y="106" text-anchor="middle" fill="#8aa83a" font-size="12.5">the NashMesh channel, everyone tunes here</text>
        <circle cx="730" cy="44" r="18" fill="#0c1118" stroke="#ff4d63" stroke-dasharray="3,4"/><text x="730" y="49" text-anchor="middle" fill="#ff8593" font-size="12">915?</text>
        <text x="730" y="78" text-anchor="middle" fill="#ff6678" font-size="11">wrong freq</text><text x="730" y="92" text-anchor="middle" fill="#ff6678" font-size="11">= unheard</text>
      </g>
      <g class="nm-fx nm-anim-layer">
        <circle class="nm-fx nm-ping" cx="250" cy="54" r="7" fill="none" stroke="#a3e635" stroke-width="1.8">
          <animate attributeName="r" values="7;37" dur="2.4s" begin="-0.0s" repeatCount="indefinite" calcMode="spline" keyTimes="0;1" keySplines="0.2 0 0.4 1"/>
          <animate attributeName="opacity" values="0.55;0" dur="2.4s" begin="-0.0s" repeatCount="indefinite"/>
        </circle>
        <circle class="nm-fx nm-ping" cx="250" cy="54" r="7" fill="none" stroke="#a3e635" stroke-width="1.8">
          <animate attributeName="r" values="7;37" dur="2.4s" begin="-1.2s" repeatCount="indefinite" calcMode="spline" keyTimes="0;1" keySplines="0.2 0 0.4 1"/>
          <animate attributeName="opacity" values="0.55;0" dur="2.4s" begin="-1.2s" repeatCount="indefinite"/>
        </circle>
        <circle class="nm-fx" cx="730" cy="44" r="18" fill="none" stroke="#ff4d63" stroke-dasharray="3,4">
          <animate attributeName="opacity" values="0.2;1;0.2" dur="1.8s" repeatCount="indefinite"/>
        </circle>
      </g>
    </svg>
    <p class="fc-caption">Frequency is the exact point in the band where all transmissions happen. A node elsewhere is on a different station.</p>
  </div>
  <p>Every node (companion or repeater) uses <strong>910.525 MHz</strong>, inside the US 902–928 MHz ISM band that the USA/Canada preset selects. Load the preset first; it puts you in the right band, then confirm the exact frequency.</p>
</div>

---

#### Bandwidth

<div class="fc-card-header meshcore-card-meta">
  <div class="fc-badges">
    <span class="fc-badge fc-badge--green">NASHMESH <strong>62.5 kHz</strong></span>
  </div>
</div>

<div class="content-section content-section--b">
  <p>A <strong>narrow</strong> bandwidth concentrates the signal's energy into less spectrum, so the receiver hears it more easily (more range and sensitivity), but the data rate drops and packets take longer. A <strong>wide</strong> bandwidth spreads energy out: faster data, but shorter reach and it scoops up more background noise.</p>
  <div class="fc-diagram">
    <svg viewBox="0 0 820 190" role="img" style="width:100%;display:block">
      <g font-family="'Fira Mono',monospace" font-size="13.0">
        <text x="20" y="22" fill="#7df0e0" font-weight="700">62.5 kHz: narrow</text>
        <path d="M40 150 C120 150 120 50 160 50 C200 50 200 150 280 150" fill="none" stroke="#2dd4bf" stroke-width="2.5"/>
        <line x1="40" y1="150" x2="280" y2="150" stroke="#2c3a4d"/>
        <text x="40" y="172" fill="#5e8a82">energy concentrated → sensitive · slower</text>
        <line x1="410" y1="20" x2="410" y2="170" stroke="#1f2a37"/>
        <text x="440" y="22" fill="#9aa7b6" font-weight="700">500 kHz: wide</text>
        <path d="M440 150 C520 150 520 95 600 95 C680 95 680 150 760 150" fill="none" stroke="#6f8db0" stroke-width="2.5"/>
        <line x1="440" y1="150" x2="760" y2="150" stroke="#2c3a4d"/>
        <text x="440" y="172" fill="#5e6b7d">energy spread → faster · shorter · noisier</text>
      </g>
      <g class="nm-fx nm-anim-layer">
        <circle class="nm-fx nm-pkt" r="3.6" fill="#2dd4bf" opacity="0.95">
          <animateMotion dur="4.33s" begin="-0.47s" repeatCount="indefinite" calcMode="linear" path="M40 150 C120 150 120 50 160 50 C200 50 200 150 280 150"/>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.14;0.86;1" dur="4.33s" begin="-0.47s" repeatCount="indefinite"/>
        </circle>
        <circle class="nm-fx nm-pkt" r="3.6" fill="#6f8db0" opacity="0.95">
          <animateMotion dur="4.4s" begin="-0.2s" repeatCount="indefinite" calcMode="linear" path="M440 150 C520 150 520 95 600 95 C680 95 680 150 760 150"/>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.14;0.86;1" dur="4.4s" begin="-0.2s" repeatCount="indefinite"/>
        </circle>
      </g>
    </svg>
    <p class="fc-caption">Narrow bandwidth packs the signal into less spectrum, easier to hear but slower.</p>
  </div>
  <div class="fc-levels">
    <div class="fc-level fc-level--rec">
      <div class="fc-level-pick">★ NASHMESH</div>
      <div class="fc-level-name">62.5</div>
      <div class="fc-level-tag">kHz · narrow</div>
      <div class="fc-level-rows">
        <div class="fc-level-row"><span>reach</span><strong>longest</strong></div>
        <div class="fc-level-row"><span>speed</span><strong>slowest</strong></div>
        <div class="fc-level-row"><span>noise caught</span><strong>least</strong></div>
      </div>
      <p class="fc-level-note">Maximum sensitivity. Paired with fast SF7 for a reach/airtime balance.</p>
    </div>
    <div class="fc-level">
      <div class="fc-level-name" style="color:#76869a">125 / 250</div>
      <div class="fc-level-tag">kHz · mid</div>
      <div class="fc-level-rows">
        <div class="fc-level-row"><span>reach</span><strong>medium</strong></div>
        <div class="fc-level-row"><span>speed</span><strong>faster</strong></div>
        <div class="fc-level-row"><span>noise caught</span><strong>more</strong></div>
      </div>
      <p class="fc-level-note">Common defaults on other meshes; quicker but less sensitive.</p>
    </div>
    <div class="fc-level">
      <div class="fc-level-name" style="color:#7fb0d8">500</div>
      <div class="fc-level-tag">kHz · wide</div>
      <div class="fc-level-rows">
        <div class="fc-level-row"><span>reach</span><strong>shortest</strong></div>
        <div class="fc-level-row"><span>speed</span><strong>fastest</strong></div>
        <div class="fc-level-row"><span>noise caught</span><strong>most</strong></div>
      </div>
      <p class="fc-level-note">High throughput, but pulls in more interference. Not used here.</p>
    </div>
  </div>
</div>


---

#### Spreading Factor

<div class="fc-card-header meshcore-card-meta">
  <div class="fc-badges">
    <span class="fc-badge fc-badge--green">NASHMESH <strong>SF7</strong></span>
    <span class="fc-badge">RULE <strong>each +1 ≈ 2× airtime</strong></span>
  </div>
</div>

<div class="content-section content-section--b">
  <p>A higher SF stretches every symbol over more time, so a receiver can pull a weaker signal out of the noise; that's the extra range. The price: the packet occupies the air far longer (<strong>every step up roughly doubles airtime</strong>) and the data rate drops. Lower SF is the reverse: quick, light on the channel, shorter reach.</p>
  <div class="fc-diagram">
    <svg viewBox="0 0 820 200" role="img" style="width:100%;display:block">
      <defs>
        <linearGradient id="sf-grad" x1="0" x2="1">
          <stop offset="0" stop-color="#ff9f43"/>
          <stop offset="1" stop-color="#5b7fa8"/>
        </linearGradient>
      </defs>
      <g font-family="'Fira Mono',monospace" font-size="13.0">
        <text x="20" y="24" fill="#ffbf80" font-weight="700">SF7: short symbols</text>
        <g stroke="#ff9f43" stroke-width="2" fill="none">
          <path d="M40 90 L70 60 L70 90 L100 60 L100 90 L130 60 L130 90 L160 60 L160 90 L190 60 L190 90"/>
        </g>
        <text x="40" y="112" fill="#6f5a44">fast · cheap airtime · shorter reach</text>
        <line x1="410" y1="20" x2="410" y2="180" stroke="#1f2a37"/>
        <text x="440" y="24" fill="#7fb0d8" font-weight="700">SF12: stretched symbols</text>
        <g stroke="#5b7fa8" stroke-width="2" fill="none">
          <path d="M440 90 L520 60 L520 90 L600 60 L600 90 L680 60 L680 90 L760 60 L760 90"/>
        </g>
        <text x="440" y="112" fill="#5b6b7d">slow · heavy airtime · longest reach</text>
        <text x="20" y="150" fill="#76869a">RANGE &amp; AIRTIME →</text>
        <rect x="20" y="160" width="780" height="10" rx="5" fill="url(#sf-grad)"/>
        <g font-size="11.8" fill="#9aa7b6" text-anchor="middle">
          <circle cx="40" cy="165" r="6" fill="#ff9f43" stroke="#fff" stroke-width="1.5"/>
          <text x="40" y="190" fill="#ffbf80" font-weight="700">SF7</text>
          <text x="270" y="190">SF9</text><circle cx="270" cy="165" r="3" fill="#9aa7b6"/>
          <text x="780" y="190">SF12</text><circle cx="780" cy="165" r="3" fill="#9aa7b6"/>
        </g>
      </g>
      <g class="nm-fx nm-anim-layer">
        <circle class="nm-fx nm-pkt" r="3.6" fill="#ff9f43" opacity="0.95">
          <animateMotion dur="2.55s" begin="-2.01s" repeatCount="indefinite" calcMode="linear" path="M40 90 L70 60 L70 90 L100 60 L100 90 L130 60 L130 90 L160 60 L160 90 L190 60 L190 90"/>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.14;0.86;1" dur="2.55s" begin="-2.01s" repeatCount="indefinite"/>
        </circle>
        <circle class="nm-fx nm-pkt" r="3.6" fill="#5b7fa8" opacity="0.95">
          <animateMotion dur="4.4s" begin="-0.73s" repeatCount="indefinite" calcMode="linear" path="M440 90 L520 60 L520 90 L600 60 L600 90 L680 60 L680 90 L760 60 L760 90"/>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.14;0.86;1" dur="4.4s" begin="-0.73s" repeatCount="indefinite"/>
        </circle>
      </g>
    </svg>
    <p class="fc-caption">Each step up the dial roughly doubles time-on-air. NashMesh sits at the fast end: SF7.</p>
  </div>
  <div class="fc-levels">
    <div class="fc-level fc-level--rec">
      <div class="fc-level-pick">★ NASHMESH</div>
      <div class="fc-level-name">SF7</div>
      <div class="fc-level-tag">fast end</div>
      <div class="fc-level-rows">
        <div class="fc-level-row"><span>reach</span><strong>shorter</strong></div>
        <div class="fc-level-row"><span>airtime</span><strong>lowest</strong></div>
        <div class="fc-level-row"><span>speed</span><strong>fastest</strong></div>
      </div>
      <p class="fc-level-note">Brief packets, channel stays open. Repeater density supplies the distance.</p>
    </div>
    <div class="fc-level">
      <div class="fc-level-name" style="color:#76869a">SF9</div>
      <div class="fc-level-tag">middle</div>
      <div class="fc-level-rows">
        <div class="fc-level-row"><span>reach</span><strong>medium</strong></div>
        <div class="fc-level-row"><span>airtime</span><strong>~4× SF7</strong></div>
        <div class="fc-level-row"><span>speed</span><strong>medium</strong></div>
      </div>
      <p class="fc-level-note">A compromise some sparse rural meshes use. Heavier on the air.</p>
    </div>
    <div class="fc-level">
      <div class="fc-level-name" style="color:#7fb0d8">SF12</div>
      <div class="fc-level-tag">max range</div>
      <div class="fc-level-rows">
        <div class="fc-level-row"><span>reach</span><strong>longest</strong></div>
        <div class="fc-level-row"><span>airtime</span><strong>~30× SF7</strong></div>
        <div class="fc-level-row"><span>speed</span><strong>slowest</strong></div>
      </div>
      <p class="fc-level-note">One slow packet can hog the channel. Wrong choice for a dense metro.</p>
    </div>
  </div>
  <div class="fc-callout">
    <div class="fc-callout-ic">!</div>
    <div>
      <strong>SF is part of the channel, not a personal range boost</strong>
      <p>It's tempting to read "higher SF = more range" and turn it up. But SF must match across the mesh; raise it alone and you simply vanish from the network. Distance is the repeaters' job; your job is short, cheap packets.</p>
    </div>
  </div>
</div>

---

#### Coding Rate

<div class="fc-card-header meshcore-card-meta">
  <div class="fc-badges">
    <span class="fc-badge fc-badge--green">DEFAULT <strong>CR5 (4/5)</strong></span>
    <span class="fc-badge fc-badge--green">PER-PACKET <strong>· mixable</strong></span>
  </div>
</div>

<div class="content-section content-section--b">
  <p>LoRa adds redundant bits so a receiver can rebuild a packet that arrived partly garbled. Coding rate sets how much: <strong>CR5 (4/5)</strong> adds the least (one parity block per four data blocks), so packets are short and fast but tolerate the least corruption. <strong>CR8 (4/8)</strong> adds the most: tough against interference, but each packet takes far longer on the air.</p>
  <div class="fc-diagram">
    <svg viewBox="0 0 820 190" role="img" style="width:100%;display:block">
      <g font-family="'Fira Mono',monospace" font-size="13.0">
        <text x="14" y="20" fill="#76869a">each packet = 4 data blocks + error-correction blocks</text>
        <text x="14" y="52" fill="#8fd0ff" font-weight="700">CR5 (4/5)</text>
        <rect x="150" y="38" width="22" height="22" rx="3" fill="#16314f" stroke="#3a6ea5"/><rect x="176" y="38" width="22" height="22" rx="3" fill="#16314f" stroke="#3a6ea5"/><rect x="202" y="38" width="22" height="22" rx="3" fill="#16314f" stroke="#3a6ea5"/><rect x="228" y="38" width="22" height="22" rx="3" fill="#16314f" stroke="#3a6ea5"/>
        <rect x="254" y="38" width="22" height="22" rx="3" fill="rgba(78,168,255,.18)" stroke="#4ea8ff"/>
        <text x="312" y="52" fill="#5e7187">+1 · lightest, fastest</text>
        <text x="14" y="92" fill="#9aa7b6" font-weight="700">CR6 (4/6)</text>
        <rect x="150" y="78" width="22" height="22" rx="3" fill="#16314f" stroke="#3a6ea5"/><rect x="176" y="78" width="22" height="22" rx="3" fill="#16314f" stroke="#3a6ea5"/><rect x="202" y="78" width="22" height="22" rx="3" fill="#16314f" stroke="#3a6ea5"/><rect x="228" y="78" width="22" height="22" rx="3" fill="#16314f" stroke="#3a6ea5"/>
        <rect x="254" y="78" width="22" height="22" rx="3" fill="rgba(78,168,255,.18)" stroke="#6f8db0"/><rect x="280" y="78" width="22" height="22" rx="3" fill="rgba(78,168,255,.18)" stroke="#6f8db0"/>
        <text x="338" y="92" fill="#5e7187">+2</text>
        <text x="14" y="132" fill="#9aa7b6" font-weight="700">CR7 (4/7)</text>
        <rect x="150" y="118" width="22" height="22" rx="3" fill="#16314f" stroke="#3a6ea5"/><rect x="176" y="118" width="22" height="22" rx="3" fill="#16314f" stroke="#3a6ea5"/><rect x="202" y="118" width="22" height="22" rx="3" fill="#16314f" stroke="#3a6ea5"/><rect x="228" y="118" width="22" height="22" rx="3" fill="#16314f" stroke="#3a6ea5"/>
        <rect x="254" y="118" width="22" height="22" rx="3" fill="rgba(78,168,255,.18)" stroke="#6f8db0"/><rect x="280" y="118" width="22" height="22" rx="3" fill="rgba(78,168,255,.18)" stroke="#6f8db0"/><rect x="306" y="118" width="22" height="22" rx="3" fill="rgba(78,168,255,.18)" stroke="#6f8db0"/>
        <text x="364" y="132" fill="#5e7187">+3</text>
        <text x="14" y="172" fill="#cdb3ff" font-weight="700">CR8 (4/8)</text>
        <rect x="150" y="158" width="22" height="22" rx="3" fill="#16314f" stroke="#3a6ea5"/><rect x="176" y="158" width="22" height="22" rx="3" fill="#16314f" stroke="#3a6ea5"/><rect x="202" y="158" width="22" height="22" rx="3" fill="#16314f" stroke="#3a6ea5"/><rect x="228" y="158" width="22" height="22" rx="3" fill="#16314f" stroke="#3a6ea5"/>
        <rect x="254" y="158" width="22" height="22" rx="3" fill="rgba(78,168,255,.18)" stroke="#9d7bff"/><rect x="280" y="158" width="22" height="22" rx="3" fill="rgba(78,168,255,.18)" stroke="#9d7bff"/><rect x="306" y="158" width="22" height="22" rx="3" fill="rgba(78,168,255,.18)" stroke="#9d7bff"/><rect x="332" y="158" width="22" height="22" rx="3" fill="rgba(78,168,255,.18)" stroke="#9d7bff"/>
        <text x="390" y="172" fill="#5e7187">+4 · heaviest, toughest</text>
      </g>
    </svg>
    <p class="fc-caption">More parity = more interference survived, but every extra block is more time on the air.</p>
  </div>
  <div class="fc-levels">
    <div class="fc-level fc-level--rec">
      <div class="fc-level-pick">★ DEFAULT</div>
      <div class="fc-level-name">CR5</div>
      <div class="fc-level-tag">4 / 5</div>
      <div class="fc-level-rows">
        <div class="fc-level-row"><span>overhead</span><strong>+25%</strong></div>
        <div class="fc-level-row"><span>airtime</span><strong>lowest</strong></div>
        <div class="fc-level-row"><span>resilience</span><strong>basic</strong></div>
      </div>
      <p class="fc-level-note">NashMesh default now that most links are reliable.</p>
    </div>
    <div class="fc-level">
      <div class="fc-level-name" style="color:#76869a">CR6–7</div>
      <div class="fc-level-tag">4/6 – 4/7</div>
      <div class="fc-level-rows">
        <div class="fc-level-row"><span>overhead</span><strong>+50–75%</strong></div>
        <div class="fc-level-row"><span>airtime</span><strong>higher</strong></div>
        <div class="fc-level-row"><span>resilience</span><strong>more</strong></div>
      </div>
      <p class="fc-level-note">Middle ground for moderately noisy links.</p>
    </div>
    <div class="fc-level">
      <div class="fc-level-name" style="color:#cdb3ff">CR8</div>
      <div class="fc-level-tag">4 / 8</div>
      <div class="fc-level-rows">
        <div class="fc-level-row"><span>overhead</span><strong>+100%</strong></div>
        <div class="fc-level-row"><span>airtime</span><strong>highest</strong></div>
        <div class="fc-level-row"><span>resilience</span><strong>max</strong></div>
      </div>
      <p class="fc-level-note">For a marginal far node hardening its hop to the relay.</p>
    </div>
  </div>
  <div class="fc-callout">
    <div class="fc-callout-ic">!</div>
    <div>
      <strong>Coding rate is per-packet: mixing is fine</strong>
      <p>Unlike frequency, bandwidth and spreading factor, CR rides inside each packet's header. Any receiver reads it and adapts, so compatible CR8 and CR5 transmitters can share the same mesh. Successful reception still depends on link quality. Default to CR5; leave a marginal far node on CR8 until its link firms up.</p>
    </div>
  </div>
</div>

---

##### Airtime

<div class="fc-card-header meshcore-card-meta">
  <div class="fc-badges">
    <span class="fc-badge fc-badge--green">TYPE <strong>shared resource</strong></span>
    <span class="fc-badge">RULE <strong>one TX at a time</strong></span>
  </div>
</div>

<div class="content-section content-section--b">
  <p>Every node on NashMesh shares <strong>one</strong> frequency, and radios can't talk over each other. So airtime (how long each packet occupies the channel) is a finite, shared budget. When too many packets compete for the same moment, they <strong>collide and are lost</strong>, and the whole mesh slows down.</p>
  <div class="fc-diagram">
    <svg viewBox="0 0 820 100" role="img" style="width:100%;display:block">
      <g font-family="'Fira Mono',monospace" font-size="14">
        <text x="14" y="20" fill="#76869a">one channel · one transmitter at a time · time is the shared budget →</text>
        <rect x="14" y="30" width="792" height="36" rx="6" fill="#0c1118" stroke="#243349"/>
        <rect x="18" y="34" width="120" height="28" rx="4" fill="rgba(255,122,89,.35)" stroke="#ff7a59"/><text x="78" y="53" text-anchor="middle" fill="#ffcab9" font-size="13">packet</text>
        <rect x="142" y="34" width="70" height="28" rx="4" fill="rgba(255,122,89,.25)" stroke="#ff7a59"/>
        <rect x="216" y="34" width="150" height="28" rx="4" fill="rgba(255,122,89,.35)" stroke="#ff7a59"/><text x="291" y="53" text-anchor="middle" fill="#ffcab9" font-size="10.5">long packet (high SF/CR)</text>
        <rect x="370" y="34" width="60" height="28" rx="4" fill="rgba(255,122,89,.25)" stroke="#ff7a59"/>
        <rect x="470" y="34" width="80" height="28" rx="4" fill="rgba(255,77,99,.4)" stroke="#ff4d63"/>
        <rect x="500" y="34" width="80" height="28" rx="4" fill="rgba(255,77,99,.4)" stroke="#ff4d63"/>
        <rect x="600" y="34" width="60" height="28" rx="4" fill="rgba(255,122,89,.2)" stroke="#5a4036"/>
        <text x="720" y="53" text-anchor="middle" fill="#6b7785" font-size="13">…full?</text>
        <text x="540" y="88" text-anchor="middle" fill="#ff6678" font-size="13">overlap = COLLISION, both lost</text>
      </g>
    </svg>
    <p class="fc-caption">Every transmission claims a slice of the same timeline. Fill it up and packets collide.</p>
  </div>
  <div class="fc-settings-list" style="margin-top:0.75rem">
    <div class="fc-setting"><span class="fc-setting-label">Spreading factor <span style="color:#4a586a">(biggest lever)</span></span><span class="fc-setting-value" style="color:#ff7a59">each +1 ≈ 2×</span></div>
    <div class="fc-setting"><span class="fc-setting-label">Narrow bandwidth</span><span class="fc-setting-value" style="color:#ffb38a">halving BW ≈ 2×</span></div>
    <div class="fc-setting"><span class="fc-setting-label">Heavier coding rate (CR8 vs CR5)</span><span class="fc-setting-value" style="color:#ffb38a">≈ 1.6×</span></div>
    <div class="fc-setting"><span class="fc-setting-label">Bigger payload</span><span class="fc-setting-value" style="color:#ffb38a">linear</span></div>
    <div class="fc-setting fc-setting--last"><span class="fc-setting-label">Re-flooding (every repeater repeats it)</span><span class="fc-setting-value" style="color:#ff7a59">× nodes that hear it</span></div>
  </div>
  <div class="fc-callout" style="margin-top:0.75rem">
    <div class="fc-callout-ic">!</div>
    <div>
      <strong>Airtime is the budget every other setting spends</strong>
      <p>SF, bandwidth, coding rate, advert interval, hop count, loop detection: every one of them is ultimately a decision about how much of the shared timeline you consume. A flood mesh repeats each packet across many nodes, so the cost multiplies. Keep packets short and adverts sane, and the whole network stays fast for everyone.</p>
    </div>
  </div>
</div>

---

### Adverts & Routing

##### Advert Intervals

<div class="fc-card-header meshcore-card-meta">
  <div class="fc-badges">
    <span class="fc-badge fc-badge--green">ZERO-HOP <strong>240 min</strong></span>
    <span class="fc-badge fc-badge--green">FLOOD <strong>47 h</strong></span>
    <span class="fc-badge">FLOOD range <strong>3–168 h</strong></span>
    <span class="fc-badge">COST <strong>mesh-wide airtime</strong></span>
  </div>
</div>

<div class="content-section content-section--b">
  <p>A <strong>zero-hop</strong> advert reaches only nodes in direct range, a quiet local hello. A <strong>flood</strong> advert can be forwarded by eligible repeaters within hop and region limits, helping far-off nodes discover you.</p>
  <div class="fc-diagram">
    <svg viewBox="0 0 820 196" role="img" style="width:100%;display:block">
      <defs><marker id="ai-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#43c4f0"/></marker></defs>
      <g font-family="'Fira Mono',monospace" font-size="14">
        <text x="20" y="22" fill="#9fe2fb" font-weight="700">ZERO-HOP: heard locally only</text>
        <circle cx="150" cy="104" r="22" fill="rgba(67,196,240,.18)" stroke="#43c4f0" stroke-width="2"/><text x="150" y="109" text-anchor="middle" fill="#9fe2fb" font-size="12">YOU</text>
        <circle cx="150" cy="104" r="44" fill="none" stroke="#43c4f0" stroke-width="1.5" opacity=".5"/>
        <circle cx="150" cy="104" r="66" fill="none" stroke="#2c3a4d" stroke-width="1.3" stroke-dasharray="3,5"/>
        <g fill="#0c1118" stroke="#3a6b80" stroke-width="1.5"><circle cx="120" cy="62" r="10"/><circle cx="206" cy="92" r="10"/><circle cx="120" cy="150" r="10"/></g>
        <text x="150" y="188" text-anchor="middle" fill="#6f93a0" font-size="12.5">direct neighbours only · cheap</text>
        <line x1="410" y1="18" x2="410" y2="182" stroke="#1f2a37"/>
        <text x="440" y="22" fill="#9fe2fb" font-weight="700">FLOOD: repeated mesh-wide</text>
        <circle cx="492" cy="104" r="20" fill="rgba(67,196,240,.18)" stroke="#43c4f0" stroke-width="2"/><text x="492" y="109" text-anchor="middle" fill="#9fe2fb" font-size="12">YOU</text>
        <g fill="#0c1118" stroke="#43c4f0" stroke-width="1.5"><circle cx="596" cy="66" r="12"/><circle cx="600" cy="148" r="12"/><circle cx="694" cy="48" r="10"/><circle cx="712" cy="104" r="10"/><circle cx="700" cy="160" r="10"/><circle cx="776" cy="86" r="9"/><circle cx="778" cy="140" r="9"/></g>
        <g stroke="#43c4f0" stroke-width="1.5" opacity=".85"><line x1="514" y1="96" x2="579" y2="72" marker-end="url(#ai-arrow)"/><line x1="513" y1="113" x2="583" y2="141" marker-end="url(#ai-arrow)"/><line x1="611" y1="63" x2="678" y2="51" marker-end="url(#ai-arrow)"/><line x1="610" y1="71" x2="697" y2="99" marker-end="url(#ai-arrow)"/><line x1="615" y1="150" x2="684" y2="158" marker-end="url(#ai-arrow)"/><line x1="615" y1="147" x2="763" y2="141" marker-end="url(#ai-arrow)"/><line x1="725" y1="100" x2="762" y2="90" marker-end="url(#ai-arrow)"/></g>
        <text x="612" y="188" text-anchor="middle" fill="#6f93a0" font-size="12.5">every repeater rebroadcasts it · cost multiplies</text>
      </g>
      <g class="nm-fx nm-anim-layer">
        <circle class="nm-fx nm-ping" cx="150" cy="104" r="22" fill="none" stroke="#43c4f0" stroke-width="1.8"><animate attributeName="r" values="22;52" dur="2.6s" begin="-0.0s" repeatCount="indefinite" calcMode="spline" keyTimes="0;1" keySplines="0.2 0 0.4 1"/><animate attributeName="opacity" values="0.55;0" dur="2.6s" begin="-0.0s" repeatCount="indefinite"/></circle>
        <circle class="nm-fx nm-ping" cx="150" cy="104" r="22" fill="none" stroke="#43c4f0" stroke-width="1.8"><animate attributeName="r" values="22;52" dur="2.6s" begin="-1.3s" repeatCount="indefinite" calcMode="spline" keyTimes="0;1" keySplines="0.2 0 0.4 1"/><animate attributeName="opacity" values="0.55;0" dur="2.6s" begin="-1.3s" repeatCount="indefinite"/></circle>
        <circle class="nm-fx nm-ping" cx="492" cy="104" r="20" fill="none" stroke="#43c4f0" stroke-width="1.8"><animate attributeName="r" values="20;50" dur="2.6s" begin="-0.0s" repeatCount="indefinite" calcMode="spline" keyTimes="0;1" keySplines="0.2 0 0.4 1"/><animate attributeName="opacity" values="0.55;0" dur="2.6s" begin="-0.0s" repeatCount="indefinite"/></circle>
        <circle class="nm-fx nm-pkt" r="3.2" fill="#43c4f0" opacity="0.95"><animateMotion dur="1.4s" begin="-0.68s" repeatCount="indefinite" calcMode="linear" path="M514 96 L579 72"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.14;0.86;1" dur="1.4s" begin="-0.68s" repeatCount="indefinite"/></circle>
        <circle class="nm-fx nm-pkt" r="3.2" fill="#43c4f0" opacity="0.95"><animateMotion dur="1.4s" begin="-1.05s" repeatCount="indefinite" calcMode="linear" path="M513 113 L583 141"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.14;0.86;1" dur="1.4s" begin="-1.05s" repeatCount="indefinite"/></circle>
        <circle class="nm-fx nm-pkt" r="3.2" fill="#43c4f0" opacity="0.95"><animateMotion dur="1.4s" begin="-0.02s" repeatCount="indefinite" calcMode="linear" path="M611 63 L678 51"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.14;0.86;1" dur="1.4s" begin="-0.02s" repeatCount="indefinite"/></circle>
        <circle class="nm-fx nm-pkt" r="3.2" fill="#43c4f0" opacity="0.95"><animateMotion dur="2.12s" begin="-0.13s" repeatCount="indefinite" calcMode="linear" path="M615 147 L763 141"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.14;0.86;1" dur="2.12s" begin="-0.13s" repeatCount="indefinite"/></circle>
      </g>
    </svg>
    <p class="fc-caption">Zero-hop is a quiet local "I'm here." A flood advert can reach multiple repeaters and consumes shared airtime.</p>
  </div>
  <div class="fc-settings-list" style="margin-top:0.75rem">
    <div class="fc-setting"><span class="fc-setting-label">Zero-Hop <span style="color:#4a586a">set advert.interval</span></span><span class="fc-setting-value" style="color:#37e08a">240 min</span></div>
    <div class="fc-setting fc-setting--last"><span class="fc-setting-label">Flood <span style="color:#4a586a">set flood.advert.interval</span></span><span class="fc-setting-value" style="color:#37e08a">47 h</span></div>
  </div>
  <p>For stable NashMesh repeaters, <strong>47-hour floods / 240-minute zero-hop</strong> is the proposed network-friendly baseline, pending coordinator feedback. It matches <a href="https://neome.sh/docs/MeshCore/meshcore-getting-started/">NEO Mesh</a>. The flood interval also matches the <a href="https://github.com/meshcore-dev/MeshCore/blob/repeater-v1.19.0/docs/cli_commands.md#view-or-change-the-flood-advert-interval">MeshCore 1.19 firmware default</a>, <a href="https://bostonme.sh/docs/MeshCore/meshcore-getting-started/">Greater Boston Mesh</a>, and <a href="https://pugetmesh.org/meshcore/repeater_setup/">Puget Mesh</a>, which default to zero-hop off. Compared with our old 3-hour flood and 60-minute local intervals, the new proposal sends about 94% fewer scheduled flood adverts and 75% fewer local adverts per repeater. The 47-hour timing also shifts the time of day by one hour each cycle. Existing repeaters may retain their older saved values; check them explicitly.</p>
  <p><strong>Why keep zero-hop enabled?</strong> Six local advertisements per day help passive discovery and link monitoring without forwarding them across the mesh. On redundant or congested sites, operators may turn off zero-hop with <code>set advert.interval 0</code>. The app’s Discover Nearby Nodes tool can find directly reachable repeaters even with periodic zero-hop off, but its response is not a signed advert with position and timestamp; see <a href="https://github.com/meshcore-dev/MeshCore/issues/3611">the discovery limitation discussion</a>. For a new repeater, send one manual flood advert after setup rather than keeping a short scheduled interval. Leave the advert-specific flood-hop limit at the firmware default of 8 unless coordinated with local operators.</p>
  <p style="font-size:0.85em;color:#76869a;margin-top:0.5rem">Nearby groups also reduce advert traffic: <a href="https://tennmesh.com/settings/">TennMesh East TN</a> recommends zero-hop off and a 90-hour flood, while its published Middle/West TN values are still 60 minutes and 3 hours. <a href="https://roanokemesh.org/meshcore-repeaters/">Roanoke VA Mesh</a> recommends 71-hour floods, and <a href="https://www.athensradioclub.org/meshtastic">Northeast Georgia</a> recommends 47-hour floods. This is a proposed NashMesh update, not a claim that every Tennessee group has adopted it.</p>
  <div class="copyable-code" style="margin-top:0.5rem"><pre><code>set advert.interval 240</code></pre></div>
  <div class="copyable-code"><pre><code>set flood.advert.interval 47</code></pre></div>
</div>

---

#### Discovery & Adverts

<div class="fc-card-header meshcore-card-meta">
  <div class="fc-badges">
    <span class="fc-badge">ADVERT <strong>name · pos · key</strong></span>
    <span class="fc-badge fc-badge--green">SIGNED <strong>anti-spoof</strong></span>
    <span class="fc-badge">CLIENTS <strong>on demand</strong></span>
    <span class="fc-badge">REPEATERS <strong>47 h NashMesh flood</strong></span>
  </div>
</div>

<div class="content-section content-section--b">
  <p>Nodes announce themselves via signed adverts containing a public key, name and optional location. Depending on auto-add settings, new nodes may appear in Discover instead of Contacts. Both parties need each other’s public keys and saved contacts for DMs; an advert or a <a href="https://docs.meshcore.io/qr_codes/">contact QR code/link</a> can provide them.</p>
  <div class="fc-diagram">
    <svg viewBox="0 0 820 140" role="img" style="width:100%;display:block">
      <g font-family="'Fira Mono',monospace" font-size="13.0">
        <text x="30" y="22" fill="#ff7a8a" font-size="13.5" font-weight="700">same channel, no advert → invisible</text>
        <circle cx="110" cy="80" r="20" fill="#0c1118" stroke="#5a6573" stroke-width="2.3"/><text x="110" y="85" text-anchor="middle" fill="#9aa7b6" font-size="12.5">YOU</text>
        <circle cx="310" cy="80" r="20" fill="#0c1118" stroke="#5a6573" stroke-width="2.3"/><text x="310" y="85" text-anchor="middle" fill="#9aa7b6" font-size="12.5">NODE</text>
        <line x1="134" y1="80" x2="286" y2="80" stroke="#5a6573" stroke-width="1.6" stroke-dasharray="4,5"/>
        <text x="212" y="75" text-anchor="middle" fill="#ff7a8a" font-size="15.3" font-weight="700">✕</text>
        <text x="212" y="126" text-anchor="middle" fill="#7d8794" font-size="12.5">not in each other's contacts</text>
        <line x1="400" y1="20" x2="400" y2="130" stroke="#1f2733"/>
        <text x="490" y="22" fill="#60a5fa" font-size="13.5" font-weight="700">after an advert → keys traded</text>
        <circle cx="490" cy="80" r="20" fill="#0c1118" stroke="#60a5fa" stroke-width="2.3"/><text x="490" y="85" text-anchor="middle" fill="#bcd7ff" font-size="12.5">YOU</text>
        <circle cx="720" cy="80" r="20" fill="#0c1118" stroke="#60a5fa" stroke-width="2.3"/><text x="720" y="85" text-anchor="middle" fill="#bcd7ff" font-size="12.5">NODE</text>
        <line x1="514" y1="80" x2="696" y2="80" stroke="#60a5fa" stroke-width="2.2"/>
        <text x="610" y="126" text-anchor="middle" fill="#7d8794" font-size="12.5">in contacts · DMs now possible</text>
      </g>
      <g class="nm-fx nm-anim-layer">
        <circle class="nm-fx nm-pkt" r="3.2" fill="#60a5fa" opacity="0.95"><animateMotion dur="2.46s" begin="-2.13s" repeatCount="indefinite" calcMode="linear" path="M514 80 L696 80"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.14;0.86;1" dur="2.46s" begin="-2.13s" repeatCount="indefinite"/></circle>
      </g>
    </svg>
    <p class="fc-caption">On the same channel you can use Public; DMs require both parties to have the other’s contact.</p>
  </div>
</div>

---

#### Path Hash Mode

<div class="fc-card-header meshcore-card-meta">
  <div class="fc-badges">
    <span class="fc-badge fc-badge--green">RECOMMENDED <strong>2-byte</strong></span>
    <span class="fc-badge">DEFAULT <strong>0 (1-byte)</strong></span>
    <span class="fc-badge">NEEDS <strong>firmware 1.14+</strong></span>
    <span class="fc-badge">PAIRS <strong>loop detection</strong></span>
  </div>
</div>

<div class="content-section content-section--b">
  <p>With a one-byte path ID there are only <strong>256</strong> possible values. On a mesh of hundreds of nodes, two repeaters are likely to share one, which muddies path diagnostics and triggers <strong>false loop-detection hits</strong>. Two-byte IDs (65,536 possibilities) reduce collisions substantially, but do not eliminate them.</p>
  <div class="fc-diagram">
    <svg viewBox="0 0 820 122" role="img" style="width:100%;display:block">
      <defs>
        <marker id="ph-red" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#ff4d63"/></marker>
        <marker id="ph-cyan" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#22d3ee"/></marker>
      </defs>
      <g font-family="'Fira Mono',monospace" font-size="13">
        <text x="6" y="15" fill="#76869a" font-size="12.5">1-byte path ID → only 256 possible slots. With hundreds of nodes, two land on the same one.</text>
        <circle cx="58" cy="46" r="14" fill="rgba(34,211,238,.16)" stroke="#22d3ee" stroke-width="1.8"/><text x="58" y="51" text-anchor="middle" fill="#9af0fb" font-size="12">A</text>
        <circle cx="58" cy="82" r="14" fill="rgba(255,77,99,.16)" stroke="#ff4d63" stroke-width="1.8"/><text x="58" y="87" text-anchor="middle" fill="#ffb3bd" font-size="12">B</text>
        <line x1="75" y1="49" x2="186" y2="62" stroke="#22d3ee" stroke-width="1.8" marker-end="url(#ph-cyan)"/>
        <line x1="75" y1="79" x2="186" y2="70" stroke="#ff4d63" stroke-width="1.8" marker-end="url(#ph-red)"/>
        <rect x="192" y="46" width="54" height="40" rx="6" fill="rgba(255,182,39,.16)" stroke="#ffb627" stroke-width="1.9"/><text x="219" y="72" text-anchor="middle" fill="#ffd27a" font-weight="700" font-size="18">A4</text>
        <line x1="252" y1="66" x2="404" y2="66" stroke="#ff4d63" stroke-width="2.2" marker-end="url(#ph-red)"/>
        <text x="430" y="60" fill="#ff6678" font-weight="700" font-size="15.5">same hash ID → collision</text>
        <text x="430" y="84" fill="#8895a8" font-size="12.5">muddies path tracing · false loop-detection hits</text>
        <text x="6" y="117" fill="#4a586a" font-size="12">2-byte = 65,536 slots → collisions effectively gone, routing stays clean.</text>
      </g>
      <g class="nm-fx nm-anim-layer">
        <circle class="nm-fx nm-ping" cx="58" cy="46" r="14" fill="none" stroke="#22d3ee" stroke-width="1.8"><animate attributeName="r" values="14;44" dur="2.6s" begin="-0.0s" repeatCount="indefinite" calcMode="spline" keyTimes="0;1" keySplines="0.2 0 0.4 1"/><animate attributeName="opacity" values="0.55;0" dur="2.6s" begin="-0.0s" repeatCount="indefinite"/></circle>
        <circle class="nm-fx nm-ping" cx="58" cy="82" r="14" fill="none" stroke="#ff4d63" stroke-width="1.8"><animate attributeName="r" values="14;44" dur="2.6s" begin="-0.0s" repeatCount="indefinite" calcMode="spline" keyTimes="0;1" keySplines="0.2 0 0.4 1"/><animate attributeName="opacity" values="0.55;0" dur="2.6s" begin="-0.0s" repeatCount="indefinite"/></circle>
        <circle class="nm-fx nm-pkt" r="3.2" fill="#ff4d63" opacity="0.95"><animateMotion dur="2.17s" begin="-1.89s" repeatCount="indefinite" calcMode="linear" path="M252 66 L404 66"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.14;0.86;1" dur="2.17s" begin="-1.89s" repeatCount="indefinite"/></circle>
      </g>
    </svg>
    <p class="fc-caption">Two different repeaters sharing one 1-byte ID confuse routing and trip loop detection.</p>
  </div>
  <div class="fc-levels">
    <div class="fc-level">
      <div class="fc-level-name" style="color:#76869a">Mode 0</div>
      <div class="fc-level-tag">1-byte</div>
      <div class="fc-level-rows">
        <div class="fc-level-row"><span>unique IDs</span><strong>256</strong></div>
        <div class="fc-level-row"><span>max hops</span><strong>64</strong></div>
        <div class="fc-level-row"><span>collisions</span><strong>likely</strong></div>
      </div>
      <p class="fc-level-note">Legacy/universal. Fine for tiny meshes; collides on a big one.</p>
    </div>
    <div class="fc-level fc-level--rec">
      <div class="fc-level-pick">★ RECOMMENDED</div>
      <div class="fc-level-name">Mode 1</div>
      <div class="fc-level-tag">2-byte</div>
      <div class="fc-level-rows">
        <div class="fc-level-row"><span>unique IDs</span><strong>65,536</strong></div>
        <div class="fc-level-row"><span>max hops</span><strong>32</strong></div>
        <div class="fc-level-row"><span>collisions</span><strong>rare</strong></div>
      </div>
      <p class="fc-level-note">Clean routing &amp; reliable loop detection. Needs firmware 1.14+.</p>
    </div>
    <div class="fc-level">
      <div class="fc-level-name" style="color:#9af0fb">Mode 2</div>
      <div class="fc-level-tag">3-byte</div>
      <div class="fc-level-rows">
        <div class="fc-level-row"><span>unique IDs</span><strong>16.7 M</strong></div>
        <div class="fc-level-row"><span>max hops</span><strong>21</strong></div>
        <div class="fc-level-row"><span>collisions</span><strong>very rare</strong></div>
      </div>
      <p class="fc-level-note">Some run 3-byte; the 21-hop cap keeps floods more local.</p>
    </div>
  </div>
  <p style="font-size:0.85em;color:#76869a;margin:0.6rem 0 0.3rem"><strong>Companion:</strong> Settings → Network Settings → Default Path Hash Size → 2-byte</p>
  <p style="font-size:0.85em;color:#76869a;margin:0 0 0.5rem"><strong>Repeater (CLI or Remote Management → Settings → Network Settings):</strong> Only controls the repeater’s own adverts; firmware 1.14+ forwards 1-, 2- and 3-byte packets regardless. Older repeaters drop multibyte packets.</p>
  <div class="copyable-code"><pre><code>set path.hash.mode 1</code></pre></div>
  <div class="copyable-code"><pre><code>get path.hash.mode</code></pre></div>
</div>

---

<details id="advanced-settings" class="content-section content-section--b" style="margin:1rem 0">
<summary style="cursor:pointer;font-weight:700;padding:0.5rem 0">ADVANCED SETTINGS (OPTIONAL)</summary>

<p>These controls are reference material for experienced operators who want to experiment or troubleshoot. None of the tuning changes below is required or recommended as a universal setup step. Check the current values, make one change at a time, measure delivery and latency, and roll back if performance drops. See the <a href="https://docs.meshcore.io/cli_commands/">official CLI reference</a>.</p>

<h5 id="duty-cycle">Duty Cycle</h5>

<div class="fc-card-header meshcore-card-meta">
  <div class="fc-badges">
    <span class="fc-badge fc-badge--green">FIRMWARE DEFAULT <strong>50%</strong></span>
    <span class="fc-badge">RANGE <strong>1–100%</strong></span>
    <span class="fc-badge">US <strong>check regulations</strong></span>
    <span class="fc-badge">EU <strong>often 1–10%</strong></span>
  </div>
</div>

<div class="content-section content-section--b">
  <p>Duty cycle is the share of time a radio may spend transmitting. After each transmission the firmware holds the radio silent so its long-run on-air time stays under the cap. NashMesh does not recommend changing the default merely to increase airtime. A duty-cycle setting is not permission to transmit; use hardware, antennas, power and modulation that comply with the applicable <a href="https://www.ecfr.gov/current/title-47/chapter-I/subchapter-A/part-15/subpart-C/section-15.247">FCC rules</a> (including other applicable Part 15 provisions).</p>
</div>

<hr>

<h5 id="loop-detection">Loop Detection</h5>

<div class="fc-card-header meshcore-card-meta">
  <div class="fc-badges">
    <span class="fc-badge">DEFAULT <strong>off</strong></span>
    <span class="fc-badge">PAIRS <strong>path hash mode</strong></span>
    <span class="fc-badge">NEEDS <strong>firmware 1.14+</strong></span>
  </div>
</div>

<div class="content-section content-section--b">
  <p>Eligible repeaters relay flood packets within their routing and region limits. Loop detection can suppress packets carrying repeated occurrences of the repeater’s own path hash. Thresholds depend on the mode and packet hash size; hash collisions can cause false positives.</p>
  <div class="fc-levels" style="grid-template-columns:repeat(4,1fr)">
    <div class="fc-level" style="opacity:0.6">
      <div class="fc-level-name" style="color:#4a586a">Off</div>
      <div class="fc-level-tag">default</div>
      <div class="fc-level-rows">
        <div class="fc-level-row"><span>checking</span><strong>none</strong></div>
      </div>
      <p class="fc-level-note">Relies only on the dedup cache.</p>
    </div>
    <div class="fc-level">
      <div class="fc-level-name" class="fc-cat-label">Minimal</div>
      <div class="fc-level-tag">very lax</div>
      <div class="fc-level-rows">
        <div class="fc-level-row"><span>1-byte</span><strong>4+ hits</strong></div>
        <div class="fc-level-row"><span>2-byte</span><strong>2+ hits</strong></div><div class="fc-level-row"><span>3-byte</span><strong>1+ hit</strong></div>
      </div>
      <p class="fc-level-note">Rarely fires on a hop-limited mesh.</p>
    </div>
    <div class="fc-level">
      <div class="fc-level-name">Moderate</div>
      <div class="fc-level-tag">balanced</div>
      <div class="fc-level-rows">
        <div class="fc-level-row"><span>1-byte</span><strong>2+ hits</strong></div>
        <div class="fc-level-row"><span>2-byte</span><strong>1+ hit</strong></div><div class="fc-level-row"><span>3-byte</span><strong>1+ hit</strong></div>
      </div>
      <p class="fc-level-note">May catch loops with fewer false drops than strict on 1-byte packets.</p>
    </div>
    <div class="fc-level">
      <div class="fc-level-name" style="color:#ff6678">Strict</div>
      <div class="fc-level-tag">aggressive</div>
      <div class="fc-level-rows">
        <div class="fc-level-row"><span>1-byte</span><strong>1+ hit</strong></div>
        <div class="fc-level-row"><span>2-byte</span><strong>1+ hit</strong></div><div class="fc-level-row"><span>3-byte</span><strong>1+ hit</strong></div>
      </div>
      <p class="fc-level-note">Risky on 1-byte paths; prefix collisions cause false drops.</p>
    </div>
  </div>
  <div class="copyable-code" style="margin-top:0.75rem"><pre><code>set loop.detect moderate</code></pre></div>
  <div class="copyable-code"><pre><code>get loop.detect</code></pre></div>
</div>

<hr>

<h5 id="multi-acks">Multi-Acks</h5>

<div class="fc-card-header meshcore-card-meta">
  <div class="fc-badges">
    <span class="fc-badge">OPTIONAL EXAMPLE <strong>1 (on)</strong></span>
    <span class="fc-badge">DEFAULT <strong>0 (off)</strong></span>
    <span class="fc-badge">HELPS <strong>remote admin</strong></span>
  </div>
</div>

<div class="content-section content-section--b">
  <p>Multi-ACKs permits extra ACK transmissions to improve the chance acknowledgements arrive over lossy paths. It increases airtime and is not a guarantee of delivery or a duplicate of every remote CLI reply. The NashMesh tuning value below is an optional example, not required.</p>
  <div class="copyable-code"><pre><code>set multi.acks 1</code></pre></div>
  <div class="copyable-code"><pre><code>get multi.acks</code></pre></div>
</div>

<hr>

<h3 id="timing-signal-tuning">Timing &amp; Signal Tuning</h3>

<h5 id="rx-delay">RX Delay</h5>

<div class="fc-card-header meshcore-card-meta">
  <div class="fc-badges">
    <span class="fc-badge">OPTIONAL EXAMPLE <strong>3</strong></span>
    <span class="fc-badge">DEFAULT <strong>0</strong></span>
    <span class="fc-badge">STATUS <strong>experimental</strong></span>
    <span class="fc-badge">EFFECT <strong>prefers clean paths</strong></span>
  </div>
</div>

<div class="content-section content-section--b">
  <p>Eligible repeaters can relay the same flood, including nodes with weaker received signals. Those redundant transmissions can increase congestion. RX delay adds a short processing delay scaled to signal quality: <strong>strong-signal copies are handled immediately; weak ones wait</strong>. If the packet has already been relayed by a stronger path, the weaker copy may be suppressed. This remains experimental; leave the default unless testing or troubleshooting.</p>
  <div class="copyable-code"><pre><code>set rxdelay 3</code></pre></div>
  <div class="copyable-code"><pre><code>get rxdelay</code></pre></div>
</div>

<hr>

<h5 id="tx-delay">TX Delay</h5>

<div class="fc-card-header meshcore-card-meta">
  <div class="fc-badges">
    <span class="fc-badge fc-badge--green">TUNED BY <strong>neighbor count</strong></span>
    <span class="fc-badge">UPSTREAM REPEATER DEFAULT <strong>0.5 / 0.3</strong></span>
    <span class="fc-badge">RANGE <strong>0–2</strong></span>
    <span class="fc-badge">SCOPE <strong>flood + direct</strong></span>
  </div>
</div>

<div class="content-section content-section--b">
  <p>When multiple repeaters hear the same flood packet and rebroadcast it at the same instant, their signals <strong>collide and the packet is lost</strong>. TX delay staggers when each repeater fires by adding a random wait window; more competing retransmissions may benefit from a larger window at the cost of latency. These values are dimensionless factors, not seconds.</p>
  <div class="fc-diagram">
    <svg viewBox="0 0 820 118" role="img" style="width:100%;display:block">
      <g font-family="'Fira Mono',monospace" font-size="14">
        <text x="190" y="22" text-anchor="middle" fill="#ff8585" font-weight="700">no spacing → fire together</text>
        <g stroke="#ff4d63" stroke-width="2.4"><line x1="120" y1="42" x2="120" y2="96"/><line x1="124" y1="42" x2="124" y2="96"/><line x1="190" y1="42" x2="190" y2="96"/><line x1="194" y1="42" x2="194" y2="96"/><line x1="260" y1="42" x2="260" y2="96"/><line x1="264" y1="42" x2="264" y2="96"/></g>
        <text x="345" y="74" text-anchor="middle" fill="#ff6678" font-weight="700">✕ collision</text>
        <line x1="410" y1="14" x2="410" y2="104" stroke="#1f2a37"/>
        <text x="610" y="22" text-anchor="middle" fill="#bfa8ff" font-weight="700">txdelay → random window</text>
        <g stroke="#9d7bff" stroke-width="2.4"><line x1="470" y1="42" x2="470" y2="96"/><line x1="474" y1="42" x2="474" y2="96"/><line x1="575" y1="42" x2="575" y2="96"/><line x1="579" y1="42" x2="579" y2="96"/><line x1="675" y1="42" x2="675" y2="96"/><line x1="679" y1="42" x2="679" y2="96"/></g>
        <line x1="470" y1="106" x2="690" y2="106" stroke="#3a4757"/>
        <text x="740" y="74" text-anchor="middle" fill="#bfa8ff" font-weight="700">✓ clear</text>
      </g>
      <g class="nm-fx nm-anim-layer">
        <rect class="nm-fx" x="108" y="38" width="168" height="62" rx="6" fill="#ff4d63" opacity="0"><animate attributeName="opacity" values="0;0.22;0" keyTimes="0;0.12;0.5" dur="2.4s" repeatCount="indefinite"/></rect>
        <rect class="nm-fx" x="464" y="40" width="16" height="58" rx="3" fill="#9d7bff" opacity="0"><animate attributeName="opacity" values="0;0.5;0" keyTimes="0;0.1;0.4" dur="2.4s" begin="-0.0s" repeatCount="indefinite"/></rect>
        <rect class="nm-fx" x="569" y="40" width="16" height="58" rx="3" fill="#9d7bff" opacity="0"><animate attributeName="opacity" values="0;0.5;0" keyTimes="0;0.1;0.4" dur="2.4s" begin="-0.5s" repeatCount="indefinite"/></rect>
        <rect class="nm-fx" x="669" y="40" width="16" height="58" rx="3" fill="#9d7bff" opacity="0"><animate attributeName="opacity" values="0;0.5;0" keyTimes="0;0.1;0.4" dur="2.4s" begin="-1.0s" repeatCount="indefinite"/></rect>
      </g>
    </svg>
    <p class="fc-caption">Each repeater waits a random slice before repeating. More neighbors competing = wider window needed.</p>
  </div>
  <table class="fc-table">
  <thead><tr><th>Neighbors</th><th>txdelay</th><th>direct.txdelay</th></tr></thead>
  <tbody>
    <tr><td>0 – 1</td><td>0.3</td><td>0.1</td></tr>
    <tr><td>2 – 4</td><td>0.5</td><td>0.3</td></tr>
    <tr><td>5 – 9</td><td>1</td><td>0.5</td></tr>
    <tr><td>10 – 14</td><td>1.5</td><td>1</td></tr>
    <tr><td>15 +</td><td>2</td><td>2</td></tr>
  </tbody>
</table>
  <p style="font-size:0.82em;color:#76869a;margin:0.4rem 0 0.5rem">This table is optional community tuning guidance, not a firmware requirement. Use the app’s full repeater Neighbours list. To learn which repeaters are directly reachable from this repeater, open <strong>Neighbours → ⋯ → Discover Neighbours</strong>, or run <code>discover.neighbors</code> in its CLI. Wait up to a minute for replies and refresh the list. This sends a zero-hop discovery request from the repeater itself, not from your companion; known direct neighbours and their measured SNR are updated as responses arrive. The plain <code>neighbors</code> command returns a limited summary (up to eight recent entries). Check <code>get txdelay</code> and <code>get direct.txdelay</code> for actual device defaults (the USB UI may label a different direct default).</p>
  <div class="copyable-code"><pre><code>set txdelay 0.5</code></pre></div>
  <div class="copyable-code"><pre><code>set direct.txdelay 0.3</code></pre></div>
</div>

<hr>

<h5 id="agc-reset-interval">AGC Reset Interval</h5>

<div class="fc-card-header meshcore-card-meta">
  <div class="fc-badges">
    <span class="fc-badge">OPTIONAL EXAMPLE <strong>4 sec</strong></span>
    <span class="fc-badge">DEFAULT <strong>0 (off)</strong></span>
    <span class="fc-badge">STEP <strong>multiples of 4</strong></span>
    <span class="fc-badge">FOR <strong>elevated nodes</strong></span>
  </div>
</div>

<div class="content-section content-section--b">
  <p>Some SX1262-based boards can suffer receive deafness after strong interference. A reading of −120 dBm alone does not establish deafness: it is also a reporting floor. If reception actually degrades, a periodic AGC reset may help, but is not a guaranteed cure. Check reception and hardware first; see <a href="https://github.com/meshcore-dev/MeshCore/issues/1716">upstream issue #1716</a>.</p>
  <div class="copyable-code"><pre><code>set agc.reset.interval 4</code></pre></div>
  <div class="copyable-code"><pre><code>get agc.reset.interval</code></pre></div>
</div>

<hr>

<h4 id="reading-your-signal">Reading Your Signal</h4>

<div class="fc-card-header meshcore-card-meta">
  <div class="fc-badges">
    <span class="fc-badge fc-badge--green">SOURCE <strong>USB stats-radio / remote Status</strong></span>
    <span class="fc-badge">UNITS <strong>dBm · dB</strong></span>
    <span class="fc-badge fc-badge--green">KEY METRIC <strong>SNR</strong></span>
    <span class="fc-badge">LoRa <strong>decodes below noise</strong></span>
  </div>
</div>

<div class="content-section content-section--b">
  <p><strong>RSSI</strong> is how strong the incoming signal is. The <strong>noise floor</strong> is the ambient RF racket your receiver sits in. <strong>SNR</strong> is how far the signal stands above that noise (roughly RSSI minus the noise floor) and is an important indicator of link quality alongside actual delivery rate.</p>
  <table class="fc-table fc-table--signal" style="margin-top:0.5rem">
    <thead>
      <tr>
        <th>Metric</th>
        <th style="color:#5fd6a0">Good</th>
        <th style="color:#e3c069">OK / edge</th>
        <th style="color:#ff7a8a">Problem</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>RSSI (dBm)</td>
        <td style="color:#5fd6a0">≳ −100</td>
        <td style="color:#e3c069">−100 to −118</td>
        <td style="color:#ff7a8a">≲ −120</td>
      </tr>
      <tr>
        <td>SNR (dB)</td>
        <td style="color:#5fd6a0">≥ 0</td>
        <td style="color:#e3c069">0 to −7 *</td>
        <td style="color:#ff7a8a">&lt; −7.5 *</td>
      </tr>
      <tr>
        <td>Noise floor (dBm)</td>
        <td style="color:#5fd6a0">≤ −120</td>
        <td style="color:#e3c069">−120 to −110</td>
        <td style="color:#ff7a8a">≳ −105</td>
      </tr>
    </tbody>
  </table>
  <p style="font-size:0.82em;color:#76869a;margin:0.4rem 0 0.5rem">* LoRa decodes <strong>below</strong> the noise floor; negative SNR still works. At NashMesh's SF7, nominal demodulation threshold is around −7.5 dB; this table is illustrative, not a hard pass/fail test. RF environments and receivers vary.</p>
  <p>Use <code>stats-radio</code> on USB serial, or view the repeater Status screen remotely. <code>neighbors</code> lists eight recent adverts.</p><div class="copyable-code"><pre><code>stats-radio</code></pre></div>
  <div class="copyable-code"><pre><code>neighbors</code></pre></div>
  <div class="fc-callout">
    <div class="fc-callout-ic">!</div>
    <div>
      <strong>Watch SNR, not RSSI</strong>
      <p>RSSI alone can fool you: a strong signal in a noisy spot still decodes badly. SNR already folds signal and noise together, so it's the truest read on link health. A negative SNR isn't automatically broken; LoRa can still pull signal out from under the noise, especially at higher spreading factors.</p>
    </div>
  </div>
</div>

<h4 id="power-saving-optional">Power saving (optional)</h4>

<p>Stock MeshCore and custom firmware may offer different power-saving behavior. Check the documentation for your exact hardware and firmware; on a mains-powered repeater, prioritize continuous, reliable reception over power savings. EasySkyMesh features such as RXPS and battery control are specific to that fork; do not assume these commands exist on official builds.</p>

</details>

---

### Access & Messaging

##### Access & Admin

<div class="fc-card-header meshcore-card-meta">
  <div class="fc-badges">
    <span class="fc-badge fc-badge--green">ADMIN <strong>full control</strong></span>
    <span class="fc-badge">GUEST <strong>limited access</strong></span>
    <span class="fc-badge">DEFAULT <strong>password = "password"</strong></span>
    <span class="fc-badge">REACH <strong>USB / LoRa</strong></span>
  </div>
</div>

<div class="content-section content-section--b">
  <p>The standard repeater firmware defaults to the publicly known admin password <code>password</code>. Set a unique password before deployment using the USB configurator or <code>password &lt;new_password&gt;</code>. A blank guest password permits limited public information access. Firmware 1.19 adds a separate <code>ro.password</code> for full read-only telemetry/subscriptions. Use distinct passwords; review ACL entries and remove unwanted admins. Never publish passwords, private keys or configuration backups.</p>
  <p>Remote Management connects to your companion via Bluetooth, USB or supported Wi-Fi. The companion then sends remote commands over LoRa. Direct local repeater configuration is available by USB through the official configurator.</p>
</div>

---

##### Owner Info

<div class="fc-card-header meshcore-card-meta">
  <div class="fc-badges">
    <span class="fc-badge fc-badge--green">COMMAND <strong>set owner.info</strong></span>
    <span class="fc-badge">FIRMWARE <strong>1.12+</strong></span>
    <span class="fc-badge">VISIBLE <strong>when guest blank</strong></span>
    <span class="fc-badge">TIP <strong>call sign + contact</strong></span>
  </div>
</div>

<div class="content-section content-section--b">
  <p>Your repeater is unattended and probably somewhere annoying to reach. When it misbehaves, other operators can see which node is the problem but have no way to reach you unless your contact is on the node itself. Owner info is that note, readable by anyone who can log in as a guest (which is everyone when the guest password is blank).</p>
  <p style="font-size:0.85em;color:#76869a">Keep it brief: call sign or name, a contact method, and maybe a site name. The <code>|</code> character becomes a line break.</p>
  <div class="copyable-code"><pre><code>set owner.info N0CALL | n0call@example.com | Site Name</code></pre></div>
</div>

---

#### Direct Messages

<div class="fc-card-header meshcore-card-meta">
  <div class="fc-badges">
    <span class="fc-badge fc-badge--green">PRIVATE <strong>1-to-1</strong></span>
    <span class="fc-badge fc-badge--green">END-TO-END <strong>encrypted</strong></span>
    <span class="fc-badge">REQUIRES <strong>mutual contacts</strong></span>
  </div>
</div>

<div class="content-section content-section--b">
  <p>A MeshCore DM is encrypted to <strong>one contact's public key</strong>: only they can read it. When no path is known, a DM can flood within the allowed scope and hop limits. Once a path is learned, later messages can follow it. The sender and recipient must have each other’s public keys and contacts added (via advert or contact QR/link). Current apps allow direct and flood retries to be configured in Message Settings.</p>
</div>

---

#### Channels

<div class="fc-card-header meshcore-card-meta">
  <div class="fc-badges">
    <span class="fc-badge fc-badge--green">TYPE <strong>group · shared key</strong></span>
    <span class="fc-badge">NASHMESH <strong>#tn-* · #bna-*</strong></span>
    <span class="fc-badge">PRIVATE <strong>own PSK</strong></span>
  </div>
</div>

<div class="content-section content-section--b">
  <p>A channel is a group room using a shared encryption key. Anyone with the key can read and send messages; the standard Public and predictable hashtag channel keys are not private. Use a securely shared random key for a private channel. Group messages flood through eligible repeaters, without per-recipient delivery confirmation.</p>
  <div class="fc-settings-list" style="margin-top:0.5rem">
    <div class="fc-setting"><span class="fc-setting-label fc-cat-label">Regional</span><span class="fc-setting-value"></span></div>
    <div class="fc-setting"><span class="fc-setting-label"><code>#tn-middle</code></span><span class="fc-setting-value" style="font-weight:400;color:#76869a">all of Middle Tennessee</span></div>
    <div class="fc-setting"><span class="fc-setting-label"><code>#tn-davidson</code></span><span class="fc-setting-value" style="font-weight:400;color:#76869a">your county (#tn-&lt;county&gt; for any nearby one)</span></div>
    <div class="fc-setting"><span class="fc-setting-label fc-cat-label">Topic</span><span class="fc-setting-value"></span></div>
    <div class="fc-setting"><span class="fc-setting-label"><code>#tenntalk</code></span><span class="fc-setting-value" style="font-weight:400;color:#76869a">statewide general chatter</span></div>
    <div class="fc-setting"><span class="fc-setting-label"><code>#ham</code></span><span class="fc-setting-value" style="font-weight:400;color:#76869a">amateur radio operators</span></div>
    <div class="fc-setting"><span class="fc-setting-label fc-cat-label">Bots &amp; testing</span><span class="fc-setting-value"></span></div>
    <div class="fc-setting"><span class="fc-setting-label"><code>#bna-wx</code></span><span class="fc-setting-value" style="font-weight:400;color:#76869a">weather chatter + NashMesh wx bot</span></div>
    <div class="fc-setting"><span class="fc-setting-label"><code>#bna-bot · #bot</code></span><span class="fc-setting-value" style="font-weight:400;color:#76869a">automated traffic from bots</span></div>
    <div class="fc-setting fc-setting--last"><span class="fc-setting-label"><code>#test</code></span><span class="fc-setting-value" style="font-weight:400;color:#76869a">human-to-human "can you hear me?" checks</span></div>
  </div>
</div>

---

### Regions

<div class="content-section content-section--b">
  <p>See the current region layout across Tennessee on the live map.</p>
  <a href="https://regions.nashme.sh" class="fc-link-btn" target="_blank" rel="noopener">View Region Map ↗</a>
</div>

---

#### Channels vs Regions

<div class="fc-card-header meshcore-card-meta">
  <div class="fc-badges">
    <span class="fc-badge">CHANNELS <strong>1-byte hash</strong></span>
    <span class="fc-badge">REGIONS <strong>2-byte hash</strong></span>
    <span class="fc-badge fc-badge--green">RULE <strong>access ≠ propagation</strong></span>
  </div>
</div>

<div class="content-section content-section--b">
  <p>It's easy to assume a channel name scopes where a message travels. It doesn't. MeshCore has two separate mechanisms, and mixing them up is the single biggest cause of flood traffic on a growing mesh.</p>
  <div class="fc-steps-grid">
    <div class="fc-steps-col">
      <h4>Channels</h4>
      <p style="margin:0 0 0.4rem;color:#76869a;font-size:0.9em">"Who gets to read the message"</p>
      <ul style="margin:0;padding-left:1.1em;color:#c9d6e3">
        <li>Controls encryption &amp; access group membership: Public vs <code>#nashmesh</code>.</li>
        <li>Changing the channel name isolates chat visibility, not radio propagation.</li>
      </ul>
    </div>
    <div class="fc-steps-col">
      <h4>Regions</h4>
      <p style="margin:0 0 0.4rem;color:#76869a;font-size:0.9em">"Where the message gets forwarded"</p>
      <ul style="margin:0;padding-left:1.1em;color:#c9d6e3">
        <li>Controls repeater retransmission rules on the RF layer.</li>
        <li>Region names are represented by a 2-byte transport code; scoped packets use a 4-byte transport-code field.</li>
      </ul>
    </div>
  </div>
  <div class="fc-diagram">
    <svg viewBox="0 0 820 190" role="img" style="width:100%;display:block">
      <defs>
        <marker id="cr-arrow-g" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#37e08a"/></marker>
        <marker id="cr-arrow-p" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#9d7bff"/></marker>
      </defs>
      <g font-family="'Fira Mono',monospace" font-size="13.5">
        <text x="14" y="20" fill="#bfa8ff" font-weight="700">CHANNEL controls readership</text>
        <circle cx="60" cy="95" r="19" fill="#0c1118" stroke="#9d7bff" stroke-width="2"/><text x="60" y="100" text-anchor="middle" fill="#d9ccff" font-size="11.5">YOU</text>
        <circle cx="210" cy="62" r="17" fill="#0c1118" stroke="#37e08a" stroke-width="2"/><text x="210" y="67" text-anchor="middle" fill="#9bf0c4" font-size="11.5">B</text>
        <circle cx="210" cy="128" r="17" fill="#0c1118" stroke="#5a6573" stroke-width="2"/><text x="210" y="133" text-anchor="middle" fill="#9aa7b6" font-size="11.5">C</text>
        <line x1="77" y1="86" x2="193" y2="66" stroke="#9d7bff" stroke-width="2" marker-end="url(#cr-arrow-p)"/>
        <line x1="77" y1="104" x2="193" y2="124" stroke="#9d7bff" stroke-width="2" marker-end="url(#cr-arrow-p)"/>
        <text x="270" y="58" fill="#7fd9ab" font-size="13" font-weight="700">✓ reads</text>
        <text x="270" y="123" fill="#8895a8" font-size="12.5">✕ static</text>
        <line x1="410" y1="10" x2="410" y2="180" stroke="#1f2a37"/>
        <text x="440" y="20" fill="#43c4f0" font-weight="700">REGION controls distance</text>
        <circle cx="480" cy="95" r="19" fill="#0c1118" stroke="#43c4f0" stroke-width="2"/><text x="480" y="100" text-anchor="middle" fill="#9fe2fb" font-size="11.5">YOU</text>
        <circle cx="610" cy="95" r="19" fill="#0c1118" stroke="#37e08a" stroke-width="2"/><text x="610" y="100" text-anchor="middle" fill="#9bf0c4" font-size="11.5">RPT</text>
        <circle cx="755" cy="95" r="19" fill="#0c1118" stroke="#5a6573" stroke-width="2"/><text x="755" y="100" text-anchor="middle" fill="#9aa7b6" font-size="10.5">EDGE</text>
        <line x1="499" y1="95" x2="591" y2="95" stroke="#37e08a" stroke-width="2.2" marker-end="url(#cr-arrow-g)"/>
        <line x1="629" y1="95" x2="736" y2="95" stroke="#ff4d63" stroke-width="2" stroke-dasharray="3,6"/>
        <text x="683" y="88" text-anchor="middle" fill="#ff6678" font-size="15" font-weight="700">✕</text>
        <text x="610" y="132" text-anchor="middle" fill="#7fd9ab" font-size="11">forwards ✓</text>
        <text x="755" y="132" text-anchor="middle" fill="#8895a8" font-size="11">drops ✕</text>
      </g>
      <g class="nm-fx nm-anim-layer">
        <circle class="nm-fx nm-pkt" r="3" fill="#9d7bff" opacity="0.95"><animateMotion dur="2.3s" begin="-0.4s" repeatCount="indefinite" calcMode="linear" path="M77 86 L193 66"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.14;0.86;1" dur="2.3s" begin="-0.4s" repeatCount="indefinite"/></circle>
        <circle class="nm-fx nm-pkt" r="3" fill="#9d7bff" opacity="0.95"><animateMotion dur="2.3s" begin="-0.4s" repeatCount="indefinite" calcMode="linear" path="M77 104 L193 124"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.14;0.86;1" dur="2.3s" begin="-0.4s" repeatCount="indefinite"/></circle>
        <circle class="nm-fx nm-pkt" r="3.2" fill="#37e08a" opacity="0.95"><animateMotion dur="2.1s" begin="-0.0s" repeatCount="indefinite" calcMode="linear" path="M499 95 L591 95"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.14;0.86;1" dur="2.1s" begin="-0.0s" repeatCount="indefinite"/></circle>
      </g>
    </svg>
    <p class="fc-caption">Channel decides who can actually decrypt a packet (B has the key, C doesn't). Region controls forwarding, not who can receive a radio transmission or decrypt it.</p>
  </div>
  <div class="fc-callout" style="margin-top:0.75rem">
    <div class="fc-callout-ic">!</div>
    <div>
      <strong>A channel does not limit RF propagation</strong>
      <p>A local channel can still flood through eligible repeaters if unscoped. Region names are encoded to a fixed-size value: longer names do not add more bytes, but scoped packets add a four-byte transport-code field compared with unscoped packets. Scoping can reduce network-wide repeats; it is not a privacy boundary.</p>
    </div>
  </div>
</div>

---

#### Hierarchy & Propagation

<div class="fc-card-header meshcore-card-meta">
  <div class="fc-badges">
    <span class="fc-badge fc-badge--green">TOP-DOWN <strong>cascades to child-regions</strong></span>
    <span class="fc-badge">BOTTOM-UP <strong>blocked at parent-region</strong></span>
  </div>
</div>

<div class="content-section content-section--b">
  <p>Regions nest into a hierarchy. The following describes the proposed forwarding arrangement when repeaters actually carry the listed scopes and allow floods. Geography alone does not configure a repeater.</p>
  <div class="fc-steps-grid">
    <div class="fc-steps-col">
      <h4>Top-down (allowed)</h4>
      <p>Messages sent on a parent-region (e.g. <code>us-tn</code>) can be forwarded through repeaters configured to allow the parent scope as well as their local child scope (<code>us-tn-middle</code>, <code>us-tn-bna</code>). Great for statewide alerts.</p>
    </div>
    <div class="fc-steps-col">
      <h4>Bottom-up (blocked)</h4>
      <p>Local chatter sent on a child-region (<code>us-tn-bna</code>) is not forwarded by backbones that only allow other regions (<code>us-southeast</code>). Protects wide-area airtime.</p>
    </div>
  </div>
  <div class="fc-diagram" style="margin-top:0.5rem">
    <svg viewBox="0 0 820 155" role="img" style="width:100%;display:block">
      <defs>
        <marker id="hz-arrow-g" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#37e08a"/></marker>
        <marker id="hz-arrow-r" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#ff4d63"/></marker>
      </defs>
      <g font-family="'Fira Mono',monospace" font-size="11.5">
        <text x="14" y="16" fill="#7fd9ab" font-weight="700" font-size="13">top-down cascades ✓</text>
        <g fill="#0c1118" stroke="#43c4f0" stroke-width="2">
          <circle cx="55" cy="55" r="15"/><circle cx="205" cy="55" r="15"/><circle cx="355" cy="55" r="15"/><circle cx="505" cy="55" r="15"/><circle cx="655" cy="55" r="15"/>
        </g>
        <line x1="70" y1="55" x2="190" y2="55" stroke="#37e08a" stroke-width="2.2" marker-end="url(#hz-arrow-g)"/>
        <line x1="220" y1="55" x2="340" y2="55" stroke="#37e08a" stroke-width="2.2" marker-end="url(#hz-arrow-g)"/>
        <line x1="370" y1="55" x2="490" y2="55" stroke="#37e08a" stroke-width="2.2" marker-end="url(#hz-arrow-g)"/>
        <line x1="520" y1="55" x2="640" y2="55" stroke="#37e08a" stroke-width="2.2" marker-end="url(#hz-arrow-g)"/>
        <line x1="640" y1="88" x2="70" y2="88" stroke="#ff4d63" stroke-width="1.8" stroke-dasharray="3,6" marker-end="url(#hz-arrow-r)"/>
        <text x="645" y="83" fill="#ff8593" font-weight="700" font-size="12">bottom-up blocked ✕</text>
        <text x="55" y="122" text-anchor="middle" fill="#9fe2fb" font-weight="700">us</text>
        <text x="205" y="122" text-anchor="middle" fill="#9fe2fb" font-weight="700">us-southeast</text>
        <text x="355" y="122" text-anchor="middle" fill="#9fe2fb" font-weight="700">us-tn</text>
        <text x="505" y="122" text-anchor="middle" fill="#9fe2fb" font-weight="700">us-tn-middle</text>
        <text x="655" y="122" text-anchor="middle" fill="#9fe2fb" font-weight="700">us-tn-bna</text>
        <circle cx="760" cy="55" r="15" fill="#0c1118" stroke="#9d7bff" stroke-width="2" stroke-dasharray="2,3"/>
        <text x="760" y="122" text-anchor="middle" fill="#cdb3ff" font-weight="700">nashmesh</text>
        <text x="760" y="138" text-anchor="middle" fill="#7d6ba0" font-size="10">standalone</text>
      </g>
      <g class="nm-fx nm-anim-layer">
        <circle class="nm-fx nm-pkt" r="3" fill="#37e08a" opacity="0.95"><animateMotion dur="1.3s" begin="-0.0s" repeatCount="indefinite" calcMode="linear" path="M70 55 L190 55"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.14;0.86;1" dur="1.3s" begin="-0.0s" repeatCount="indefinite"/></circle>
        <circle class="nm-fx nm-pkt" r="3" fill="#37e08a" opacity="0.95"><animateMotion dur="1.3s" begin="-0.33s" repeatCount="indefinite" calcMode="linear" path="M220 55 L340 55"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.14;0.86;1" dur="1.3s" begin="-0.33s" repeatCount="indefinite"/></circle>
        <circle class="nm-fx nm-pkt" r="3" fill="#37e08a" opacity="0.95"><animateMotion dur="1.3s" begin="-0.66s" repeatCount="indefinite" calcMode="linear" path="M370 55 L490 55"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.14;0.86;1" dur="1.3s" begin="-0.66s" repeatCount="indefinite"/></circle>
        <circle class="nm-fx nm-pkt" r="3" fill="#37e08a" opacity="0.95"><animateMotion dur="1.3s" begin="-1.0s" repeatCount="indefinite" calcMode="linear" path="M520 55 L640 55"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.14;0.86;1" dur="1.3s" begin="-1.0s" repeatCount="indefinite"/></circle>
      </g>
    </svg>
    <p class="fc-caption">Permitted parent scopes reach repeaters carrying those scopes; a repeater that does not allow the child scope will not forward its traffic. <code>nashmesh</code> sits outside the chain entirely.</p>
  </div>
  <p style="font-size:0.85em;color:#76869a;margin-top:0.5rem">High-profile repeaters can carry multiple regions at once to bridge interstate corridors cleanly.</p>
</div>

---

#### Proposed Regions

<div class="fc-card-header meshcore-card-meta">
  <div class="fc-badges">
    <span class="fc-badge">STATUS <strong>proposed</strong></span>
    <span class="fc-badge">FROM <strong>Aug 19, 2026 meetup</strong></span>
  </div>
</div>

<div class="content-section content-section--b">
  <p>Proposed region scope for repeaters serving Middle Tennessee, from top-down flood scope to local tactical use.</p>
  <div class="fc-diagram">
    <svg viewBox="0 0 820 265" role="img" style="width:100%;display:block">
      <g font-family="'Fira Mono',monospace" font-size="12">
        <text x="14" y="20" fill="#76869a" font-weight="700">SCOPE NARROWS → COST DROPS</text>
        <circle cx="230" cy="130" r="95" fill="none" stroke="#ff4d63" stroke-width="2"/>
        <circle cx="230" cy="130" r="80" fill="none" stroke="#ff9f43" stroke-width="2"/>
        <circle cx="230" cy="130" r="65" fill="none" stroke="#ffb627" stroke-width="2"/>
        <circle cx="230" cy="130" r="50" fill="none" stroke="#a3e635" stroke-width="2"/>
        <circle cx="230" cy="130" r="35" fill="none" stroke="#37e08a" stroke-width="2"/>
        <circle cx="230" cy="130" r="18" fill="rgba(34,211,238,.18)" stroke="#22d3ee" stroke-width="2.2"/>
        <text x="230" y="134" text-anchor="middle" fill="#9af0fb" font-size="10.5" font-weight="700">bna</text>
        <line x1="290.8" y1="56.8" x2="390" y2="35" stroke="#ff4d63" stroke-width="1.2"/><text x="400" y="39" fill="#ff9aa6" font-size="12">* &mdash; flood</text>
        <line x1="281.2" y1="68.4" x2="390" y2="63" stroke="#ff9f43" stroke-width="1.2"/><text x="400" y="67" fill="#ffc38f" font-size="12">us &mdash; country</text>
        <line x1="271.6" y1="79.9" x2="390" y2="91" stroke="#ffb627" stroke-width="1.2"/><text x="400" y="95" fill="#ffd98f" font-size="12">us-southeast &mdash; region</text>
        <line x1="262" y1="91.5" x2="390" y2="119" stroke="#a3e635" stroke-width="1.2"/><text x="400" y="123" fill="#c6e96b" font-size="12">us-tn &mdash; state</text>
        <line x1="252.4" y1="103" x2="390" y2="147" stroke="#37e08a" stroke-width="1.2"/><text x="400" y="151" fill="#9bf0c4" font-size="12">us-tn-middle &mdash; division</text>
        <line x1="241.5" y1="116.1" x2="390" y2="175" stroke="#22d3ee" stroke-width="1.2"/><text x="400" y="179" fill="#9af0fb" font-size="12">us-tn-bna &mdash; metro</text>
        <circle cx="65" cy="240" r="10" fill="#0c1118" stroke="#9d7bff" stroke-width="2" stroke-dasharray="2,3"/>
        <text x="100" y="244" fill="#cdb3ff" font-size="12">nashmesh: standalone, local/tactical</text>
      </g>
    </svg>
    <p class="fc-caption">Each ring nests inside the next; pick the narrowest scope that still reaches everyone who needs to hear it. <code>nashmesh</code> is a separate standalone scope, not nested under any ring.</p>
  </div>
  <table class="fc-table">
    <thead><tr><th>Scope</th><th>Region</th><th>Channels</th><th>Notes</th></tr></thead>
    <tbody>
      <tr><td>Flood</td><td><code>*</code></td><td>Any / default</td><td>Unscoped flood across all repeaters unless denied</td></tr>
      <tr><td>Country</td><td><code>us</code></td><td>Public, #bot, #test</td><td>Nationwide layer; wide-area &amp; cross-country</td></tr>
      <tr><td>Country region</td><td><code>us-southeast</code></td><td>Public, #bot, #test</td><td>Multi-state corridor: TN, GA, NC, AL, KY, VA</td></tr>
      <tr><td>State</td><td><code>us-tn</code></td><td>#tn, #tenntalk</td><td>Statewide coordination across all Grand Divisions</td></tr>
      <tr><td>State division</td><td><code>us-tn-middle</code></td><td>#tn-middle</td><td>Middle TN umbrella; flanked by us-tn-east &amp; us-tn-west</td></tr>
      <tr><td>IATA metro</td><td><code>us-tn-bna</code></td><td>#bna-bot, #bna-wx, #bna-test, #wardriving</td><td>Nashville metro, aligned with global MeshMapper</td></tr>
      <tr><td>Local / tactical</td><td><code>nashmesh</code></td><td>#nashmesh</td><td>Dedicated local infrastructure or tactical ops</td></tr>
    </tbody>
  </table>
</div>

---

#### Repeater Setup

<div class="content-section content-section--b">
<p>Optional: add the proposed regions to a Nashville-area repeater. Inspect the existing table first with <code>region</code>. Keep unrelated regions, and leave unscoped traffic (<code>*</code>) allowed during the transition unless local operators agree otherwise. Use the app’s region management screen or the following CLI methods.</p>
<p><strong>What the commands mean:</strong> <code>region put &lt;new-region&gt; [parent-region]</code>. The second name is the parent, not a duplicate region. The resulting hierarchy is:</p>
<pre class="meshcore-region-tree" aria-label="Resulting region hierarchy"><code>*
├── us
│   └── us-southeast
│       └── us-tn
│           └── us-tn-middle
│               └── us-tn-bna
└── nashmesh</code></pre>

<h4>Add individual regions</h4>
<p>Run the individual commands from top to bottom. Each has its own copy button.</p>
<p style="margin:0.65rem 0 0.15rem"><strong>United States</strong></p>
<div class="copyable-code"><pre style="padding-right:5.6rem !important;white-space:pre-wrap;overflow-wrap:anywhere"><code style="white-space:inherit;overflow-wrap:inherit">region put us</code></pre></div>
<p style="margin:0.65rem 0 0.15rem"><strong>Southeast</strong></p>
<div class="copyable-code"><pre style="padding-right:5.6rem !important;white-space:pre-wrap;overflow-wrap:anywhere"><code style="white-space:inherit;overflow-wrap:inherit">region put us-southeast us</code></pre></div>
<p style="margin:0.65rem 0 0.15rem"><strong>Tennessee</strong></p>
<div class="copyable-code"><pre style="padding-right:5.6rem !important;white-space:pre-wrap;overflow-wrap:anywhere"><code style="white-space:inherit;overflow-wrap:inherit">region put us-tn us-southeast</code></pre></div>
<p style="margin:0.65rem 0 0.15rem"><strong>Middle Tennessee</strong></p>
<div class="copyable-code"><pre style="padding-right:5.6rem !important;white-space:pre-wrap;overflow-wrap:anywhere"><code style="white-space:inherit;overflow-wrap:inherit">region put us-tn-middle us-tn</code></pre></div>
<p style="margin:0.65rem 0 0.15rem"><strong>Nashville metro</strong></p>
<div class="copyable-code"><pre style="padding-right:5.6rem !important;white-space:pre-wrap;overflow-wrap:anywhere"><code style="white-space:inherit;overflow-wrap:inherit">region put us-tn-bna us-tn-middle</code></pre></div>
<p style="margin:0.65rem 0 0.15rem"><strong>NashMesh (standalone)</strong></p>
<div class="copyable-code"><pre style="padding-right:5.6rem !important;white-space:pre-wrap;overflow-wrap:anywhere"><code style="white-space:inherit;overflow-wrap:inherit">region put nashmesh</code></pre></div>

<hr style="margin:1.2rem 0">
<div class="fc-callout" style="margin-top:0.75rem">
  <div class="fc-callout-ic">+</div>
  <div style="min-width:0;width:100%">
    <strong>OR ADD ALL WITH ONE COMMAND</strong>
    <p>Verified in MeshCore 1.19.0. Copy the single command below instead of entering the six individual commands. The <code>|*</code> returns to the root so <code>nashmesh</code> is a separate region.</p>
    <div class="copyable-code"><pre style="padding-right:5.6rem !important;white-space:pre-wrap;overflow-wrap:anywhere"><code style="white-space:inherit;overflow-wrap:inherit">region def us us-southeast us-tn us-tn-middle us-tn-bna|* nashmesh</code></pre></div>
    <p>Existing named regions may be reparented and set to allow floods; inspect your configuration before running this. If the firmware does not support <code>region def</code>, use the individual commands. See the <a href="https://github.com/meshcore-dev/MeshCore/blob/repeater-v1.19.0/docs/cli_commands.md#define-region-hierarchy-single-line">versioned CLI reference</a>.</p>
  </div>
</div>
<hr style="margin:1.2rem 0">

<h4>Verify and save (required for either method)</h4>
<div class="copyable-code"><pre style="padding-right:5.6rem !important;white-space:pre-wrap;overflow-wrap:anywhere"><code style="white-space:inherit;overflow-wrap:inherit">region</code></pre></div>
<p>Confirm the parent relationships and flood permissions; if the reply is truncated, inspect over USB or use <code>region get &lt;name&gt;</code>. A failed bulk operation may have made partial changes. Once correct, save:</p>
<div class="copyable-code"><pre style="padding-right:5.6rem !important;white-space:pre-wrap;overflow-wrap:anywhere"><code style="white-space:inherit;overflow-wrap:inherit">region save</code></pre></div>
</div>

---

#### Editing Regions

<div class="fc-card-header meshcore-card-meta">
  <div class="fc-badges">
    <span class="fc-badge fc-badge--green">COMMAND <strong>region remove</strong></span>
    <span class="fc-badge">SAVE <strong>region save</strong></span>
  </div>
</div>

<div class="fc-callout">
  <div class="fc-callout-ic">!</div>
  <div>
    <strong>Removing a region with child-regions fails until the child-regions are gone</strong>
    <p>A region can't be removed while another region still lists it as a parent-region. Remove the child-regions first (deepest first), then remove the region itself, then rebuild anything that pointed at it. Example: renaming <code>us-tn-mid</code> to <code>us-tn-middle</code>:</p>
  </div>
</div>

<div class="content-section content-section--b" style="margin-top:0.5rem">
  <p><code>region remove &lt;name&gt;</code> &mdash; <code>name</code> is the exact region to delete. Fails if any other region still lists it as a parent-region.</p>
  <ol class="meshcore-steps">
<li><div class="meshcore-step-text">Remove the child-region, then the parent-region being replaced:</div>
  <div class="copyable-code" style="margin:0.2rem 0 0.2rem"><pre><code>region remove us-tn-bna</code></pre></div>
  <div class="copyable-code" style="margin:0 0 0.5rem"><pre><code>region remove us-tn-mid</code></pre></div></li>
  <li><div class="meshcore-step-text">Add the renamed parent-region and its child-region back:</div>
  <div class="copyable-code" style="margin:0.2rem 0 0.2rem"><pre><code>region put us-tn-middle us-tn</code></pre></div>
  <div class="copyable-code" style="margin:0 0 0.5rem"><pre><code>region put us-tn-bna us-tn-middle</code></pre></div></li>
  <li><div class="meshcore-step-text">Review the table and save to flash when correct:</div>
  <div class="copyable-code"><pre><code>region</code></pre></div>
  <div class="copyable-code"><pre><code>region save</code></pre></div></li>
</ol>
  <p>For USB serial only, <code>region list allowed</code> also lists enabled regions.</p>
</div>

---

#### Tips

<div class="fc-card-header meshcore-card-meta">
  <div class="fc-badges">
    <span class="fc-badge">DISCOVER <strong>region selector → Discover Regions</strong></span>
    <span class="fc-badge">TAG <strong>Show Channel Message Region Scopes</strong></span>
    <span class="fc-badge fc-badge--green">SCOPE <strong>Set Region Scope</strong></span>
  </div>
</div>

<div class="content-section content-section--b">
  <p>Once connected to your <strong>Companion</strong>, the app can discover and configure regions. Repeater admins can edit regions in Remote Management or use the CLI/USB configurator. Once local repeaters are configured:</p>
  <ul style="margin:0;padding-left:1.1em;color:#c9d6e3">
    <li style="margin-bottom:0.6rem"><strong>Find nearby Regions:</strong> <code>Settings → Network Settings → Default Region Scope</code>, open the region selector and discover/add nearby regions. Back out without choosing a default if you only want to discover.<br><span style="color:#76869a;font-size:0.9em">See Regions being advertised by repeaters in range and add them to your Companion.</span></li>
    <li style="margin-bottom:0.6rem"><strong>Show Region tags on messages:</strong> <code>Settings → Message Settings → Show Channel Message Region Scopes</code><br><span style="color:#76869a;font-size:0.9em">This lets you see which Region each scoped message is using.</span></li>
    <li><strong>Choose where your messages go:</strong> <code>Channel conversation → Channel Settings → Set Region Scope</code><br><span style="color:#76869a;font-size:0.9em">Select the region for that channel’s outgoing flood messages. A per-channel scope overrides the default; default scope may also affect flooded DMs, adverts and remote logins/requests. During the transition, leave the default unset unless your routes are verified.</span></li>
  </ul>
  <div class="fc-callout" style="margin-top:0.75rem">
    <div class="fc-callout-ic">!</div>
    <div>
      <strong>Think of the Region Scope as choosing how far that channel's messages should travel through the mesh</strong>
    </div>
  </div>
</div>

---

### Bots

##### Weather Bot

<div class="fc-card-header meshcore-card-meta">
  <div class="fc-badges">
    <span class="fc-badge fc-badge--green">HOME <strong>Nashville</strong></span>
    <span class="fc-badge">US wx</span>
    <span class="fc-badge">WORLD gwx</span>
    <span class="fc-badge">ON <strong>#bna-wx</strong></span>
    <span class="fc-badge">SCOPE <strong>us-tn-bna</strong></span>
  </div>
</div>

<div class="content-section content-section--b">
  <p>Message any of these on <strong>#bna-wx</strong>. <code>wx</code> uses NOAA (US only); <code>gwx</code> uses Open-Meteo (worldwide). Leave off a place and it defaults to Nashville.</p>
  <div class="fc-callout" style="margin-top:0.5rem">
    <div class="fc-callout-ic">!</div>
    <div>
      <strong>BNA-WX-BOT only replies on <code>#bna-wx</code> scoped to <code>us-tn-bna</code></strong>
      <p>Bot replies are scoped to <code>us-tn-bna</code>; a relay that does not allow that scope will not forward them. Direct reception may still be possible.</p>
    </div>
  </div>
  <div class="fc-settings-list" style="margin-top:0.5rem">
    <div class="fc-setting"><span class="fc-setting-label fc-cat-label">US weather (wx)</span><span class="fc-setting-value"></span></div>
    <div class="fc-setting"><span class="fc-setting-label"><code>wx</code></span><span class="fc-setting-value" style="font-weight:400;color:#76869a">Nashville forecast (bot's home)</span></div>
    <div class="fc-setting"><span class="fc-setting-label"><code>wx franklin, tn</code></span><span class="fc-setting-value" style="font-weight:400;color:#76869a">city, state</span></div>
    <div class="fc-setting"><span class="fc-setting-label"><code>wx 37130</code></span><span class="fc-setting-value" style="font-weight:400;color:#76869a">ZIP code</span></div>
    <div class="fc-setting"><span class="fc-setting-label"><code>wx nashville tomorrow</code></span><span class="fc-setting-value" style="font-weight:400;color:#76869a">tomorrow's forecast</span></div>
    <div class="fc-setting"><span class="fc-setting-label"><code>wx nashville 3d</code></span><span class="fc-setting-value" style="font-weight:400;color:#76869a">3-day (also 5d, 7d)</span></div>
    <div class="fc-setting"><span class="fc-setting-label"><code>wx nashville hourly</code></span><span class="fc-setting-value" style="font-weight:400;color:#76869a">hourly forecast</span></div>
    <div class="fc-setting"><span class="fc-setting-label"><code>wx 37130 alerts</code></span><span class="fc-setting-value" style="font-weight:400;color:#76869a">active weather alerts</span></div>
    <div class="fc-setting"><span class="fc-setting-label fc-cat-label">Worldwide (gwx)</span><span class="fc-setting-value"></span></div>
    <div class="fc-setting"><span class="fc-setting-label"><code>gwx tokyo</code></span><span class="fc-setting-value" style="font-weight:400;color:#76869a">city lookup</span></div>
    <div class="fc-setting"><span class="fc-setting-label"><code>gwx paris, france</code></span><span class="fc-setting-value" style="font-weight:400;color:#76869a">city, country</span></div>
    <div class="fc-setting"><span class="fc-setting-label fc-cat-label">Precipitation nowcast</span><span class="fc-setting-value"></span></div>
    <div class="fc-setting"><span class="fc-setting-label"><code>rain</code></span><span class="fc-setting-value" style="font-weight:400;color:#76869a">rain at home · rain 37130 for a place</span></div>
    <div class="fc-setting"><span class="fc-setting-label"><code>snow</code></span><span class="fc-setting-value" style="font-weight:400;color:#76869a">snow depth · snow denver for a place</span></div>
    <div class="fc-setting"><span class="fc-setting-label fc-cat-label">Ham &amp; solar extras</span><span class="fc-setting-value"></span></div>
    <div class="fc-setting"><span class="fc-setting-label"><code>aurora</code></span><span class="fc-setting-value" style="font-weight:400;color:#76869a">aurora / KP-index forecast</span></div>
    <div class="fc-setting"><span class="fc-setting-label"><code>hfcond</code></span><span class="fc-setting-value" style="font-weight:400;color:#76869a">HF band propagation</span></div>
    <div class="fc-setting"><span class="fc-setting-label"><code>solar</code></span><span class="fc-setting-value" style="font-weight:400;color:#76869a">solar conditions + HF band status</span></div>
    <div class="fc-setting"><span class="fc-setting-label"><code>aqi nashville</code></span><span class="fc-setting-value" style="font-weight:400;color:#76869a">air quality index</span></div>
    <div class="fc-setting fc-setting--last"><span class="fc-setting-label"><code>satpass iss</code></span><span class="fc-setting-value" style="font-weight:400;color:#76869a">satellite pass predictions</span></div>
  </div>
</div>

---

##### Test Bot

<div class="fc-card-header meshcore-card-meta">
  <div class="fc-badges">
    <span class="fc-badge fc-badge--green">CHECK <strong>test · ping</strong></span>
    <span class="fc-badge fc-badge--green">PATHS <strong>tracer · path</strong></span>
    <span class="fc-badge">ON <strong>#bot · #bna-bot</strong></span>
  </div>
</div>

<div class="content-section content-section--b">
  <p>These are local bot commands, not MeshCore firmware commands. Use <code>help</code> to confirm current availability and whether path/prefix lookups accept multibyte IDs. Reachability and routing checks: message a command on <strong>#bot</strong> or <strong>#bna-bot</strong> and BNABot answers with connection info, decoded paths, and network lookups.</p>
  <div class="fc-settings-list" style="margin-top:0.5rem">
    <div class="fc-setting"><span class="fc-setting-label fc-cat-label">Core checks</span><span class="fc-setting-value"></span></div>
    <div class="fc-setting"><span class="fc-setting-label"><code>test</code></span><span class="fc-setting-value" style="font-weight:400;color:#76869a">confirms bot got your message; reports direct/routed, SNR, path</span></div>
    <div class="fc-setting"><span class="fc-setting-label"><code>ping</code></span><span class="fc-setting-value" style="font-weight:400;color:#76869a">simplest liveness check → Pong!</span></div>
    <div class="fc-setting"><span class="fc-setting-label"><code>help</code></span><span class="fc-setting-value" style="font-weight:400;color:#76869a">lists all commands · help &lt;cmd&gt; for details</span></div>
    <div class="fc-setting"><span class="fc-setting-label fc-cat-label">Path &amp; link diagnostics</span><span class="fc-setting-value"></span></div>
    <div class="fc-setting"><span class="fc-setting-label"><code>path</code></span><span class="fc-setting-value" style="font-weight:400;color:#76869a">decode and show the full routing path your message took</span></div>
    <div class="fc-setting"><span class="fc-setting-label"><code>tracer 01,7a,55</code></span><span class="fc-setting-value" style="font-weight:400;color:#76869a">round-trip trace; bot hears the reply (use this one)</span></div>
    <div class="fc-setting"><span class="fc-setting-label"><code>trace 01,7a,55</code></span><span class="fc-setting-value" style="font-weight:400;color:#76869a">one-direction trace; return may not be heard</span></div>
    <div class="fc-setting"><span class="fc-setting-label"><code>multitest</code></span><span class="fc-setting-value" style="font-weight:400;color:#76869a">listens 6 s and collects every unique path: how many routes are live</span></div>
    <div class="fc-setting"><span class="fc-setting-label fc-cat-label">Network utility</span><span class="fc-setting-value"></span></div>
    <div class="fc-setting"><span class="fc-setting-label"><code>prefix 1A</code></span><span class="fc-setting-value" style="font-weight:400;color:#76869a">look up repeaters by their 2-char prefix</span></div>
    <div class="fc-setting"><span class="fc-setting-label"><code>stats</code></span><span class="fc-setting-value" style="font-weight:400;color:#76869a">bot usage over the last 24 h</span></div>
    <div class="fc-setting fc-setting--last"><span class="fc-setting-label"><code>channels</code></span><span class="fc-setting-value" style="font-weight:400;color:#76869a">list / inspect hashtag channels on the network</span></div>
  </div>
</div>

---

### Maintenance & Reference

##### Flashing Over the Air (OTA)

<div class="content-section content-section--b">
<p>Back up your configuration and private identity before firmware changes, and test upgrades on reachable nodes before unattended sites. Select the exact hardware, role and stable firmware in the <a href="https://flasher.meshcore.io">web flasher</a>. Do not erase merely to update.</p>
<h4>ESP32 repeater / room server — Wi-Fi</h4>
<ol class="meshcore-steps">
<li><div class="meshcore-step-text">Download the non-merged <code>.bin</code> for your board and role. Log into the target through Remote Management and run:</div>
<div class="copyable-code"><pre style="padding-right:5.6rem !important;white-space:pre-wrap;overflow-wrap:anywhere"><code style="white-space:inherit;overflow-wrap:inherit">start ota</code></pre></div></li>
<li><div class="meshcore-step-text">Connect your laptop or phone to the MeshCore OTA access point. Open the URL shown in the CLI response (typically this one) and confirm the node name before uploading.</div>
<div class="copyable-code"><pre style="padding-right:5.6rem !important;white-space:pre-wrap;overflow-wrap:anywhere"><code style="white-space:inherit;overflow-wrap:inherit">http://192.168.4.1/update</code></pre></div></li>
<li><div class="meshcore-step-text">Upload the non-merged binary and wait for completion and reboot. A merged binary is for a fresh install, not OTA.</div></li>
</ol>
<p><a href="https://blog.meshcore.io/2026/04/01/esp-ota-update">Official ESP32 OTA guide</a></p>
<h4>nRF52 — Bluetooth DFU</h4>
<ol class="meshcore-steps">
<li><div class="meshcore-step-text">Download the firmware <code>.zip</code> for the exact board and role (do not unzip). Use the Nordic nRF Device Firmware Update app on <a href="https://apps.apple.com/us/app/nrf-device-firmware-update/id1624454660">iOS</a> or Android. OTA is supported for repeaters/room servers and supported companion boards running firmware 1.15+.</div></li>
<li><div class="meshcore-step-text">For a repeater, log in and run <code>start ota</code>. For a supported companion, use its firmware update/DFU procedure. Select the correct device in the DFU app while within Bluetooth range. Follow the recommended DFU settings in the official guide, then upload the ZIP.</div></li>
<li><div class="meshcore-step-text">Wait for the update and reboot. For supported boards, the <a href="https://blog.meshcore.io/2026/04/06/otafix-bootloader">OTAFIX bootloader</a> is recommended for recovery; install and verify it while physical access is available.</div></li>
</ol>
<p><a href="https://blog.meshcore.io/2026/04/02/nrf-ota-update">Official nRF OTA guide</a> · <a href="https://docs.meshcore.io/faq/">OTA FAQ</a></p>
<h4>After updating</h4>
<div class="copyable-code"><pre style="padding-right:5.6rem !important;white-space:pre-wrap;overflow-wrap:anywhere"><code style="white-space:inherit;overflow-wrap:inherit">ver</code></pre></div>
<div class="copyable-code"><pre style="padding-right:5.6rem !important;white-space:pre-wrap;overflow-wrap:anywhere"><code style="white-space:inherit;overflow-wrap:inherit">clock</code></pre></div>
<p>Verify firmware, identity, configuration, reception and clock. For a remote repeater with incorrect time, use <code>clock sync</code>. Do not repeatedly attempt an update on an inaccessible repeater without a recovery plan.</p>
<p><strong>Advanced:</strong> <a href="https://blog.meshcore.io/2026/12/09/gdfu-intro">GDFU</a> can extend OTA range on supported nRF52840/SX1262 hardware using a special bootloader and local proxy over a direct GFSK link. It is not a standard multi-hop MeshCore update.</p>
</div>

---

#### Troubleshooting

<div class="fc-card-header meshcore-card-meta">
  <div class="fc-badges">
    <span class="fc-badge fc-badge--green">START <strong>radio match</strong></span>
    <span class="fc-badge">THEN <strong>discovery</strong></span>
    <span class="fc-badge">THEN <strong>signal</strong></span>
    <span class="fc-badge">LAST <strong>deafness</strong></span>
  </div>
</div>

<div class="content-section content-section--b">
  <p>Work down the list. Stop at the first thing that's wrong.</p>
  <div class="fc-settings-list" style="margin-top:0.5rem">
    <div class="fc-setting"><span class="fc-setting-label"><strong>1</strong> Same channel?</span><span class="fc-setting-value" style="font-weight:400;color:#76869a">freq · BW · SF · preset identical to the mesh</span></div>
    <div class="fc-setting"><span class="fc-setting-label"><strong>2</strong> Traded adverts?</span><span class="fc-setting-value" style="font-weight:400;color:#76869a">send an advert, open Discover, add contacts or share their QR codes</span></div>
    <div class="fc-setting"><span class="fc-setting-label"><strong>3</strong> Signal above the floor?</span><span class="fc-setting-value" style="font-weight:400;color:#76869a">compare actual packet delivery, RSSI/SNR, antenna and clear path</span></div>
    <div class="fc-setting"><span class="fc-setting-label"><strong>4</strong> Radio gone deaf?</span><span class="fc-setting-value" style="font-weight:400;color:#76869a">if reception has failed and noise floor is pinned, try AGC reset or reboot</span></div>
    <div class="fc-setting fc-setting--last"><span class="fc-setting-label"><strong>5</strong> One-way link?</span><span class="fc-setting-value" style="font-weight:400;color:#76869a">they hear you but you don't; check your RX: antenna, coax, local interference</span></div>
  </div>
  <div class="fc-settings-list" style="margin-top:0.75rem">
    <div class="fc-setting" style="font-size:0.78em"><span class="fc-setting-label" style="color:#9bdcfb;font-weight:700">Symptom</span><span class="fc-setting-value" style="color:#9bdcfb">First move</span></div>
    <div class="fc-setting"><span class="fc-setting-label">No one hears me</span><span class="fc-setting-value" style="font-weight:400;color:#76869a">confirm preset / radio params match exactly</span></div>
    <div class="fc-setting"><span class="fc-setting-label">Contacts list is empty</span><span class="fc-setting-value" style="font-weight:400;color:#76869a">send an advert; the mesh is quiet by design</span></div>
    <div class="fc-setting"><span class="fc-setting-label">Heard, but barely</span><span class="fc-setting-value" style="font-weight:400;color:#76869a">raise the antenna before anything else; height beats power</span></div>
    <div class="fc-setting"><span class="fc-setting-label">Was fine, now deaf</span><span class="fc-setting-value" style="font-weight:400;color:#76869a">reboot or AGC reset; suspect a pinned noise floor</span></div>
    <div class="fc-setting fc-setting--last"><span class="fc-setting-label">They hear me, I don't</span><span class="fc-setting-value" style="font-weight:400;color:#76869a">check both ends: RX, TX, interference and path/scope</span></div>
  </div>
  <div class="fc-callout">
    <div class="fc-callout-ic">!</div>
    <div>
      <strong>Reset stale paths and verify scope</strong>
      <p>After moving, send an advert to refresh nearby discovery. If a DM’s cached route fails, reset that contact’s path and retry by flood. Check region scope, path hash compatibility, both contacts, radio settings, time and permissions. An advert alone does not repair all cached routes.</p>
    </div>
  </div>
</div>

---

#### Field Cards

<div class="content-section content-section--b">
  <p>The NashMesh Field Cards are a 25-card reference deck. This PDF predates the December 2026 setup refresh; follow the current webpage for menu paths and commands until the deck is updated. Thanks to KA4RLW for putting them together.</p>
  <a href="https://nashme.sh/static/docs/nashmesh_field_cards.pdf" class="fc-download-btn" download>Download Field Cards PDF</a>
</div>

<div class="ai-badge-footer"><span class="page-title-ai-badge">AI Assisted Page</span></div>
