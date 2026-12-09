(() => {
  const figure = document.querySelector('[data-neutrino-animation]');
  if (!figure) return;

  const canvas = figure.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const sourceImage = figure.querySelector('img');
  const toggle = figure.querySelector('button');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');

  const width = canvas.width;
  const height = canvas.height;
  const cascadeStart = 4100;
  const cascadeVertexTime = 900;
  const cycle = 7000;
  const vertexTime = 900;
  const exitTime = 2140;
  const entry = { x: 0, y: 457 };
  const vertex = { x: 594, y: 657 };
  const end = { x: 880, y: 414 };
  const cascadeEntry = { x: 884, y: 68 };
  const cascadeVertex = { x: 354, y: 397 };
  const cascadeRange = 230;
  const length = Math.hypot(end.x - vertex.x, end.y - vertex.y);
  const dx = (end.x - vertex.x) / length;
  const dy = (end.y - vertex.y) / length;
  const refractiveIndex = 1.34;
  const cosAngle = 1 / refractiveIndex;
  const sinAngle = Math.sqrt(1 - cosAngle * cosAngle);
  const muonSpeed = length / (exitTime - vertexTime);
  const lightSpeed = muonSpeed / refractiveIndex;
  const clamp = value => Math.min(1, Math.max(0, value));
  const point = (distance, lateral = 0) => ({
    x: vertex.x + distance * dx - lateral * dy,
    y: vertex.y + distance * dy + lateral * dx
  });
  const fadeAfter = (time, start, duration) => 1 - clamp((time - start) / duration);
  const between = (start, finish, fraction) => ({
    x: start.x + (finish.x - start.x) * fraction,
    y: start.y + (finish.y - start.y) * fraction
  });

  /* Solve for the emission point whose direct ray reaches each module at the Cherenkov angle. */
  const trackHits = [
    [828, 594, 19], [821, 656, 22], [657, 381, 18], [695, 383, 14],
    [823, 394, 24], [657, 169, 20], [840, 203, 15], [823, 134, 24]
  ].flatMap(([x, y, radius]) => {
    const center = { x, y };
    const along = (x - vertex.x) * dx + (y - vertex.y) * dy;
    const lateral = Math.abs((y - vertex.y) * dx - (x - vertex.x) * dy);
    const emission = along - lateral * cosAngle / sinAngle;
    const distanceToCenter = lateral / sinAngle;
    if (emission < 0 || emission > length || distanceToCenter <= radius) return [];

    const from = point(emission);
    const distanceToSurface = distanceToCenter - radius;
    const to = between(from, center, distanceToSurface / distanceToCenter);
    const emittedAt = vertexTime + emission / muonSpeed;
    const arrival = emittedAt + distanceToSurface / lightSpeed;
    return [{ center, radius, from, to, emittedAt, arrival }];
  });
  /* Treat the compact shower as a localized source in this two-dimensional view. */
  const cascadeHits = [
    [185, 393, 24], [309, 383, 18], [397, 394, 24], [482, 383, 19],
    [551, 381, 17], [406, 201, 15], [309, 168, 19], [309, 594, 18], [483, 594, 19]
  ].flatMap(([x, y, radius]) => {
    const center = { x, y };
    const distance = Math.hypot(x - cascadeVertex.x, y - cascadeVertex.y);
    const surface = distance - radius;
    if (surface <= 0 || surface > cascadeRange) return [];
    return [{
      center, radius, from: cascadeVertex, to: between(cascadeVertex, center, surface / distance),
      emittedAt: cascadeVertexTime, arrival: cascadeVertexTime + surface / lightSpeed
    }];
  });

  let background = null;
  function prepareBackground() {
    const base = document.createElement('canvas');
    base.width = width;
    base.height = height;
    const pixels = base.getContext('2d');
    pixels.drawImage(sourceImage, 0, 0, width, height);
    let image;
    try {
      image = pixels.getImageData(0, 0, width, height);
    } catch (error) {
      if (error.name === 'SecurityError') return;
      throw error;
    }

    /* Quiet the old white line and labels in the display layer, preserving the original artwork. */
    const labels = [[76, 462, 17], [105, 482, 18], [129, 527, 21], [296, 532, 32], [330, 594, 26], [550, 591, 47]];
    const foreground = [[309, 594, 18], [398, 655, 23], [483, 594, 19], [610, 654, 24]];
    const pixelsRGBA = image.data;
    const original = pixelsRGBA.slice();
    const sampleColumn = (x, y, channel) => {
      const values = [];
      for (let offset = -12; offset <= 12; offset += 4) {
        const row = Math.min(height - 1, Math.max(0, Math.round(y + offset)));
        values.push(original[(row * width + x) * 4 + channel]);
      }
      return values.sort((a, b) => a - b)[2];
    };
    for (let x = 0; x < 630; x++) {
      const lineY = entry.y + (vertex.y - entry.y) * x / vertex.x;
      const top = [0, 1, 2].map(channel => sampleColumn(x, lineY - 105, channel));
      const bottom = [0, 1, 2].map(channel => sampleColumn(x, lineY + 75, channel));
      for (let y = 405; y < 718; y++) {
        const lineMask = fadeAfter(Math.abs(y - lineY), 29, 32) * fadeAfter(x, 579, 31);
        let labelMask = 0;
        for (const [lx, ly, size] of labels) {
          labelMask = Math.max(labelMask, fadeAfter(Math.hypot(x - lx, y - ly), size * 0.8, size * 0.48));
        }
        let mask = Math.max(lineMask, labelMask);
        if (mask === 0) continue;
        for (const [sx, sy, radius] of foreground) {
          const protect = fadeAfter(Math.hypot(x - sx, y - sy), radius - 4, 8);
          mask *= 1 - protect * 0.93;
        }
        const offset = (y * width + x) * 4;
        const fraction = clamp((y - lineY + 105) / 180);
        const blend = mask * mask * (3 - 2 * mask);
        for (let channel = 0; channel < 3; channel++) {
          const low = Math.min(top[channel], bottom[channel]);
          const high = Math.max(top[channel], bottom[channel]);
          const replacement = high > low * 1.45 + 7 ? low : top[channel] + (bottom[channel] - top[channel]) * fraction;
          pixelsRGBA[offset + channel] += (replacement - pixelsRGBA[offset + channel]) * blend;
        }
      }
    }
    pixels.putImageData(image, 0, 0);
    background = document.createElement('canvas');
    background.width = width;
    background.height = height;
    const backgroundContext = background.getContext('2d');
    backgroundContext.filter = 'brightness(0.72)';
    backgroundContext.drawImage(base, 0, 0);
  }

  function glow(x, y, radius, color, alpha) {
    if (alpha <= 0) return;
    const bloom = ctx.createRadialGradient(x, y, 0, x, y, radius);
    bloom.addColorStop(0, 'rgba(' + color + ',' + alpha + ')');
    bloom.addColorStop(0.33, 'rgba(' + color + ',' + alpha * 0.32 + ')');
    bloom.addColorStop(1, 'rgba(' + color + ',0)');
    ctx.fillStyle = bloom;
    ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  }

  function coneEdges(emission, time) {
    const travel = (time - vertexTime - emission / muonSpeed) * lightSpeed;
    const along = emission + travel * cosAngle;
    const radius = travel * sinAngle;
    return [point(along, -radius), point(along, radius)];
  }

  function wavefront(time, distance, opacity) {
    if (distance < 1 || opacity <= 0) return;
    const oldest = Math.max(0, distance - 260);
    const [backLeft, backRight] = coneEdges(oldest, time);
    const [frontLeft, frontRight] = coneEdges(distance, time);
    const tip = point(distance);
    const wash = ctx.createLinearGradient(tip.x, tip.y - 1, backLeft.x, backLeft.y);
    wash.addColorStop(0, 'rgba(133,229,255,' + opacity * 0.22 + ')');
    wash.addColorStop(1, 'rgba(44,139,245,' + opacity * 0.035 + ')');
    ctx.fillStyle = wash;
    ctx.strokeStyle = 'rgba(126,215,255,' + opacity * 0.37 + ')';
    ctx.lineWidth = 1.45;
    ctx.beginPath();
    ctx.moveTo(backLeft.x, backLeft.y);
    ctx.lineTo(frontLeft.x, frontLeft.y);
    ctx.lineTo(frontRight.x, frontRight.y);
    ctx.lineTo(backRight.x, backRight.y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    /* Mark successive cross sections on the same propagating envelope as the direct rays. */
    for (let emission = Math.floor(distance / 52) * 52; emission > oldest; emission -= 52) {
      const [left, right] = coneEdges(emission, time);
      const span = Math.hypot(left.x - right.x, left.y - right.y);
      if (span < 10) continue;
      ctx.beginPath();
      ctx.moveTo(left.x, left.y);
      ctx.quadraticCurveTo((left.x + right.x) / 2 - dx * span * 0.14, (left.y + right.y) / 2 - dy * span * 0.14, right.x, right.y);
      ctx.stroke();
    }
  }

  function incomingTrack(time, start, interaction, arrival, flavor) {
    const progress = clamp(time / arrival);
    const opacity = fadeAfter(time, arrival + 130, 470);
    if (progress <= 0 || opacity <= 0) return;
    const head = between(start, interaction, progress);
    const trail = ctx.createLinearGradient(start.x, start.y, head.x, head.y);
    trail.addColorStop(0, 'rgba(170,197,237,' + opacity * 0.28 + ')');
    trail.addColorStop(1, 'rgba(235,245,255,' + opacity * 0.94 + ')');
    ctx.save();
    ctx.strokeStyle = trail;
    ctx.lineWidth = 2.5;
    ctx.setLineDash([10, 9]);
    ctx.beginPath();
    ctx.moveTo(start.x, start.y);
    ctx.lineTo(head.x, head.y);
    ctx.stroke();
    ctx.restore();
    const markerOpacity = clamp(time / 100) * fadeAfter(time, arrival, 150);
    incomingMarker(head, markerOpacity, flavor);
  }

  function incomingMarker(head, opacity, flavor) {
    if (opacity <= 0) return;
    glow(head.x, head.y, 34, '204,227,255', opacity);
    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.fillStyle = '#f5f9ff';
    ctx.beginPath();
    ctx.arc(head.x, head.y, 6.8, 0, Math.PI * 2);
    ctx.fill();

    const x = Math.min(width - 90, head.x + 22);
    const y = Math.max(11, head.y - 68);
    ctx.font = '700 43px system-ui, sans-serif';
    ctx.textBaseline = 'middle';
    const symbolWidth = ctx.measureText('ν').width;
    ctx.fillStyle = 'rgba(12, 27, 49, 0.91)';
    ctx.strokeStyle = 'rgba(163, 196, 240, 0.74)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(x, y, 73, 53, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#edf5ff';
    ctx.fillText('ν', x + 15, y + 24);
    ctx.font = '650 28px system-ui, sans-serif';
    ctx.fillText(flavor, x + 17 + symbolWidth, y + 35);
    ctx.restore();
  }

  function drawHit(hit, time) {
    if (time < hit.emittedAt || time > hit.arrival + 520) return;
    const progress = clamp((time - hit.emittedAt) / (hit.arrival - hit.emittedAt));
    const pulse = between(hit.from, hit.to, progress);
    const tail = between(hit.from, hit.to, Math.max(0, progress - 0.45));
    const afterArrival = fadeAfter(time, hit.arrival, 210);
    const streak = ctx.createLinearGradient(tail.x, tail.y, pulse.x, pulse.y);
    streak.addColorStop(0, 'rgba(105,222,255,0)');
    streak.addColorStop(1, 'rgba(139,244,255,' + afterArrival * 0.94 + ')');
    ctx.strokeStyle = streak;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(tail.x, tail.y);
    ctx.lineTo(pulse.x, pulse.y);
    ctx.stroke();
    glow(pulse.x, pulse.y, 14, '112,234,255', afterArrival);

    if (time < hit.arrival) return;
    const age = time - hit.arrival;
    const brightness = clamp(age / 35) * fadeAfter(age, 95, 425);
    const { x, y } = hit.center;
    glow(x, y, hit.radius * 2.25, '90,216,255', brightness * 0.86);
    ctx.strokeStyle = 'rgba(151,235,255,' + brightness * 0.95 + ')';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y, hit.radius, 0, Math.PI * 2);
    ctx.stroke();
  }

  function drawTrack(time) {
    incomingTrack(time, entry, vertex, vertexTime, 'μ');
    if (time >= vertexTime) {
      const progress = clamp((time - vertexTime) / (exitTime - vertexTime));
      const distance = length * progress;
      const tip = point(distance);
      const afterExit = fadeAfter(time, exitTime + 340, 820);
      const flash = fadeAfter(time, vertexTime, 320);
      glow(vertex.x, vertex.y, 50, '133,245,255', flash * 0.9);

      wavefront(time, distance, afterExit);

      const trail = ctx.createLinearGradient(vertex.x, vertex.y, tip.x, tip.y);
      trail.addColorStop(0, 'rgba(65,206,255,' + afterExit * 0.24 + ')');
      trail.addColorStop(0.8, 'rgba(92,233,255,' + afterExit * 0.9 + ')');
      trail.addColorStop(1, 'rgba(226,255,255,' + afterExit + ')');
      ctx.strokeStyle = trail;
      ctx.lineWidth = 4.1;
      ctx.shadowColor = '#5ccfff';
      ctx.shadowBlur = 13 * afterExit;
      ctx.beginPath();
      ctx.moveTo(vertex.x, vertex.y);
      ctx.lineTo(tip.x, tip.y);
      ctx.stroke();
      ctx.shadowBlur = 0;
      glow(tip.x, tip.y, 32, '117,239,255', afterExit);
      if (afterExit > 0) {
        ctx.fillStyle = 'rgba(238,255,255,' + afterExit + ')';
        ctx.beginPath();
        ctx.arc(tip.x, tip.y, 4.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    trackHits.forEach(hit => drawHit(hit, time));
  }

  function drawCascade(time) {
    incomingTrack(time, cascadeEntry, cascadeVertex, cascadeVertexTime, 'e');
    const age = time - cascadeVertexTime;
    if (age < 0) return;

    const { x, y } = cascadeVertex;
    const flash = fadeAfter(age, 70, 550);
    glow(x, y, 78, '100,203,255', flash * 0.95);
    glow(x, y, 27, '229,249,255', flash);

    if (flash > 0) {
      const direction = Math.atan2(y - cascadeEntry.y, x - cascadeEntry.x);
      const growth = clamp(age / 220);
      const branches = [[-0.87, 25], [-0.57, 32], [-0.29, 45], [-0.05, 54], [0.25, 46], [0.53, 35], [0.81, 26]];
      ctx.lineWidth = 2.4;
      for (const [offset, reach] of branches) {
        const heading = direction + offset;
        const tip = { x: x + growth * reach * Math.cos(heading), y: y + growth * reach * Math.sin(heading) };
        const trail = ctx.createLinearGradient(x, y, tip.x, tip.y);
        trail.addColorStop(0, 'rgba(220,248,255,' + flash * 0.94 + ')');
        trail.addColorStop(1, 'rgba(95,204,255,0)');
        ctx.strokeStyle = trail;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(tip.x, tip.y);
        ctx.stroke();
      }
    }

    /* The leading flash and contacts use the same radius = light speed × time. */
    const radius = age * lightSpeed;
    if (radius > 1 && radius < cascadeRange + 35) {
      const alpha = clamp(age / 95) * fadeAfter(radius, cascadeRange - 28, 63);
      ctx.strokeStyle = 'rgba(145,223,255,' + alpha * 0.58 + ')';
      ctx.lineWidth = 2;
      ctx.shadowColor = '#47b9ff';
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, 2 * Math.PI);
      ctx.stroke();
      ctx.shadowBlur = 0;
      glow(x, y, radius, '63,155,246', alpha * 0.2);
    }
    cascadeHits.forEach(hit => drawHit(hit, time));
  }

  function draw(time) {
    ctx.clearRect(0, 0, width, height);
    if (background) ctx.drawImage(background, 0, 0);
    if (time < cascadeStart) drawTrack(time);
    else drawCascade(time - cascadeStart);
  }

  let elapsed = motion.matches ? 2150 : 0;
  let frame = null;
  let previousTime = null;
  let playbackRequested = !motion.matches;
  let onScreen = !('IntersectionObserver' in window);

  function tick(now) {
    if (previousTime !== null) elapsed = (elapsed + now - previousTime) % cycle;
    previousTime = now;
    draw(elapsed);
    frame = requestAnimationFrame(tick);
  }

  function syncPlayback() {
    toggle.textContent = playbackRequested ? 'Ⅱ' : '▶';
    toggle.setAttribute('aria-label', playbackRequested ? 'Pause neutrino animation' : 'Play neutrino animation');
    const shouldPlay = playbackRequested && onScreen && !document.hidden;
    if (shouldPlay && frame === null) {
      previousTime = null;
      frame = requestAnimationFrame(tick);
    } else if (!shouldPlay && frame !== null) {
      cancelAnimationFrame(frame);
      frame = null;
    }
  }

  function initialize() {
    if (!sourceImage.naturalWidth) return;
    prepareBackground();
    if (!background) return;
    draw(elapsed);
    sourceImage.alt = 'Schematic of a muon track and an electron-neutrino cascade lighting an underwater optical array in turn';
    canvas.hidden = false;
    toggle.hidden = false;

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(([entry]) => {
        onScreen = entry.isIntersecting;
        syncPlayback();
      }, { rootMargin: '0px', threshold: 0 });
      observer.observe(figure);
    }

    toggle.addEventListener('click', () => {
      playbackRequested = !playbackRequested;
      syncPlayback();
    });
    document.addEventListener('visibilitychange', syncPlayback);
    motion.addEventListener('change', () => {
      playbackRequested = !motion.matches;
      if (motion.matches) {
        elapsed = 2150;
        draw(elapsed);
      }
      syncPlayback();
    });
    syncPlayback();
  }

  if (sourceImage.complete) initialize();
  else sourceImage.addEventListener('load', initialize, { once: true });
})();
