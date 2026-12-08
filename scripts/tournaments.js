(function () {
	'use strict';

	function storedLang() {
		try {
			var ls = localStorage.getItem('lang');
			if (ls === 'ru' || ls === 'en') return ls;
		} catch (e) {}
		var m = document.cookie.match(/(?:^|; )lang=([^;]*)/);
		if (m) {
			var v = decodeURIComponent(m[1]);
			if (v === 'ru' || v === 'en') return v;
		}
		return 'ru';
	}

	function storeLang(lang) {
		try {
			localStorage.setItem('lang', lang);
		} catch (e) {}
		document.cookie = 'lang=' + lang + '; Path=/; Max-Age=31536000; SameSite=Lax';
	}

	function applyLang(lang) {
		if (lang !== 'ru' && lang !== 'en') return;
		document.documentElement.lang = lang;
		document.querySelectorAll('[data-ru][data-en]').forEach(function (el) {
			var val = el.getAttribute('data-' + lang);
			if (val != null) {
				el.textContent = val;
			}
		});
		document.querySelectorAll('[data-placeholder-ru][data-placeholder-en]').forEach(function (input) {
			var ph = input.getAttribute('data-placeholder-' + lang);
			if (ph != null) input.placeholder = ph;
		});
		document.querySelectorAll('.lang-switch [data-lang]').forEach(function (b) {
			b.classList.toggle('active', b.getAttribute('data-lang') === lang);
		});
		updateHeadersLang();
		if (typeof renderParticipantsGrid === 'function') {
			renderParticipantsGrid(currentRosterFilter, currentRosterSearch);
		}
		storeLang(lang);
	}

	document.querySelectorAll('.lang-switch [data-lang]').forEach(function (b) {
		b.addEventListener('click', function (e) {
			e.preventDefault();
			applyLang(b.getAttribute('data-lang'));
		});
	});

	var MODES = {
		finals: {
			rounds: [16, 8, 4, 2, 1],
			names_ru: ['1/8 финала', '1/4 финала', 'Полуфинал', 'Финал', 'Чемпион'],
			names_en: ['Round of 16', 'Quarterfinals', 'Semifinals', 'Final', 'Champion'],
			baseStep: 48,
			slotW: 160,
			slotH: 28,
			colGap: 72
		},
		pool1: {
			rounds: [64, 32, 16, 8, 4, 2, 1],
			names_ru: ['1/32 финала', '1/16 финала', '1/8 финала', '1/4 финала', 'Полуфинал', 'Финал сетки', 'Победитель 1–64'],
			names_en: ['Round of 64', 'Round of 32', 'Round of 16', 'Quarterfinals', 'Semifinals', 'Bracket Final', 'Winner 1–64'],
			baseStep: 40,
			slotW: 160,
			slotH: 28,
			colGap: 70
		},
		pool2: {
			rounds: [64, 32, 16, 8, 4, 2, 1],
			names_ru: ['1/32 финала', '1/16 финала', '1/8 финала', '1/4 финала', 'Полуфинал', 'Финал сетки', 'Победитель 65–128'],
			names_en: ['Round of 64', 'Round of 32', 'Round of 16', 'Quarterfinals', 'Semifinals', 'Bracket Final', 'Winner 65–128'],
			baseStep: 40,
			slotW: 160,
			slotH: 28,
			colGap: 70
		},
		all: {
			rounds: [128, 64, 32, 16, 8, 4, 2, 1],
			names_ru: ['1/64 финала', '1/32 финала', '1/16 финала', '1/8 финала', '1/4 финала', 'Полуфинал', 'Финал', 'Чемпион'],
			names_en: ['Round of 64', 'Round of 32', 'Round of 16', 'Quarterfinals', 'Semifinals', 'Bracket Final', 'Final', 'Champion'],
			baseStep: 38,
			slotW: 155,
			slotH: 26,
			colGap: 66
		}
	};

	function getSlotPlayer(modeKey, colIndex, rowIndex) {
		if (!window.TOURNAMENT_ROSTER) return null;
		var roster = window.TOURNAMENT_ROSTER;

		if (modeKey === 'finals') {
			if (!window.TOURNAMENT_RESULTS) return null;
			var fNick = window.TOURNAMENT_RESULTS[(colIndex + 3) + '_' + rowIndex];
			if (!fNick) return null;
			return roster.find(function (p) { return p.nick === fNick; }) || { nick: fNick, registered: true, seed: 0 };
		}

		if (colIndex === 0) {
			if (modeKey === 'pool1') {
				return roster[rowIndex] || null;
			} else if (modeKey === 'pool2') {
				return roster[64 + rowIndex] || null;
			} else if (modeKey === 'all') {
				return roster[rowIndex] || null;
			}
			return null;
		}

		if (!window.TOURNAMENT_RESULTS) return null;
		var offset = (modeKey === 'pool2') ? (64 >> colIndex) : 0;
		var nick = window.TOURNAMENT_RESULTS[colIndex + '_' + (offset + rowIndex)];
		if (!nick) return null;
		return roster.find(function (p) { return p.nick === nick; }) || { nick: nick, registered: true, seed: 0 };
	}

	var currentModeKey = 'finals';
	var viewportWrapper = document.getElementById('bracket-viewport');
	var stageContainer = document.getElementById('bracket-stage');
	var headersRow = document.getElementById('bracket-headers');
	var svgContainer = document.getElementById('bracket-svg');
	var zoomLabel = document.getElementById('zoom-val');

	if (!viewportWrapper || !stageContainer || !svgContainer) return;

	var PAD_X = 24;
	var PAD_Y = 20;

	var curPositions = [];
	var curTotalW = 1200;
	var curTotalH = 800;

	var slotLookup = {};
	var lineLookup = {};
	var highlightedSlots = [];
	var highlightedLines = [];

	var scale = 1.0;
	var panX = 40;
	var panY = 20;
	var isDragging = false;
	var isTouchDragging = false;
	var startX = 0, startY = 0, startPanX = 0, startPanY = 0;
	var lastPinchDist = 0;
	var rafId = null;

	var canHover = window.matchMedia && window.matchMedia('(hover: hover)').matches;
	if (window.matchMedia) {
		try {
			window.matchMedia('(hover: hover)').addEventListener('change', function (e) {
				canHover = e.matches;
			});
		} catch (err) {}
	}

	function calculatePositions(mode) {
		var rounds = mode.rounds;
		var baseStep = mode.baseStep;
		var positions = [];

		for (var c = 0; c < rounds.length; c++) {
			positions[c] = [];
			var count = rounds[c];
			for (var i = 0; i < count; i++) {
				var y;
				if (c === 0) {
					y = PAD_Y + i * baseStep + baseStep / 2;
				} else {
					var y1 = positions[c - 1][2 * i];
					var y2 = positions[c - 1][2 * i + 1];
					y = (y1 + y2) / 2;
				}
				positions[c][i] = y;
			}
		}
		return positions;
	}

	function updateHeadersLang() {
		if (!headersRow) return;
		var mode = MODES[currentModeKey];
		var lang = document.documentElement.lang === 'en' ? 'en' : 'ru';
		var names = lang === 'en' ? mode.names_en : mode.names_ru;
		var headers = headersRow.querySelectorAll('.bracket-round-header');
		headers.forEach(function (h, idx) {
			if (names[idx]) h.textContent = names[idx];
		});
	}

	function renderHeaders(mode) {
		if (!headersRow) return;
		var lang = document.documentElement.lang === 'en' ? 'en' : 'ru';
		var names = lang === 'en' ? mode.names_en : mode.names_ru;

		headersRow.innerHTML = '';
		headersRow.style.width = curTotalW + 'px';
		headersRow.style.paddingLeft = PAD_X + 'px';
		headersRow.style.gap = mode.colGap + 'px';

		for (var c = 0; c < mode.rounds.length; c++) {
			var div = document.createElement('div');
			div.className = 'bracket-round-header';
			div.style.width = mode.slotW + 'px';
			div.textContent = names[c] || ('R' + (c + 1));
			headersRow.appendChild(div);
		}
	}

	function clearSlotHover() {
		while (highlightedSlots.length > 0) {
			var s = highlightedSlots.pop();
			s.classList.remove('highlighted');
		}
		while (highlightedLines.length > 0) {
			var l = highlightedLines.pop();
			l.classList.remove('highlighted');
			l.setAttribute('marker-end', 'url(#bracket-arrow)');
		}
	}

	function highlightPath(startCol, startIdx) {
		clearSlotHover();
		var startSlot = slotLookup[startCol + '_' + startIdx];
		if (startSlot) {
			startSlot.classList.add('highlighted');
			highlightedSlots.push(startSlot);
		}

		var curCol = startCol;
		var curIdx = startIdx;
		var maxCol = MODES[currentModeKey].rounds.length - 1;

		while (curCol < maxCol) {
			var nextCol = curCol + 1;
			var nextIdx = Math.floor(curIdx / 2);
			var line = lineLookup[nextCol + '_' + nextIdx];
			if (line) {
				line.classList.add('highlighted');
				line.setAttribute('marker-end', 'url(#bracket-arrow-hi)');
				highlightedLines.push(line);
			}
			var nextSlot = slotLookup[nextCol + '_' + nextIdx];
			if (nextSlot) {
				nextSlot.classList.add('highlighted');
				highlightedSlots.push(nextSlot);
			}
			curCol = nextCol;
			curIdx = nextIdx;
		}
	}

	function buildSvg(mode) {
		var rounds = mode.rounds;
		var slotW = mode.slotW;
		var slotH = mode.slotH;
		var colGap = mode.colGap;
		var colStep = slotW + colGap;

		curPositions = calculatePositions(mode);
		curTotalW = PAD_X * 2 + (rounds.length - 1) * colStep + slotW + 40;
		curTotalH = curPositions[0][rounds[0] - 1] + PAD_Y + mode.baseStep;

		svgContainer.setAttribute('width', curTotalW);
		svgContainer.setAttribute('height', curTotalH);
		svgContainer.innerHTML = '';

		slotLookup = {};
		lineLookup = {};
		highlightedSlots = [];
		highlightedLines = [];

		var defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
		defs.innerHTML =
			'<marker id="bracket-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">' +
			'<polygon points="0,1 6.5,3.5 0,6" fill="#843254" />' +
			'</marker>' +
			'<marker id="bracket-arrow-hi" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">' +
			'<polygon points="0,1 6.5,3.5 0,6" fill="#f2cf4e" />' +
			'</marker>';
		svgContainer.appendChild(defs);

		var linesGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
		linesGroup.setAttribute('class', 'bracket-lines-group');
		svgContainer.appendChild(linesGroup);

		var slotsGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
		slotsGroup.setAttribute('class', 'bracket-slots-group');
		svgContainer.appendChild(slotsGroup);

		for (var col = 0; col < rounds.length - 1; col++) {
			var x0 = PAD_X + col * colStep + slotW;
			var x1 = PAD_X + (col + 1) * colStep;
			var dx = x1 - x0;
			var nextCount = rounds[col + 1];

			for (var m = 0; m < nextCount; m++) {
				var y1 = curPositions[col][2 * m];
				var y2 = curPositions[col][2 * m + 1];
				var yMid = curPositions[col + 1][m];

				var xTurn = x0 + dx * 0.45;
				var xMerge = x0 + dx * 0.65;

				var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
				var d =
					'M ' + x0 + ' ' + y1 +
					' L ' + (x0 + 8) + ' ' + y1 +
					' C ' + xTurn + ' ' + y1 + ', ' + (xTurn - 3) + ' ' + yMid + ', ' + xMerge + ' ' + yMid +
					' L ' + (x1 - 1) + ' ' + yMid +
					' M ' + x0 + ' ' + y2 +
					' L ' + (x0 + 8) + ' ' + y2 +
					' C ' + xTurn + ' ' + y2 + ', ' + (xTurn - 3) + ' ' + yMid + ', ' + xMerge + ' ' + yMid;

				path.setAttribute('d', d);
				path.setAttribute('class', 'bracket-connector-line');
				path.setAttribute('marker-end', 'url(#bracket-arrow)');

				lineLookup[(col + 1) + '_' + m] = path;
				linesGroup.appendChild(path);
			}
		}

		for (var c = 0; c < rounds.length; c++) {
			var count = rounds[c];
			var x = PAD_X + c * colStep;
			var isChampion = (c === rounds.length - 1);

			for (var i = 0; i < count; i++) {
				var y = curPositions[c][i];
				var player = getSlotPlayer(currentModeKey, c, i);

				var rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
				rect.setAttribute('x', x);
				rect.setAttribute('y', y - slotH / 2);
				rect.setAttribute('width', slotW);
				rect.setAttribute('height', slotH);
				rect.setAttribute('rx', '4');
				rect.setAttribute('ry', '4');
				rect.setAttribute('class', 'bracket-slot-rect' + (isChampion ? ' champion-slot' : ''));
				rect.setAttribute('data-col', c);
				rect.setAttribute('data-idx', i);

				if (player) {
					rect.setAttribute('data-nick', player.nick);
					rect.setAttribute('data-seed', player.seed);
				}

				slotLookup[c + '_' + i] = rect;
				slotsGroup.appendChild(rect);

				if (player && player.registered) {
					var avatar = document.createElementNS('http://www.w3.org/2000/svg', 'image');
					avatar.setAttribute('x', x + 5);
					avatar.setAttribute('y', y - 10);
					avatar.setAttribute('width', 20);
					avatar.setAttribute('height', 20);
					var avUrl = window.getPlayerAvatarUrl ? window.getPlayerAvatarUrl(player.nick, 24) : '/Bingo-Site-/assets/avatars/' + encodeURIComponent(player.nick) + '.png';
					avatar.setAttribute('data-nick', player.nick);
					avatar.setAttribute('href', avUrl);
					avatar.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', avUrl);
					avatar.setAttribute('class', 'bracket-slot-avatar');
					avatar.addEventListener('error', function () {
						var rawNick = this.getAttribute('data-nick') || '';
						if (!rawNick) return;
						var nick = encodeURIComponent(rawNick);
						var cur = this.getAttribute('href') || '';
						if (cur.indexOf('assets/avatars') !== -1) {
							var fb1 = 'https://crafthead.net/helm/' + nick + '/24';
							this.setAttribute('href', fb1);
							this.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', fb1);
						} else if (cur.indexOf('crafthead.net') !== -1) {
							var fb2 = 'https://mc-heads.net/avatar/' + nick + '/24';
							this.setAttribute('href', fb2);
							this.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', fb2);
						} else {
							var svgSteve = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 8 8"><rect width="8" height="8" fill="%23b47a57"/><rect x="2" y="1" width="4" height="2" fill="%2326160d"/><rect x="1" y="2" width="6" height="1" fill="%2326160d"/><rect x="1" y="3" width="1" height="2" fill="%2326160d"/><rect x="6" y="3" width="1" height="2" fill="%2326160d"/><rect x="1" y="4" width="2" height="1" fill="%23fff"/><rect x="5" y="4" width="2" height="1" fill="%23fff"/><rect x="2" y="4" width="1" height="1" fill="%234b3e86"/><rect x="5" y="4" width="1" height="1" fill="%234b3e86"/><rect x="3" y="5" width="2" height="1" fill="%237e4e37"/><rect x="2" y="6" width="4" height="1" fill="%2367371c"/></svg>';
							this.setAttribute('href', svgSteve);
							this.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', svgSteve);
						}
					});
					slotsGroup.appendChild(avatar);

					var displayName = player.nick.length > 14 ? (player.nick.slice(0, 12) + '…') : player.nick;
					var nameText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
					nameText.setAttribute('x', x + 30);
					nameText.setAttribute('y', y);
					nameText.setAttribute('class', 'bracket-slot-name');
					nameText.textContent = displayName;
					if (displayName !== player.nick) {
						var titleEl = document.createElementNS('http://www.w3.org/2000/svg', 'title');
						titleEl.textContent = player.nick;
						nameText.appendChild(titleEl);
					}
					slotsGroup.appendChild(nameText);
				} else if (isChampion) {
					var text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
					text.setAttribute('x', x + slotW / 2);
					text.setAttribute('y', y);
					text.setAttribute('class', 'bracket-slot-text champion-text');
					text.textContent = 'Champion';
					slotsGroup.appendChild(text);
				}
			}
		}

		renderHeaders(mode);
	}

	// Delegated hover handlers for desktop only (avoids memory churn & mobile touch lag)
	svgContainer.addEventListener('mouseover', function (e) {
		if (!canHover || isDragging || isTouchDragging) return;
		var target = e.target;
		if (target && target.classList && target.classList.contains('bracket-slot-rect')) {
			var col = parseInt(target.getAttribute('data-col'), 10);
			var idx = parseInt(target.getAttribute('data-idx'), 10);
			highlightPath(col, idx);
		}
	});

	svgContainer.addEventListener('mouseout', function (e) {
		if (!canHover) return;
		var target = e.target;
		if (target && target.classList && target.classList.contains('bracket-slot-rect')) {
			clearSlotHover();
		}
	});

	function updateStageTransform() {
		rafId = null;
		stageContainer.style.transform = 'translate3d(' + panX + 'px, ' + panY + 'px, 0) scale(' + scale + ')';
		if (zoomLabel) {
			var pct = Math.round(scale * 100);
			if (zoomLabel.dataset.pct !== String(pct)) {
				zoomLabel.dataset.pct = String(pct);
				zoomLabel.textContent = pct + '%';
			}
		}
	}

	function applyTransform(smooth) {
		if (smooth) {
			if (rafId) {
				cancelAnimationFrame(rafId);
				rafId = null;
			}
			stageContainer.style.transition = 'transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1)';
			stageContainer.style.transform = 'translate3d(' + panX + 'px, ' + panY + 'px, 0) scale(' + scale + ')';
			if (zoomLabel) {
				var pct = Math.round(scale * 100);
				zoomLabel.dataset.pct = String(pct);
				zoomLabel.textContent = pct + '%';
			}
			setTimeout(function () {
				stageContainer.style.transition = '';
			}, 260);
		} else {
			stageContainer.style.transition = '';
			if (!rafId) {
				rafId = requestAnimationFrame(updateStageTransform);
			}
		}
	}

	function fitToView() {
		var vW = viewportWrapper.clientWidth || 1200;
		var vH = viewportWrapper.clientHeight || 680;
		var scaleW = (vW - 48) / curTotalW;
		var scaleH = (vH - 48) / curTotalH;
		scale = Math.max(0.1, Math.min(1.0, Math.min(scaleW, scaleH)));
		panX = Math.max(16, (vW - curTotalW * scale) / 2);
		panY = Math.max(16, (vH - curTotalH * scale) / 2);
		applyTransform(true);
	}

	function switchMode(key) {
		if (!MODES[key]) return;
		currentModeKey = key;
		var mode = MODES[key];
		buildSvg(mode);
		fitToView();
	}

	viewportWrapper.addEventListener('mousedown', function (e) {
		if (e.button !== 0) return;
		isDragging = true;
		startX = e.clientX;
		startY = e.clientY;
		startPanX = panX;
		startPanY = panY;
		clearSlotHover();
	});

	window.addEventListener('mousemove', function (e) {
		if (!isDragging) return;
		var dx = e.clientX - startX;
		var dy = e.clientY - startY;
		panX = startPanX + dx;
		panY = startPanY + dy;
		applyTransform(false);
	});

	window.addEventListener('mouseup', function () {
		isDragging = false;
	});

	// Touch drag & pinch zoom
	viewportWrapper.addEventListener('touchstart', function (e) {
		clearSlotHover();
		if (e.touches.length === 1) {
			isTouchDragging = true;
			startX = e.touches[0].clientX;
			startY = e.touches[0].clientY;
			startPanX = panX;
			startPanY = panY;
		} else if (e.touches.length === 2) {
			isTouchDragging = false;
			var t0 = e.touches[0];
			var t1 = e.touches[1];
			var dx = t0.clientX - t1.clientX;
			var dy = t0.clientY - t1.clientY;
			lastPinchDist = Math.hypot(dx, dy);
		}
	}, { passive: false });

	viewportWrapper.addEventListener('touchmove', function (e) {
		if (e.cancelable) {
			e.preventDefault(); // Prevents native page scrolling conflicts on touch
		}
		if (isTouchDragging && e.touches.length === 1) {
			var dx = e.touches[0].clientX - startX;
			var dy = e.touches[0].clientY - startY;
			panX = startPanX + dx;
			panY = startPanY + dy;
			applyTransform(false);
		} else if (e.touches.length === 2) {
			var t0 = e.touches[0];
			var t1 = e.touches[1];
			var dx = t0.clientX - t1.clientX;
			var dy = t0.clientY - t1.clientY;
			var dist = Math.hypot(dx, dy);

			if (lastPinchDist > 0 && dist > 0) {
				var rect = viewportWrapper.getBoundingClientRect();
				var midX = (t0.clientX + t1.clientX) / 2 - rect.left;
				var midY = (t0.clientY + t1.clientY) / 2 - rect.top;

				var factor = dist / lastPinchDist;
				var prevScale = scale;
				var newScale = Math.min(2.5, Math.max(0.1, prevScale * factor));

				panX = midX - (midX - panX) * (newScale / prevScale);
				panY = midY - (midY - panY) * (newScale / prevScale);
				scale = newScale;

				applyTransform(false);
			}
			lastPinchDist = dist;
		}
	}, { passive: false });

	viewportWrapper.addEventListener('touchend', function (e) {
		if (e.touches.length === 0) {
			isTouchDragging = false;
			lastPinchDist = 0;
		} else if (e.touches.length === 1) {
			isTouchDragging = true;
			startX = e.touches[0].clientX;
			startY = e.touches[0].clientY;
			startPanX = panX;
			startPanY = panY;
			lastPinchDist = 0;
		}
	}, { passive: false });

	viewportWrapper.addEventListener('touchcancel', function () {
		isTouchDragging = false;
		lastPinchDist = 0;
	}, { passive: true });

	viewportWrapper.addEventListener('wheel', function (e) {
		e.preventDefault();
		var rect = viewportWrapper.getBoundingClientRect();
		var mouseX = e.clientX - rect.left;
		var mouseY = e.clientY - rect.top;

		var prevScale = scale;
		var zoomFactor = e.deltaY < 0 ? 1.15 : 0.87;
		var newScale = Math.min(2.0, Math.max(0.1, prevScale * zoomFactor));

		panX = mouseX - (mouseX - panX) * (newScale / prevScale);
		panY = mouseY - (mouseY - panY) * (newScale / prevScale);
		scale = newScale;

		applyTransform(false);
	}, { passive: false });

	var zoomInBtn = document.getElementById('btn-zoom-in');
	var zoomOutBtn = document.getElementById('btn-zoom-out');
	var zoomResetBtn = document.getElementById('btn-zoom-reset');
	var fullscreenBtn = document.getElementById('btn-fullscreen');

	if (zoomInBtn) {
		zoomInBtn.addEventListener('click', function () {
			var vW = viewportWrapper.clientWidth;
			var vH = viewportWrapper.clientHeight;
			var newScale = Math.min(2.0, scale * 1.25);
			panX = (vW / 2) - ((vW / 2) - panX) * (newScale / scale);
			panY = (vH / 2) - ((vH / 2) - panY) * (newScale / scale);
			scale = newScale;
			applyTransform(true);
		});
	}

	if (zoomOutBtn) {
		zoomOutBtn.addEventListener('click', function () {
			var vW = viewportWrapper.clientWidth;
			var vH = viewportWrapper.clientHeight;
			var newScale = Math.max(0.1, scale * 0.8);
			panX = (vW / 2) - ((vW / 2) - panX) * (newScale / scale);
			panY = (vH / 2) - ((vH / 2) - panY) * (newScale / scale);
			scale = newScale;
			applyTransform(true);
		});
	}

	if (zoomResetBtn) {
		zoomResetBtn.addEventListener('click', function () {
			fitToView();
		});
	}

	if (fullscreenBtn) {
		fullscreenBtn.addEventListener('click', function () {
			var isFull = viewportWrapper.classList.toggle('is-fullscreen');
			document.body.style.overflow = isFull ? 'hidden' : '';
			setTimeout(fitToView, 60);
		});
	}

	document.addEventListener('keydown', function (e) {
		if (e.key === 'Escape' && viewportWrapper.classList.contains('is-fullscreen')) {
			viewportWrapper.classList.remove('is-fullscreen');
			document.body.style.overflow = '';
			setTimeout(fitToView, 60);
		}
	});

	var poolTabs = document.querySelectorAll('.bracket-pool-tabs [data-pool]');
	poolTabs.forEach(function (tab) {
		tab.addEventListener('click', function () {
			poolTabs.forEach(function (t) { t.classList.remove('active'); });
			tab.classList.add('active');
			var modeKey = tab.getAttribute('data-pool');
			switchMode(modeKey);
		});
	});

	// Tournament Roster Management
	var currentRosterFilter = 'all';
	var currentRosterSearch = '';

	function renderParticipantsGrid(filterType, searchQuery) {
		var container = document.getElementById('participants-grid');
		if (!container || !window.TOURNAMENT_ROSTER) return;

		filterType = filterType || currentRosterFilter || 'all';
		currentRosterFilter = filterType;
		if (searchQuery !== undefined) currentRosterSearch = searchQuery;
		searchQuery = (currentRosterSearch || '').trim().toLowerCase();

		var roster = window.TOURNAMENT_ROSTER;
		var filtered = roster.filter(function (p) {
			if (filterType === 'chosen' && p.matchType !== 'Выбранная пара') return false;
			if (searchQuery) {
				var nickMatch = p.nick && p.nick.toLowerCase().indexOf(searchQuery) !== -1;
				var oppMatch = (p.matchType === 'Выбранная пара' && p.opponent) ? p.opponent.toLowerCase().indexOf(searchQuery) !== -1 : false;
				if (!nickMatch && !oppMatch) return false;
			}
			return true;
		});

		var countVal = document.getElementById('roster-count-val');
		if (countVal) {
			countVal.textContent = String(roster.length);
		}

		var allTab = document.querySelector('#roster-filter-tabs [data-filter="all"]');
		var chosenTab = document.querySelector('#roster-filter-tabs [data-filter="chosen"]');
		var chosenCount = roster.filter(function (p) { return p.matchType === 'Выбранная пара'; }).length;
		var isRu = document.documentElement.lang !== 'en';
		if (allTab) {
			allTab.setAttribute('data-ru', 'Все (' + roster.length + ')');
			allTab.setAttribute('data-en', 'All (' + roster.length + ')');
			allTab.textContent = (isRu ? 'Все (' : 'All (') + roster.length + ')';
		}
		if (chosenTab) {
			chosenTab.setAttribute('data-ru', 'Пары (' + chosenCount + ')');
			chosenTab.setAttribute('data-en', 'Pairs (' + chosenCount + ')');
			chosenTab.textContent = (isRu ? 'Пары (' : 'Pairs (') + chosenCount + ')';
		}

		container.innerHTML = '';

		if (filtered.length === 0) {
			var empty = document.createElement('div');
			empty.className = 'roster-empty-notice';
			empty.textContent = isRu ? 'Игрок не найден' : 'No players found';
			container.appendChild(empty);
			return;
		}

		var frag = document.createDocumentFragment();

		filtered.forEach(function (player) {
			var isChosen = (player.matchType === 'Выбранная пара');
			var card = document.createElement('div');
			card.className = 'participant-card' + (!player.registered ? ' open-slot' : '');
			card.setAttribute('data-nick', player.nick);
			card.setAttribute('data-seed', player.seed);

			var avatarWrap = document.createElement('div');
			avatarWrap.className = 'participant-avatar-wrap';

			var img = document.createElement('img');
			img.className = 'participant-avatar';
			img.src = window.getPlayerAvatarUrl ? window.getPlayerAvatarUrl(player.nick, 32) : 'assets/avatars/' + encodeURIComponent(player.nick) + '.png';
			img.alt = player.nick;
			img.loading = 'lazy';
			img.onerror = function () {
				var nick = encodeURIComponent(player.nick);
				if (this.src.indexOf('assets/avatars') !== -1) {
					this.src = 'https://crafthead.net/helm/' + nick + '/32';
				} else if (this.src.indexOf('crafthead.net') !== -1) {
					this.src = 'https://mineskin.eu/helm/' + nick + '/32';
				} else if (this.src.indexOf('mineskin.eu') !== -1) {
					this.src = 'https://mc-heads.net/avatar/' + nick + '/32';
				} else {
					this.onerror = null;
					this.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 8 8"><rect width="8" height="8" fill="%23b47a57"/><rect x="2" y="1" width="4" height="2" fill="%2326160d"/><rect x="1" y="2" width="6" height="1" fill="%2326160d"/><rect x="1" y="3" width="1" height="2" fill="%2326160d"/><rect x="6" y="3" width="1" height="2" fill="%2326160d"/><rect x="1" y="4" width="2" height="1" fill="%23fff"/><rect x="5" y="4" width="2" height="1" fill="%23fff"/><rect x="2" y="4" width="1" height="1" fill="%234b3e86"/><rect x="5" y="4" width="1" height="1" fill="%234b3e86"/><rect x="3" y="5" width="2" height="1" fill="%237e4e37"/><rect x="2" y="6" width="4" height="1" fill="%2367371c"/></svg>';
				}
			};
			avatarWrap.appendChild(img);

			var info = document.createElement('div');
			info.className = 'participant-info';

			var meta = document.createElement('div');
			meta.className = 'participant-meta-row';

			var seed = document.createElement('span');
			seed.className = 'participant-seed';
			seed.textContent = '#' + (player.seed < 10 ? '0' : '') + player.seed;
			meta.appendChild(seed);

			if (isChosen) {
				var tag = document.createElement('span');
				tag.className = 'participant-tag chosen';
				tag.textContent = isRu ? 'Пара' : 'Pair';
				meta.appendChild(tag);
			}

			var nick = document.createElement('span');
			nick.className = 'participant-nick';
			nick.textContent = player.nick;
			nick.title = player.nick;
			if (!player.registered) nick.style.color = '#736d7b';

			info.appendChild(meta);
			info.appendChild(nick);

			if (isChosen && player.opponent) {
				var vsRow = document.createElement('span');
				vsRow.className = 'participant-vs';
				vsRow.textContent = (isRu ? 'против ' : 'vs ') + player.opponent;
				info.appendChild(vsRow);
			}

			card.appendChild(avatarWrap);
			card.appendChild(info);

			card.addEventListener('click', function () {
				highlightPlayerInBracket(player.seed);
			});

			frag.appendChild(card);
		});

		container.appendChild(frag);
	}

	function highlightPlayerInBracket(seed) {
		var targetPool = 'pool1';
		var targetIdx = seed - 1;

		if (seed <= 64) {
			targetPool = 'pool1';
			targetIdx = seed - 1;
		} else {
			targetPool = 'pool2';
			targetIdx = seed - 65;
		}

		if (currentModeKey !== targetPool && currentModeKey !== 'all') {
			switchMode(targetPool);
			var tabBtn = document.querySelector('.bracket-pool-tabs [data-pool="' + targetPool + '"]');
			if (tabBtn) {
				document.querySelectorAll('.bracket-pool-tabs [data-pool]').forEach(function (b) { b.classList.remove('active'); });
				tabBtn.classList.add('active');
			}
		}

		var rowIdx = (currentModeKey === 'all') ? (seed - 1) : targetIdx;
		highlightPath(0, rowIdx);

		// Center the highlighted slot in viewport
		var targetSlot = slotLookup['0_' + rowIdx];
		if (targetSlot) {
			var slotY = parseFloat(targetSlot.getAttribute('y')) || 0;
			var slotH = parseFloat(targetSlot.getAttribute('height')) || 28;
			var vH = viewportWrapper.clientHeight || 680;
			panY = Math.round(vH / 2 - (slotY + slotH / 2) * scale);
			panX = Math.max(16, panX);
			applyTransform(true);
		}

		var vp = document.getElementById('bracket-viewport');
		if (vp) {
			vp.scrollIntoView({ behavior: 'smooth', block: 'center' });
		}
	}

	// Bracket search bar implementation
	var bracketSearchInput = document.getElementById('bracket-search-input');
	var bracketSearchClear = document.getElementById('bracket-search-clear');
	var bracketSearchDropdown = document.getElementById('bracket-search-dropdown');

	if (bracketSearchInput && bracketSearchDropdown) {
		function getAvatarSrc(nick) {
			return window.getPlayerAvatarUrl ? window.getPlayerAvatarUrl(nick, 32) : 'assets/avatars/' + encodeURIComponent(nick) + '.png';
		}

		function renderBracketSearchResults(query) {
			var q = (query || '').trim().toLowerCase();
			if (!q) {
				bracketSearchDropdown.style.display = 'none';
				bracketSearchDropdown.innerHTML = '';
				if (bracketSearchClear) bracketSearchClear.style.display = 'none';
				return;
			}

			if (bracketSearchClear) bracketSearchClear.style.display = 'block';

			function getCurrentMatchInfo(player) {
				var col = 0;
				var gIdx = player.seed - 1;
				var results = window.TOURNAMENT_RESULTS || {};
				while (col < 6) {
					var nextIdx = Math.floor(gIdx / 2);
					if (results[(col + 1) + '_' + nextIdx] === player.nick) {
						col++;
						gIdx = nextIdx;
					} else {
						break;
					}
				}
				if (col === 0) {
					return { col: 0, opponent: player.opponent || null };
				}
				var partnerIdx = (gIdx % 2 === 0) ? (gIdx + 1) : (gIdx - 1);
				return { col: col, opponent: results[col + '_' + partnerIdx] || null };
			}

			var roster = window.TOURNAMENT_ROSTER || [];
			var matches = roster.filter(function (p) {
				if (!p.registered) return false;
				var info = getCurrentMatchInfo(p);
				var nickMatch = p.nick && p.nick.toLowerCase().indexOf(q) !== -1;
				var oppMatch = info.opponent && info.opponent.toLowerCase().indexOf(q) !== -1;
				return nickMatch || oppMatch;
			});

			bracketSearchDropdown.innerHTML = '';

			var isRu = document.documentElement.lang !== 'en';
			if (matches.length === 0) {
				var empty = document.createElement('div');
				empty.className = 'bracket-search-empty';
				empty.textContent = isRu ? 'Игрок не найден в сетке' : 'No player found in bracket';
				bracketSearchDropdown.appendChild(empty);
				bracketSearchDropdown.style.display = 'block';
				return;
			}

			var frag = document.createDocumentFragment();
			matches.slice(0, 10).forEach(function (player) {
				var item = document.createElement('div');
				item.className = 'bracket-search-item';

				var img = document.createElement('img');
				img.className = 'bracket-search-avatar';
				img.src = getAvatarSrc(player.nick);
				img.alt = player.nick;
				img.loading = 'lazy';
				img.onerror = function () {
					var nick = encodeURIComponent(player.nick);
					if (this.src.indexOf('assets/avatars') !== -1) {
						this.src = 'https://crafthead.net/helm/' + nick + '/32';
					} else {
						this.onerror = null;
						this.src = 'https://mineskin.eu/helm/' + nick + '/32';
					}
				};

				var info = document.createElement('div');
				info.className = 'bracket-search-info';

				var nickRow = document.createElement('div');
				nickRow.className = 'bracket-search-nick-row';

				var nick = document.createElement('span');
				nick.className = 'bracket-search-nick';
				nick.textContent = player.nick;

				var seed = document.createElement('span');
				seed.className = 'bracket-search-seed';
				seed.textContent = '#' + (player.seed < 10 ? '0' : '') + player.seed;

				nickRow.appendChild(nick);
				nickRow.appendChild(seed);

				var matchInfo = getCurrentMatchInfo(player);
				var roundNamesRu = ['1/32', '1/16', '1/8', '1/4', '1/2', 'Финал'];
				var roundNamesEn = ['R64', 'R32', 'R16', 'QF', 'SF', 'Final'];
				var roundLabel = isRu ? (roundNamesRu[matchInfo.col] || '') : (roundNamesEn[matchInfo.col] || '');
				var meta = document.createElement('span');
				meta.className = 'bracket-search-meta';
				var bracketLabel = player.seed <= 64 ? (isRu ? 'Сетка 1' : 'Bracket 1') : (isRu ? 'Сетка 2' : 'Bracket 2');
				var vsLabel = '';
				if (matchInfo.opponent) {
					vsLabel = roundLabel + ': ' + (isRu ? 'против ' : 'vs ') + matchInfo.opponent;
				} else if (matchInfo.col > 0) {
					vsLabel = roundLabel + ': ' + (isRu ? 'ждёт соперника' : 'awaiting opponent');
				}
				meta.textContent = bracketLabel + (vsLabel ? ' • ' + vsLabel : '');

				info.appendChild(nickRow);
				info.appendChild(meta);

				item.appendChild(img);
				item.appendChild(info);

				item.addEventListener('click', function () {
					highlightPlayerInBracket(player.seed);
					bracketSearchDropdown.style.display = 'none';
					bracketSearchInput.value = player.nick;
				});

				frag.appendChild(item);
			});

			bracketSearchDropdown.appendChild(frag);
			bracketSearchDropdown.style.display = 'block';
		}

		bracketSearchInput.addEventListener('input', function (e) {
			renderBracketSearchResults(e.target.value);
		});

		bracketSearchInput.addEventListener('keydown', function (e) {
			if (e.key === 'Escape') {
				bracketSearchDropdown.style.display = 'none';
			} else if (e.key === 'Enter') {
				var firstItem = bracketSearchDropdown.querySelector('.bracket-search-item');
				if (firstItem) firstItem.click();
			}
		});

		if (bracketSearchClear) {
			bracketSearchClear.addEventListener('click', function () {
				bracketSearchInput.value = '';
				bracketSearchDropdown.style.display = 'none';
				bracketSearchClear.style.display = 'none';
				clearSlotHover();
			});
		}

		document.addEventListener('click', function (e) {
			if (!bracketSearchInput.contains(e.target) && !bracketSearchDropdown.contains(e.target)) {
				bracketSearchDropdown.style.display = 'none';
			}
		});
	}

	var rosterTabs = document.querySelectorAll('#roster-filter-tabs [data-filter]');
	rosterTabs.forEach(function (tab) {
		tab.addEventListener('click', function () {
			rosterTabs.forEach(function (t) { t.classList.remove('active'); });
			tab.classList.add('active');
			currentRosterFilter = tab.getAttribute('data-filter');
			renderParticipantsGrid(currentRosterFilter, currentRosterSearch);
		});
	});

	var searchInput = document.getElementById('roster-search-input');
	if (searchInput) {
		searchInput.addEventListener('input', function (e) {
			currentRosterSearch = e.target.value;
			renderParticipantsGrid(currentRosterFilter, currentRosterSearch);
		});
	}

	switchMode('pool1');
	renderParticipantsGrid('all', '');
	applyLang(storedLang());

	window.addEventListener('resize', function () {
		fitToView();
	});
})();
