// Falken's Room. Un punto per stella, in coordinate locali con Z verso lo spettatore.
function createFalkenCRT(count) {
    const paths = [];
    const points = [];
    const tau = 2 * Math.PI;

    function trace(length, at, light = 1) {
        paths.push({ length, at, light });
    }

    function edge(a, b, light = 1) {
        const d = b.map((v, i) => v - a[i]);
        trace(Math.hypot(...d), t => a.map((v, i) => v + d[i] * t), light);
    }

    function rect(x, y, z, w, h, r, light = 1, horizontal = false) {
        const a = w / 2 - r, b = h / 2 - r;
        const pos = (u, v) => horizontal ? [x + u, y, z + v] : [x + u, y + v, z];
        for (let i = 0; i < 4; i++) {
            const cx = i === 0 || i === 3 ? a : -a;
            const cy = i < 2 ? b : -b;
            const angle = i * Math.PI / 2;
            trace(r * Math.PI / 2, t => pos(
                cx + r * Math.cos(angle + t * Math.PI / 2),
                cy + r * Math.sin(angle + t * Math.PI / 2)
            ), light);
            if (i % 2 === 0) edge(pos(cx, cy + Math.sign(cy) * r), pos(-cx, cy + Math.sign(cy) * r), light);
            else edge(pos(cx + Math.sign(cx) * r, cy), pos(cx + Math.sign(cx) * r, -cy), light);
        }
    }

    function circle(x, y, z, r, light = 1, horizontal = false) {
        trace(tau * r, t => {
            const u = r * Math.cos(t * tau), v = r * Math.sin(t * tau);
            return horizontal ? [x + u, y, z + v] : [x + u, y + v, z];
        }, light);
    }

    // Scocca, prese d'aria e piedini.
    rect(0, 8, 12, 124, 88, 5);
    rect(0, 8, 6, 124, 88, 5, 0.65);
    rect(0, 8, -33, 122, 86, 5, 0.78);
    rect(0, 8, -49, 84, 66, 7, 0.85);
    for (let i = 0; i < 13; i++) {
        const x = (i - 6) * 4;
        edge([x, 30, -49], [x, 15, -49], 0.62);
    }
    for (const s of [-1, 1]) {
        for (const v of [-1, 1]) {
            edge([57 * s, 8 + 44 * v, 12], [56 * s, 8 + 43 * v, -33], 0.86);
            edge([56 * s, 8 + 43 * v, -33], [35 * s, 8 + 33 * v, -49], 0.45);
        }
        for (let i = 0; i < 8; i++) {
            const z = -24 + i * 3.25;
            edge([61.6 * s, 38, z], [61.6 * s, 18, z], 0.57);
        }
        rect(44 * s, -39, 0, 20, 6, 1, 0.75);
    }

    // Cornice del vetro e comandi.
    rect(-12, 9, 13, 91, 75, 8, 0.95);
    rect(-12, 9, 15, 84, 68, 13);
    edge([36, -31, 13], [36, 47, 13], 0.85);
    for (const y of [34, 13]) {
        circle(48, y, 13, 8.5, 0.9);
        circle(48, y, 17, 6.6);
        edge([45, y - 4, 17.4], [51, y + 4, 17.4]);
    }
    for (let i = 0; i < 9; i++) {
        const y = -2 - 2.6 * i;
        edge([40, y, 13], [56, y, 13], 0.72);
    }
    edge([42, -28, 13], [47, -28, 13]);

    // Il razzo della galassia in pixel art.
    const pixels = [
        '000010000',
        '000111000',
        '000111000',
        '001111100',
        '001101100',
        '001000100',
        '001101100',
        '011111110',
        '111111111',
        '110111011',
        '100000001',
        '000101000',
        '000010000'
    ];
    pixels.forEach((row, j) => [...row].forEach((on, i) => {
        if (on === '0') return;
        const x = -12 + (i - 4) * 3.25, y = 10 + (6 - j) * 3.25;
        for (const dx of [-0.64, 0.64]) {
            for (const dy of [-0.64, 0.64]) points.push([x + dx, y + dy, 18, 1.1]);
        }
    }));
    for (const [x, y] of [[-43, 16], [11, 28], [-32, -11], [17, -7]]) {
        edge([x - 3.5, y, 16], [x + 3.5, y, 16]);
        edge([x, y - 3.5, 16], [x, y + 3.5, 16]);
    }
    for (let i = 0; i < 34; i++) {
        const x = -12 + (i % 2 ? 1 : -1) * (17 + (i * 3.711) % 19);
        points.push([x, 9 + Math.sin(i * 677) * 25, 16, 0.5 + 0.42 * Math.cos(i * 13)]);
    }

    // Joystick con pulsante, leva a sfera e cavo.
    rect(42, -42, 54, 46, 34, 4, 1, true);
    rect(42, -34, 54, 44, 32, 4, 1, true);
    for (const s of [-1, 1]) {
        for (const d of [-1, 1]) edge([42 + 19 * s, -42, 54 + d * 17], [42 + 18 * s, -34, 54 + d * 16]);
        edge([37 + s * 2, -31, 53], [37 + s * 2, -13, 53]);
    }
    circle(37, -34, 53, 10, 1, true);
    circle(37, -31, 53, 7, 1, true);
    circle(55, -34, 61, 5, 1, true);
    circle(55, -31, 61, 5, 1, true);
    const ballCount = 145;
    for (let i = 0; i < ballCount; i++) {
        const y = 1 - 2 * (i + 0.5) / ballCount;
        const r = Math.sqrt(1 - y * y), a = i * 2.399963;
        points.push([37 + 9 * r * Math.cos(a), -6 + 9 * y, 53 + 9 * r * Math.sin(a), 0.97]);
    }
    trace(135, t => [
        19 - 63 * Math.sin(t * 3.42), -41 + 7 * t ** 8, 54 + 10 * Math.sin(t * tau) - 42 * t * t
    ], 0.82);

    // Distribuisci tutte le stelle rimaste in proporzione alla lunghezza dei tratti.
    const total = paths.reduce((sum, p) => sum + p.length, 0);
    const available = count - points.length;
    let used = 0;
    for (const path of paths) {
        const n = Math.round((used + path.length) * available / total) - Math.round(used * available / total);
        used += path.length;
        for (let i = 0; i < n; i++) {
            points.push([...path.at(i / n), path.light * (0.66 + 0.34 * Math.sin(i * 18.73) ** 2)]);
        }
    }

    // Partenza di tre quarti, poi un giro completo con lo stesso angolo degli altri modelli.
    return function updateCRT(angle, positions, colors, distance) {
        const yaw = angle - 0.43;
        const pitch = 0.24;
        const ca = Math.cos(yaw), sa = Math.sin(yaw), cb = Math.cos(pitch), sb = Math.sin(pitch);
        const focal = 520;
        const eyeX = -sa * cb * focal, eyeY = sb * focal, eyeZ = ca * cb * focal;
        for (let i = 0; i < count; i++) {
            const [x, y, z, light] = points[i];
            const u = x * ca + z * sa, v = z * ca - x * sa;
            const depth = v * cb + y * sb;
            // Compensa la prospettiva del viewport per conservare quella del modello.
            const k = (1 - depth / distance) / (1 - depth / focal);
            const offset = i * 3;
            positions[offset] = u * k;
            positions[offset + 1] = (y * cb - v * sb) * k;
            positions[offset + 2] = depth;

            // Attenua le linee dietro la scocca e la sfera del joystick.
            let dim = 1;
            if ((eyeZ > 12 && z < 11.9) || (eyeZ < -33 && z > -32.9)) {
                const faceZ = eyeZ > 12 ? 12 : -33;
                const t = (faceZ - z) / (eyeZ - z);
                if (Math.abs(x + (eyeX - x) * t) < 61 && Math.abs(y + (eyeY - y) * t - 8) < 43) dim = 0.06;
            }
            if (Math.abs(eyeX) > 62 && Math.abs(x) < 61.2) {
                const t = (Math.sign(eyeX) * 61.2 - x) / (eyeX - x);
                const sideZ = z + (eyeZ - z) * t;
                if (sideZ < 11.9 && sideZ > -33 && Math.abs(y + (eyeY - y) * t - 8) < 42) dim = 0.075;
            }
            if (eyeZ > 53 && z < 43) {
                const t = (53 - z) / (eyeZ - z);
                if ((x + (eyeX - x) * t - 37) ** 2 + (y + (eyeY - y) * t + 6) ** 2 < 81) dim = 0.025;
            }
            const value = Math.min(1, light * dim * (0.93 + depth * 0.002));
            const shade = colors[offset] + (value - colors[offset]) * 0.12;
            colors[offset] = colors[offset + 1] = colors[offset + 2] = shade;
        }
    };
}
