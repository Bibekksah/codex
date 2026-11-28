(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/AsciiPortrait.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AsciiPortrait",
    ()=>AsciiPortrait
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const ramp = "  .,:;-=+*#%@01";
function drawCover(context, image, width, height) {
    const sourceWidth = image.naturalWidth;
    const sourceHeight = image.naturalHeight;
    const sourceRatio = sourceWidth / sourceHeight;
    const targetRatio = width / height;
    let sx = 0;
    let sy = 0;
    let sw = sourceWidth;
    let sh = sourceHeight;
    if (sourceRatio > targetRatio) {
        sw = sourceHeight * targetRatio;
        sx = (sourceWidth - sw) / 2;
    } else {
        sh = sourceWidth / targetRatio;
        sy = (sourceHeight - sh) * 0.38;
    }
    context.drawImage(image, sx, sy, sw, sh, 0, 0, width, height);
}
function AsciiPortrait({ alt, sizes, priority = false }) {
    _s();
    const wrapperRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const imageRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [ready, setReady] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AsciiPortrait.useEffect": ()=>{
            const wrapper = wrapperRef.current;
            const image = imageRef.current;
            const canvas = canvasRef.current;
            const context = canvas?.getContext("2d");
            if (!wrapper || !image || !canvas || !context) return;
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"]);
            const sourceCanvas = document.createElement("canvas");
            const sourceContext = sourceCanvas.getContext("2d", {
                willReadFrequently: true
            });
            const asciiCanvas = document.createElement("canvas");
            const asciiContext = asciiCanvas.getContext("2d");
            const pointerCanvas = document.createElement("canvas");
            const pointerContext = pointerCanvas.getContext("2d");
            if (!sourceContext || !asciiContext || !pointerContext) return;
            let width = 0;
            let height = 0;
            let pixelRatio = 1;
            let progress = 0;
            let pointerTargetX = -1000;
            let pointerTargetY = -1000;
            let pointerX = -1000;
            let pointerY = -1000;
            let pointerTargetAlpha = 0;
            let pointerAlpha = 0;
            let frameId = 0;
            let initialized = false;
            const schedule = {
                "AsciiPortrait.useEffect.schedule": ()=>{
                    if (!frameId) frameId = window.requestAnimationFrame(render);
                }
            }["AsciiPortrait.useEffect.schedule"];
            const render = {
                "AsciiPortrait.useEffect.render": ()=>{
                    frameId = 0;
                    if (!initialized) return;
                    pointerX += (pointerTargetX - pointerX) * 0.19;
                    pointerY += (pointerTargetY - pointerY) * 0.19;
                    pointerAlpha += (pointerTargetAlpha - pointerAlpha) * 0.16;
                    const pointerMoving = Math.abs(pointerTargetX - pointerX) > 0.6 || Math.abs(pointerTargetY - pointerY) > 0.6 || Math.abs(pointerTargetAlpha - pointerAlpha) > 0.01;
                    context.setTransform(1, 0, 0, 1, 0, 0);
                    context.clearRect(0, 0, canvas.width, canvas.height);
                    context.fillStyle = "#080808";
                    context.fillRect(0, 0, canvas.width, canvas.height);
                    context.globalAlpha = 1 - progress * 0.96;
                    context.drawImage(sourceCanvas, 0, 0);
                    context.globalAlpha = 1;
                    if (pointerAlpha > 0.01 && pointerX > -900) {
                        const x = pointerX * pixelRatio;
                        const y = pointerY * pixelRatio;
                        const radius = Math.min(width, height) * 0.32 * pixelRatio;
                        const shade = context.createRadialGradient(x, y, radius * 0.1, x, y, radius);
                        shade.addColorStop(0, `rgba(8, 8, 8, ${0.34 * pointerAlpha})`);
                        shade.addColorStop(0.72, `rgba(8, 8, 8, ${0.16 * pointerAlpha})`);
                        shade.addColorStop(1, "rgba(8, 8, 8, 0)");
                        context.fillStyle = shade;
                        context.fillRect(0, 0, canvas.width, canvas.height);
                    }
                    if (progress > 0.001) {
                        context.globalAlpha = Math.min(0.96, progress * 0.96);
                        context.drawImage(asciiCanvas, 0, 0);
                        context.globalAlpha = 1;
                    }
                    if (pointerAlpha > 0.01 && pointerX > -900) {
                        pointerContext.clearRect(0, 0, pointerCanvas.width, pointerCanvas.height);
                        pointerContext.globalCompositeOperation = "source-over";
                        pointerContext.drawImage(asciiCanvas, 0, 0);
                        pointerContext.globalCompositeOperation = "destination-in";
                        const x = pointerX * pixelRatio;
                        const y = pointerY * pixelRatio;
                        const radius = Math.min(width, height) * 0.32 * pixelRatio;
                        const mask = pointerContext.createRadialGradient(x, y, radius * 0.08, x, y, radius);
                        mask.addColorStop(0, "rgba(255, 255, 255, 0.98)");
                        mask.addColorStop(0.7, "rgba(255, 255, 255, 0.62)");
                        mask.addColorStop(1, "rgba(255, 255, 255, 0)");
                        pointerContext.fillStyle = mask;
                        pointerContext.fillRect(0, 0, pointerCanvas.width, pointerCanvas.height);
                        pointerContext.globalCompositeOperation = "source-over";
                        context.globalAlpha = pointerAlpha * (1 - progress * 0.42);
                        context.drawImage(pointerCanvas, 0, 0);
                        context.globalAlpha = 1;
                    }
                    if (pointerMoving) schedule();
                }
            }["AsciiPortrait.useEffect.render"];
            const prepare = {
                "AsciiPortrait.useEffect.prepare": ()=>{
                    const bounds = wrapper.getBoundingClientRect();
                    if (!bounds.width || !bounds.height || !image.naturalWidth) return;
                    width = bounds.width;
                    height = bounds.height;
                    pixelRatio = Math.min(window.devicePixelRatio || 1, width < 480 ? 1.2 : 1.5);
                    const pixelWidth = Math.max(1, Math.round(width * pixelRatio));
                    const pixelHeight = Math.max(1, Math.round(height * pixelRatio));
                    canvas.width = pixelWidth;
                    canvas.height = pixelHeight;
                    canvas.style.width = `${width}px`;
                    canvas.style.height = `${height}px`;
                    sourceCanvas.width = pixelWidth;
                    sourceCanvas.height = pixelHeight;
                    asciiCanvas.width = pixelWidth;
                    asciiCanvas.height = pixelHeight;
                    pointerCanvas.width = pixelWidth;
                    pointerCanvas.height = pixelHeight;
                    sourceContext.clearRect(0, 0, pixelWidth, pixelHeight);
                    drawCover(sourceContext, image, pixelWidth, pixelHeight);
                    const pixels = sourceContext.getImageData(0, 0, pixelWidth, pixelHeight);
                    for(let index = 0; index < pixels.data.length; index += 4){
                        const rawLuminance = pixels.data[index] * 0.2126 + pixels.data[index + 1] * 0.7152 + pixels.data[index + 2] * 0.0722;
                        const pixelIndex = index / 4;
                        const grain = (pixelIndex * 16807 % 2147483647 / 2147483647 - 0.5) * 6;
                        const luminance = Math.round(clamp((rawLuminance - 128) * 1.07 + 128 + grain, 0, 255) * 0.94);
                        pixels.data[index] = luminance;
                        pixels.data[index + 1] = luminance;
                        pixels.data[index + 2] = luminance;
                    }
                    sourceContext.putImageData(pixels, 0, 0);
                    const cellWidth = (width < 480 ? 7.8 : 9.8) * pixelRatio;
                    const cellHeight = (width < 480 ? 10.6 : 13.2) * pixelRatio;
                    const monoFont = getComputedStyle(wrapper).getPropertyValue("--font-mono").trim() || "monospace";
                    asciiContext.clearRect(0, 0, pixelWidth, pixelHeight);
                    asciiContext.font = `${cellHeight * 0.94}px ${monoFont}, monospace`;
                    asciiContext.textBaseline = "top";
                    for(let y = 0; y < pixelHeight; y += cellHeight){
                        for(let x = 0; x < pixelWidth; x += cellWidth){
                            const sampleX = Math.min(pixelWidth - 1, Math.round(x + cellWidth * 0.5));
                            const sampleY = Math.min(pixelHeight - 1, Math.round(y + cellHeight * 0.5));
                            const brightness = pixels.data[(sampleY * pixelWidth + sampleX) * 4];
                            const character = ramp[Math.round(brightness / 255 * (ramp.length - 1))];
                            if (character === " ") continue;
                            asciiContext.fillStyle = brightness > 190 ? "rgba(245, 245, 245, 0.88)" : "rgba(197, 194, 187, 0.78)";
                            asciiContext.fillText(character, x, y);
                        }
                    }
                    initialized = true;
                    setReady(true);
                    schedule();
                }
            }["AsciiPortrait.useEffect.prepare"];
            const onPointerMove = {
                "AsciiPortrait.useEffect.onPointerMove": (event)=>{
                    if (event.pointerType === "touch") return;
                    const bounds = wrapper.getBoundingClientRect();
                    pointerTargetX = clamp(event.clientX - bounds.left, 0, bounds.width);
                    pointerTargetY = clamp(event.clientY - bounds.top, 0, bounds.height);
                    pointerTargetAlpha = 1;
                    schedule();
                }
            }["AsciiPortrait.useEffect.onPointerMove"];
            const onPointerLeave = {
                "AsciiPortrait.useEffect.onPointerLeave": ()=>{
                    pointerTargetAlpha = 0;
                    schedule();
                }
            }["AsciiPortrait.useEffect.onPointerLeave"];
            const onFocus = {
                "AsciiPortrait.useEffect.onFocus": ()=>{
                    pointerTargetX = width / 2;
                    pointerTargetY = height / 2;
                    pointerTargetAlpha = 1;
                    schedule();
                }
            }["AsciiPortrait.useEffect.onFocus"];
            const onBlur = {
                "AsciiPortrait.useEffect.onBlur": (event)=>{
                    if (event.relatedTarget && wrapper.contains(event.relatedTarget)) return;
                    pointerTargetAlpha = 0;
                    schedule();
                }
            }["AsciiPortrait.useEffect.onBlur"];
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"]);
            const trigger = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].create({
                trigger: wrapper.closest(".hero") ?? wrapper,
                start: "top top",
                end: "bottom top",
                onUpdate: {
                    "AsciiPortrait.useEffect.trigger": (self)=>{
                        progress = self.progress;
                        schedule();
                    }
                }["AsciiPortrait.useEffect.trigger"],
                onRefresh: {
                    "AsciiPortrait.useEffect.trigger": (self)=>{
                        progress = self.progress;
                        schedule();
                    }
                }["AsciiPortrait.useEffect.trigger"]
            });
            const resizeObserver = new ResizeObserver(prepare);
            resizeObserver.observe(wrapper);
            image.addEventListener("load", prepare);
            wrapper.addEventListener("pointermove", onPointerMove, {
                passive: true
            });
            wrapper.addEventListener("pointerleave", onPointerLeave);
            wrapper.addEventListener("focus", onFocus);
            wrapper.addEventListener("blur", onBlur, true);
            if (image.complete) prepare();
            void document.fonts?.ready.then(prepare);
            return ({
                "AsciiPortrait.useEffect": ()=>{
                    if (frameId) window.cancelAnimationFrame(frameId);
                    trigger.kill();
                    resizeObserver.disconnect();
                    image.removeEventListener("load", prepare);
                    wrapper.removeEventListener("pointermove", onPointerMove);
                    wrapper.removeEventListener("pointerleave", onPointerLeave);
                    wrapper.removeEventListener("focus", onFocus);
                    wrapper.removeEventListener("blur", onBlur, true);
                    sourceCanvas.width = 0;
                    sourceCanvas.height = 0;
                    asciiCanvas.width = 0;
                    asciiCanvas.height = 0;
                    pointerCanvas.width = 0;
                    pointerCanvas.height = 0;
                }
            })["AsciiPortrait.useEffect"];
        }
    }["AsciiPortrait.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: wrapperRef,
        className: `ascii-portrait${ready ? " is-ready" : ""}`,
        role: "group",
        tabIndex: 0,
        "aria-label": "Interactive portrait. Focus or point to reveal the ASCII treatment; scroll through the hero to transform the image.",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                ref: imageRef,
                className: "hero-portrait",
                src: "/images/bibek-kumar-sah.webp",
                alt: alt,
                fill: true,
                priority: priority,
                sizes: sizes
            }, void 0, false, {
                fileName: "[project]/src/components/AsciiPortrait.tsx",
                lineNumber: 271,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                ref: canvasRef,
                className: "ascii-portrait-canvas",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/components/AsciiPortrait.tsx",
                lineNumber: 280,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/AsciiPortrait.tsx",
        lineNumber: 264,
        columnNumber: 5
    }, this);
}
_s(AsciiPortrait, "zJgOBUUCuo25huASUB6TtnN5pqM=");
_c = AsciiPortrait;
function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
}
var _c;
__turbopack_context__.k.register(_c, "AsciiPortrait");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ContactComposer.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ContactComposer",
    ()=>ContactComposer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.js [app-client] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/profile.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function ContactComposer() {
    _s();
    const [opened, setOpened] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    function submitMessage(event) {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const name = String(form.get("name") ?? "").trim();
        const email = String(form.get("email") ?? "").trim();
        const message = String(form.get("message") ?? "").trim();
        const subject = `Portfolio message from ${name}`;
        const body = `${message}\n\n— ${name}\n${email}`;
        window.location.href = `mailto:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].links.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setOpened(true);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "contact-form-wrap",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
            className: "contact-form",
            onSubmit: submitMessage,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "contact-form-heading",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: "OR SEND A NOTE"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ContactComposer.tsx",
                            lineNumber: 25,
                            columnNumber: 47
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: "The message opens in your email app so you can review it before sending."
                        }, void 0, false, {
                            fileName: "[project]/src/components/ContactComposer.tsx",
                            lineNumber: 25,
                            columnNumber: 74
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ContactComposer.tsx",
                    lineNumber: 25,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: "Your name"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ContactComposer.tsx",
                            lineNumber: 27,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                            name: "name",
                            autoComplete: "name",
                            required: true,
                            maxLength: 80
                        }, void 0, false, {
                            fileName: "[project]/src/components/ContactComposer.tsx",
                            lineNumber: 28,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ContactComposer.tsx",
                    lineNumber: 26,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: "Your email"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ContactComposer.tsx",
                            lineNumber: 31,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                            name: "email",
                            type: "email",
                            autoComplete: "email",
                            required: true,
                            maxLength: 160
                        }, void 0, false, {
                            fileName: "[project]/src/components/ContactComposer.tsx",
                            lineNumber: 32,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ContactComposer.tsx",
                    lineNumber: 30,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                    className: "message-field",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: "Message"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ContactComposer.tsx",
                            lineNumber: 35,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                            name: "message",
                            rows: 4,
                            required: true,
                            maxLength: 2000
                        }, void 0, false, {
                            fileName: "[project]/src/components/ContactComposer.tsx",
                            lineNumber: 36,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ContactComposer.tsx",
                    lineNumber: 34,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "contact-form-actions",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "button button-primary",
                            type: "submit",
                            children: [
                                "Prepare email ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                    size: 15,
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ContactComposer.tsx",
                                    lineNumber: 39,
                                    columnNumber: 81
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ContactComposer.tsx",
                            lineNumber: 39,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: `mailto:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].links.email}`,
                            children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].links.email
                        }, void 0, false, {
                            fileName: "[project]/src/components/ContactComposer.tsx",
                            lineNumber: 40,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ContactComposer.tsx",
                    lineNumber: 38,
                    columnNumber: 9
                }, this),
                opened ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "form-status",
                    role: "status",
                    children: "Your email app should open with the message ready to send. If it didn’t, email me directly or connect on LinkedIn."
                }, void 0, false, {
                    fileName: "[project]/src/components/ContactComposer.tsx",
                    lineNumber: 42,
                    columnNumber: 19
                }, this) : null
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ContactComposer.tsx",
            lineNumber: 24,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ContactComposer.tsx",
        lineNumber: 23,
        columnNumber: 5
    }, this);
}
_s(ContactComposer, "NlcTG427FyldxNoySYHnS+sD/6I=");
_c = ContactComposer;
var _c;
__turbopack_context__.k.register(_c, "ContactComposer");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/profile.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "profile",
    ()=>profile
]);
const profile = {
    name: "Bibek Kumar Sah",
    title: "AI/ML Engineer · Computer Science & Engineering student",
    education: "B.Tech in Computer Science and Engineering, specializing in Artificial Intelligence and Machine Learning",
    expectedGraduation: "2027",
    positioning: "Building intelligent systems. Learning through experimentation. Connecting through technology.",
    introduction: "I’m a computer science student focused on AI and machine learning. I learn by turning ideas into working software, then testing and improving what I build.",
    about: "I’m studying Computer Science and Engineering with a focus on Artificial Intelligence and Machine Learning. I’m drawn to the point where software and intelligent systems meet: taking an idea, making it run, and learning from what happens. My current academic work explores how OCR and machine learning can help interpret handwritten medicine names. It has made the hard parts of applied AI tangible: messy inputs, limited data, uncertain predictions, and the need to validate every step.",
    philosophy: "I don’t expect to know everything. I stay curious, experiment, and improve through practical implementation. I care about the engineering around a model as much as the model itself: how data moves, where errors appear, and what a system still needs before it can be trusted.",
    links: {
        email: "bibek98sah@gmail.com",
        github: "https://github.com/Bibekksah",
        linkedin: "https://www.linkedin.com/in/bibekkumarsah/",
        x: "https://x.com/Bibek_Kumar_Sah"
    },
    project: {
        slug: "prescription-ai",
        title: "Handwritten Prescription Recognition",
        eyebrow: "Ongoing academic project",
        repository: "https://github.com/Bibekksah/Doctor-s_Handwritten_Prescription",
        experimentLog: "https://github.com/Bibekksah/Doctor-s_Handwritten_Prescription/blob/main/docs/EXPERIMENT_LOG.md",
        summary: "An experimental system exploring how image processing, OCR, and machine learning could identify medicine names in handwritten prescriptions and surface candidate matches for verification.",
        objective: "Explore a workflow that turns a handwritten prescription image into readable text candidates and supporting medicine information, while making uncertainty and validation needs visible.",
        contribution: "My work has covered dataset preparation and analysis, image preprocessing, data loading, model training and evaluation, OCR integration, medicine-name prediction, and backend API development.",
        stack: [
            "Python",
            "PyTorch",
            "PaddleOCR",
            "ONNX Runtime",
            "FastAPI",
            "SQLAlchemy"
        ],
        evaluation: {
            model: "ML-003 · ResNet-18 transfer learning",
            accuracy: "89.10%",
            weightedF1: "88.65%",
            samples: "780 held-out images",
            classes: "78 medicine classes",
            caveat: "Dataset-specific word-image classification. This is not a measure of real-world or clinical reliability.",
            previousBaselines: "22.69% test accuracy for the baseline CNN and 19.23% for the improved CNN."
        },
        integration: {
            regions: 36,
            medicine: 0,
            review: 27,
            nonMedicine: 9,
            note: "A logged integration run processed one full prescription image. The repository explicitly says this is not a whole-prescription accuracy benchmark."
        },
        datasetSources: [
            "Doctor’s Handwritten Prescription BD",
            "Mendeley prescription dataset"
        ],
        dataset: {
            images: "4,680 handwritten word images",
            training: "3,120",
            validation: "780",
            testing: "780",
            classes: "78 medicine names"
        },
        workflow: [
            {
                number: "01",
                label: "Prepare",
                detail: "Inspect prescription images and prepare inputs for analysis."
            },
            {
                number: "02",
                label: "Recognize",
                detail: "Explore preprocessing and OCR for difficult handwriting."
            },
            {
                number: "03",
                label: "Predict",
                detail: "Generate medicine-name candidates with ML components."
            },
            {
                number: "04",
                label: "Verify",
                detail: "Connect candidate names to medicine information for review."
            }
        ],
        challenges: [
            "Handwriting varies from person to person.",
            "OCR errors can change a medicine name.",
            "Available training data is limited.",
            "Similar names make candidate matching difficult."
        ]
    },
    experiments: [
        {
            title: "Spam Email Classifier",
            type: "NLP · Learning project",
            description: "A text-classification experiment using tokenization, stop-word removal, stemming, and TF-IDF, with comparisons across four scikit-learn classifiers and a command-line prediction flow.",
            stack: [
                "Python",
                "scikit-learn",
                "NLTK",
                "TF-IDF"
            ],
            url: "https://github.com/Bibekksah/Spam_email_find"
        },
        {
            title: "House Price Regression",
            type: "Machine learning · Learning project",
            description: "A linear-regression exercise using generated house-price data, preprocessing and feature scaling, train/test evaluation, and visualization of predictions and errors.",
            stack: [
                "Python",
                "scikit-learn",
                "Pandas",
                "Matplotlib"
            ],
            url: "https://github.com/Bibekksah/Liner_Regression_model"
        }
    ],
    skills: [
        {
            title: "Used in project work",
            note: "Tools and components explored in my prescription-recognition project.",
            items: [
                "Python",
                "PyTorch",
                "PaddleOCR",
                "ONNX",
                "FastAPI",
                "Image preprocessing"
            ]
        },
        {
            title: "Areas I’m exploring",
            note: "Topics that shape my learning and the work I want to build next.",
            items: [
                "Machine learning",
                "Deep learning",
                "Computer vision",
                "OCR",
                "NLP",
                "Generative AI",
                "LLM applications",
                "Backend development"
            ]
        },
        {
            title: "Programming practice",
            note: "Languages referenced in my coursework and public code.",
            items: [
                "Python",
                "C",
                "C++"
            ]
        }
    ],
    focus: [
        "Strengthen my foundations in machine learning and deep learning.",
        "Explore computer vision, OCR, and evaluation on real-world inputs.",
        "Learn how to build reliable AI applications and backend services.",
        "Work toward useful LLM applications and open-source contributions."
    ]
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_0ttvaxrn_r9rw._.js.map