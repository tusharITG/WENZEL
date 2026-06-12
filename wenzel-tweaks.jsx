const WENZEL_TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#8B5CF6",
  "liveState": "countdown",
  "marqueeDur": 26,
  "foil": true,
  "displayFont": "pokemon"
}/*EDITMODE-END*/;

function WenzelTweaksApp() {
  const [t, setTweak] = useTweaks(WENZEL_TWEAK_DEFAULTS);

  React.useEffect(() => {
    const r = document.documentElement;
    r.style.setProperty('--accent', t.accent);
    r.style.setProperty('--marquee-dur', t.marqueeDur + 's');
    document.body.dataset.foil = t.foil ? 'on' : 'off';
    document.body.dataset.font = t.displayFont;
    const isLive = t.liveState === 'live';
    document.body.dataset.live = isLive ? 'true' : 'false';
    if (window.__applyLiveState) window.__applyLiveState(isLive);
  }, [t]);

  return (
    <TweaksPanel>
      <TweakSection label="Brand" />
      <TweakRadio
        label="Display font"
        value={t.displayFont}
        options={['pokemon', 'condensed']}
        onChange={(v) => setTweak('displayFont', v)}
      />
      <TweakColor
        label="Accent"
        value={t.accent}
        options={['#8B5CF6', '#A855F7', '#6D5AE0', '#7C3AED']}
        onChange={(v) => setTweak('accent', v)}
      />
      <TweakToggle
        label="Foil shimmer"
        value={t.foil}
        onChange={(v) => setTweak('foil', v)}
      />
      <TweakSection label="Hero" />
      <TweakRadio
        label="Stream state"
        value={t.liveState}
        options={['countdown', 'live']}
        onChange={(v) => setTweak('liveState', v)}
      />
      <TweakSection label="Motion" />
      <TweakSlider
        label="Marquee loop"
        value={t.marqueeDur}
        min={10}
        max={60}
        step={1}
        unit="s"
        onChange={(v) => setTweak('marqueeDur', v)}
      />
    </TweaksPanel>
  );
}

ReactDOM.createRoot(document.getElementById('tweaks-root')).render(<WenzelTweaksApp />);
