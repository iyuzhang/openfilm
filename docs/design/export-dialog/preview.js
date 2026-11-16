const FORM = document.querySelector('#export-form');
const PRESET = document.querySelector('#preset');
const CODEC = document.querySelector('#codec');
const RESOLUTION = document.querySelector('#resolution');
const FPS = document.querySelector('#fps');
const QUALITY = document.querySelector('#quality');
const FRAME = document.querySelector('#frame');
const LOUDNESS = document.querySelector('#loudness');
const SIDECAR = document.querySelector('#sidecar');
const SOUND = document.querySelector('#sound');
const CAPTIONS = document.querySelector('#captions');
const DEFAULTS = { codec: 'h264', resolution: '1080', fps: 'source', quality: 'high', frame: 'current', loudness: 'mixed', sidecar: 'none' };
const ENCODINGS = { h264: ['MP4', 'H.264'], hevc: ['MP4', 'HEVC'], prores422hq: ['MOV', 'ProRes 422 HQ'], prores4444: ['MOV', 'ProRes 4444'], hevc_alpha: ['MOV', 'HEVC + Alpha'], vp9: ['WebM', 'VP9'], png: ['ZIP', 'PNG sequence'] };
const CONTROLS = { codec: CODEC, resolution: RESOLUTION, fps: FPS, quality: QUALITY, frame: FRAME, loudness: LOUDNESS, sidecar: SIDECAR };

document.querySelector('#recommended').addEventListener('click', () => applyPreset('default'));
PRESET.addEventListener('change', () => applyPreset(PRESET.value));
for (const control of Object.values(CONTROLS)) control.addEventListener('change', () => { PRESET.value = 'custom'; render(); });
for (const control of [SOUND, CAPTIONS]) control.addEventListener('change', render);
for (const control of document.querySelectorAll('[name=range]')) control.addEventListener('change', () => {
  document.querySelector('.range-fields').hidden = FORM.elements.range.value === 'all';
});
FORM.addEventListener('submit', (event) => { event.preventDefault(); document.querySelector('#preview-note').textContent = 'This is a design preview; no export was started.'; });
render();

function applyPreset(preset) {
  for (const [key, control] of Object.entries(CONTROLS)) control.value = DEFAULTS[key];
  FRAME.value = preset === 'shorts' ? '9:16' : preset === 'youtube' ? '16:9' : 'current';
  SOUND.checked = true;
  CAPTIONS.checked = preset !== 'youtube';
  PRESET.value = preset;
  render();
}

function render() {
  const [container, codec] = ENCODINGS[CODEC.value];
  const fps = FPS.value === 'source' ? '30' : FPS.value;
  const quality = QUALITY.selectedOptions[0].text;
  const frame = FRAME.selectedOptions[0].text;
  const hasQuality = ['h264', 'hevc', 'vp9'].includes(CODEC.value);
  QUALITY.disabled = !hasQuality;
  const isPng = CODEC.value === 'png';
  LOUDNESS.disabled = !SOUND.checked || isPng;
  SOUND.disabled = isPng;
  SIDECAR.disabled = isPng;
  const encoding = [codec, `${fps} fps`, ...(hasQuality ? [quality] : []), frame];
  if (SOUND.checked && !isPng && LOUDNESS.value !== 'mixed') encoding.push(`${LOUDNESS.value} LUFS`);
  if (!isPng && SIDECAR.value !== 'none') encoding.push(`+ ${SIDECAR.selectedOptions[0].text}`);
  document.querySelector('#encoding-summary').textContent = encoding.join(' · ');
  const resolution = RESOLUTION.value === '2160' ? '4K' : `${RESOLUTION.value}p`;
  const output = document.querySelector('#output-summary');
  output.replaceChildren(document.createTextNode(`${container} · ${codec} · ${resolution} · ${fps} fps`), document.createElement('br'));
  const details = document.createElement('span');
  details.textContent = [SOUND.checked && !isPng ? 'Sound on' : 'No sound', CAPTIONS.checked ? 'Subtitles burned in' : 'Subtitles off', ...(!isPng && SIDECAR.value !== 'none' ? [`+ ${SIDECAR.selectedOptions[0].text}`] : [])].join(' · ');
  output.append(details);
}
