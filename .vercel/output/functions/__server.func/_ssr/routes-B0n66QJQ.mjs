import { r as __toESM } from "../_runtime.mjs";
import { a as TSS_SERVER_FUNCTION, l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { a as filterHeritage, c as openingTimings, n as CATEGORIES, o as heritageItems, s as images, t as AskSvaraRequestSchema } from "./chat-types-f3C4LUZt.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { t as getServerFnById } from "../__23tanstack-start-server-fn-resolver-BlS10ZNX.mjs";
import { _ as ArrowUpRight, a as MessageCircle, c as Landmark, d as Clock, f as ChevronRight, g as ArrowUp, h as BookOpen, i as RotateCcw, l as KeyRound, m as Building2, n as Trees, o as Menu, p as ChevronLeft, r as Send, s as MapPin, t as X, u as ExternalLink, v as ArrowDown } from "../_libs/lucide-react.mjs";
import { a as DialogOverlay$1, i as DialogDescription$1, l as Slot, n as DialogClose, o as DialogPortal$1, r as DialogContent$1, s as DialogTitle$1, t as Dialog$1 } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { n as gsapWithCSS, t as ScrollTrigger } from "../_libs/gsap.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-B0n66QJQ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			gold: "heritage-button heritage-button-gold",
			gate: "heritage-button heritage-button-gate",
			filter: "heritage-button heritage-button-filter",
			cultural: "heritage-button heritage-button-cultural",
			default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
			destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
			outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
			secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
			ghost: "hover:bg-accent hover:text-accent-foreground",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			default: "h-9 px-4 py-2",
			sm: "h-8 rounded-md px-3 text-xs",
			lg: "h-10 rounded-md px-8",
			icon: "h-9 w-9"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	});
});
Button.displayName = "Button";
function Floral({ x, y, scale = 1 }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
		transform: `translate(${x} ${y}) scale(${scale})`,
		className: "gate-ornament",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M0 30C-3 12-27 7-19-6C-10-18-1-5 0 5C1-5 10-18 19-6C27 7 3 12 0 30ZM0 5V-27M0-14C-23-19-21-34-11-31C-4-29 0-20 0-14ZM0-14C23-19 21-34 11-31C4-29 0-20 0-14ZM-2 22C-29 13-40 27-30 32C-20 39-9 23-2 22ZM2 22C29 13 40 27 30 32C20 39 9 23 2 22Z" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cy: "-34",
			r: "3"
		})]
	});
}
function GateArtwork() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		className: "gate-artwork",
		viewBox: "0 0 1000 500",
		preserveAspectRatio: "xMidYMid meet",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
					id: "gateStone",
					x1: "0",
					y1: "0",
					x2: "1",
					y2: "1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "0",
							stopColor: "var(--gate-stone-highlight)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: ".45",
							stopColor: "var(--gate-stone)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "1",
							stopColor: "var(--background)"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
					id: "gateDoor",
					x1: "0",
					x2: "1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", { stopColor: "var(--maroon)" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: ".5",
							stopColor: "var(--gate-door)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "1",
							stopColor: "var(--maroon)"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
					id: "gateGold",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", { stopColor: "var(--gold-muted)" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: ".5",
							stopColor: "var(--primary)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "1",
							stopColor: "var(--gold-muted)"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("radialGradient", {
					id: "seamAura",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							stopColor: "var(--ivory)",
							stopOpacity: ".8"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: ".25",
							stopColor: "var(--primary)",
							stopOpacity: ".25"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "1",
							stopColor: "var(--primary)",
							stopOpacity: "0"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("filter", {
					id: "seamGlow",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("feGaussianBlur", { stdDeviation: "4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pattern", {
					id: "doorPattern",
					width: "16",
					height: "16",
					patternUnits: "userSpaceOnUse",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M8 0Q16 8 8 16Q0 8 8 0Z",
						fill: "none",
						stroke: "var(--primary)",
						strokeWidth: ".45",
						opacity: ".38"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("pattern", {
					id: "batikPattern",
					width: "80",
					height: "80",
					patternUnits: "userSpaceOnUse",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M40 0Q80 40 40 80Q0 40 40 0ZM0 40Q40 0 80 40Q40 80 0 40Z",
						fill: "none",
						stroke: "var(--primary)",
						strokeWidth: ".6"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "40",
						cy: "40",
						r: "5",
						fill: "none",
						stroke: "var(--primary)"
					})]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "60",
				y: "70",
				width: "880",
				height: "380",
				fill: "url(#batikPattern)",
				opacity: ".09"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
				className: "gate-rays",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M500 20L148 435M500 55L215 435M500 20L852 435M500 55L785 435M500 20V440" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M426 71L228 370M574 71L772 370" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
				fill: "url(#gateStone)",
				stroke: "url(#gateGold)",
				strokeWidth: "1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M180 402H820V471H180Z" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M160 470H840V490H160Z" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M172 450H828V470H172Z" }),
					[false, true].map((right) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
						transform: right ? "translate(1000 0) scale(-1 1)" : void 0,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M179 362H336V446H179Z" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M174 357H342V369H174Z" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M188 376H315V432H188Z" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M211 388H290L299 398V415L290 424H211L202 415V398Z" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M160 351H189V450H160Z" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M150 338H199V351H150Z" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M145 327H204V338H145Z" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M154 319H195V327H154Z" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M160 309H189V319H160Z" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M164 300H185V309H164Z" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M169 290H180V300H169Z" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M174 279L180 290H168Z" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M275 435V341H306V291H333V245H355V204H375V163H391V123H408V86H425V49L437 28V435Z" }),
							[
								0,
								1,
								2,
								3,
								4,
								5,
								6
							].map((i) => {
								const x = 268 + i * 23;
								const y = 342 - i * 41;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: `M${x} ${y}h${164 - i * 23}v12H${x}Z` }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: `M${x + 4} ${y - 4}c-14-8-12-23-4-24c9-1 11 11 9 15c7-6 13-3 13 3v10` }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
										d: `M${x + 7} ${y + 15}h${150 - i * 23}`,
										strokeOpacity: ".45"
									})
								] }, i);
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M302 351H350V433H302Z" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M348 286H410V433H348Z" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M319 437H424V450H319Z" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M302 451H433V470H302Z" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								d: "M364 280V418M378 280V418",
								strokeOpacity: ".4"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Floral, {
								x: 383,
								y: 391,
								scale: .7
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Floral, {
								x: 383,
								y: 338,
								scale: .55
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Floral, {
								x: 383,
								y: 287,
								scale: .45
							})
						]
					}, String(right))),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M424 471V69L500 18L576 69V471H557V169L500 120L443 169V471Z",
						fill: "var(--gate-maroon)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M424 111L500 47L576 111M424 158L500 93L576 158M424 198L500 132L576 198",
						fill: "none"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M420 470V228Q461 227 475 209Q500 190 525 209Q539 227 580 228V470Z" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M429 467V235Q472 232 485 218Q500 205 515 218Q528 232 571 235V467Z",
						fill: "var(--gate-door)",
						strokeWidth: "1.5"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: "435",
						y: "240",
						width: "130",
						height: "223",
						fill: "url(#seamAura)",
						stroke: "none"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
						id: "gateDoorLeft",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								d: "M435 460V243Q472 238 491 219H499V460Z",
								fill: "url(#gateDoor)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								d: "M442 452V250Q470 246 492 228V452Z",
								fill: "url(#doorPattern)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								d: "M447 429V269Q472 264 486 250V429Q467 443 447 429Z",
								fill: "var(--gate-door)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Floral, {
								x: 467,
								y: 347,
								scale: .75
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Floral, {
								x: 467,
								y: 299,
								scale: .38
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: "490",
								cy: "356",
								r: "3",
								fill: "var(--primary)"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
						id: "gateDoorRight",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								d: "M565 460V243Q528 238 509 219H501V460Z",
								fill: "url(#gateDoor)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								d: "M558 452V250Q530 246 508 228V452Z",
								fill: "url(#doorPattern)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								d: "M553 429V269Q528 264 514 250V429Q533 443 553 429Z",
								fill: "var(--gate-door)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Floral, {
								x: 533,
								y: 347,
								scale: .75
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Floral, {
								x: 533,
								y: 299,
								scale: .38
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: "510",
								cy: "356",
								r: "3",
								fill: "var(--primary)"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M500 215V466",
						className: "gate-seam",
						filter: "url(#seamGlow)",
						strokeWidth: "7"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M500 215V466",
						className: "gate-seam",
						strokeWidth: "1.6"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M410 471H590M400 479H600" })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
				cx: "500",
				cy: "482",
				rx: "320",
				ry: "13",
				fill: "url(#seamAura)"
			})
		]
	});
}
function Gate({ onReveal }) {
	const [phase, setPhase] = (0, import_react.useState)("closed");
	const triggered = (0, import_react.useRef)(false);
	const timers = (0, import_react.useRef)([]);
	const touchY = (0, import_react.useRef)(null);
	const open = (0, import_react.useCallback)(() => {
		if (triggered.current) return;
		triggered.current = true;
		const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		setPhase("opening");
		timers.current.push(setTimeout(() => {
			setPhase("revealed");
			onReveal();
		}, reduced ? 50 : openingTimings.reveal));
		timers.current.push(setTimeout(() => setPhase("done"), reduced ? 100 : openingTimings.complete));
	}, [onReveal]);
	(0, import_react.useEffect)(() => {
		document.body.style.overflow = "hidden";
		const wheel = (event) => {
			if (event.deltaY > 12) open();
		};
		const touchStart = (event) => {
			touchY.current = event.touches[0]?.clientY ?? null;
		};
		const touchMove = (event) => {
			const y = event.touches[0]?.clientY;
			if (y !== void 0 && touchY.current !== null && touchY.current - y > 25) open();
		};
		window.addEventListener("wheel", wheel, { passive: true });
		window.addEventListener("touchstart", touchStart, { passive: true });
		window.addEventListener("touchmove", touchMove, { passive: true });
		return () => {
			document.body.style.overflow = "";
			window.removeEventListener("wheel", wheel);
			window.removeEventListener("touchstart", touchStart);
			window.removeEventListener("touchmove", touchMove);
			timers.current.forEach(clearTimeout);
		};
	}, [open]);
	(0, import_react.useEffect)(() => {
		if (phase === "revealed" || phase === "done") document.body.style.overflow = "";
	}, [phase]);
	if (phase === "done") return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		id: "gateOverlay",
		className: `gate-overlay gate-${phase}`,
		"aria-label": "Selamat datang di SVARA SOLO",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "gate-border" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "gate-corner gate-corner-left" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "gate-corner gate-corner-right" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "gate-edition",
				children: "SURAKARTA · JAWA TENGAH"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				id: "gateZoomWrapper",
				className: "gate-zoom-wrapper",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "gate-title-block",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "eyebrow",
								children: "SEBUAH EKSPLORASI BUDAYA SURAKARTA"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "SVARA SOLO" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "gate-subtitle",
								children: "MENELUSURI WARISAN DAN BUNYI KOTA"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "title-ornament",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
									"✧",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "cultural",
						className: "gate-art-button",
						"aria-label": "Buka gerbang Keraton",
						onClick: open,
						tabIndex: phase === "closed" ? 0 : -1,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GateArtwork, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "gate-mist" })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "gate-actions",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "gate",
					className: "open-gate",
					onClick: open,
					disabled: phase !== "closed",
					children: ["BUKA GERBANG", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { size: 19 })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "gate-scroll",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, { size: 14 }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "KLIK ATAU SCROLL UNTUK MASUK" })
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "gate-footer",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "SEBUAH KOTA. SERIBU CERITA." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "EST. 1745" })]
			})
		]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		id: "lightBloom",
		className: `light-bloom bloom-${phase}`,
		"aria-hidden": "true"
	})] });
}
var Dialog = Dialog$1;
var DialogPortal = DialogPortal$1;
var DialogOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay$1, {
	ref,
	className: cn("fixed inset-0 z-50 bg-foreground/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props
}));
DialogOverlay.displayName = DialogOverlay$1.displayName;
var DialogContent = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent$1, {
	ref,
	className: cn("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-hidden focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	})]
})] }));
DialogContent.displayName = DialogContent$1.displayName;
var DialogHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-1.5 text-center sm:text-left", className),
	...props
});
DialogHeader.displayName = "DialogHeader";
var DialogFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
DialogFooter.displayName = "DialogFooter";
var DialogTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle$1, {
	ref,
	className: cn("text-lg font-semibold leading-none tracking-tight", className),
	...props
}));
DialogTitle.displayName = DialogTitle$1.displayName;
var DialogDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription$1, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
DialogDescription.displayName = DialogDescription$1.displayName;
var SurakartaMap = (0, import_react.lazy)(() => import("./surakarta-map-CPdXyYU0.mjs"));
function KawungMotif({ size = 18 }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "12",
				cy: "12",
				r: "1.5",
				fill: "currentColor"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
				cx: "12",
				cy: "7.5",
				rx: "3.5",
				ry: "4.5"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
				cx: "12",
				cy: "16.5",
				rx: "3.5",
				ry: "4.5"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
				cx: "7.5",
				cy: "12",
				rx: "4.5",
				ry: "3.5"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
				cx: "16.5",
				cy: "12",
				rx: "4.5",
				ry: "3.5"
			})
		]
	});
}
function getCategoryIcon(category) {
	switch (category) {
		case "Situs Bersejarah": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Landmark, { size: 18 });
		case "Eksotis & Budaya": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KawungMotif, { size: 18 });
		case "Ikon Kota & Edukasi": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { size: 18 });
		case "Ruang Terbuka Hijau": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trees, { size: 18 });
	}
}
var DESTINATION_IMAGE_MAP = {
	keraton: "/image/keraton-2.webp",
	mangkunegaran: "/image/pura%20mangkunegaran.webp",
	vastenburg: "/image/benteng.webp",
	museum: "/image/museum%20radya%20pustaka.webp",
	laweyan: "/image/solo-batik.webp",
	kauman: "/image/kauman.webp",
	batik: "/image/batik%20kauman.webp",
	seni: "/image/solo-dancer.webp",
	"sheikh-zayed": "/image/masjid%20zayed.webp",
	manahan: "/image/manahan%20stadium.webp",
	"tahir-museum": "/image/tahir%20museum.webp",
	"techno-park": "/image/solo%20technopark.webp",
	balekambang: "/image/taman%20balekambang.webp",
	sriwedari: "/image/taman%20sriwedari.webp",
	"cerdas-jebres": "/image/taman%20cerdas.webp",
	tirtonadi: "/image/tirtonadi.webp"
};
function getDestinationImage(item) {
	const mapped = DESTINATION_IMAGE_MAP[item.id];
	if (mapped) return mapped;
	if (item.image) return item.image.replace("/images/", "/image/");
	if (item.category === "Situs Bersejarah") return "/image/solo-palace.webp";
	if (item.category === "Eksotis & Budaya") return "/image/solo-batik.webp";
	if (item.category === "Ruang Terbuka Hijau") return "/image/taman%20balekambang.webp";
	return "/image/solo-dancer.webp";
}
function prefersReducedMotion() {
	return typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function DestinationRailCard({ item, isSelected, onSelect }) {
	const [imgSrc, setImgSrc] = (0, import_react.useState)(() => getDestinationImage(item));
	(0, import_react.useEffect)(() => {
		setImgSrc(getDestinationImage(item));
	}, [item]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
		variant: "cultural",
		role: "option",
		"aria-selected": isSelected,
		className: `svara-rail-card${isSelected ? " is-active" : ""}`,
		onClick: onSelect,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "svara-rail-card-media",
			"aria-hidden": "true",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: imgSrc,
				alt: "",
				className: "svara-rail-card-img",
				loading: "lazy",
				onError: () => setImgSrc("/image/solo-palace.webp")
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "svara-rail-card-scrim" })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "svara-rail-card-body",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "svara-rail-card-copy",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "svara-card-strip-title",
					children: item.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "svara-card-strip-district",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
						size: 12,
						className: "shrink-0 text-primary",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.district })]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
				className: "bento-arrow shrink-0",
				"aria-hidden": "true"
			})]
		})]
	});
}
function HeritageDetail({ item, onClose }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: item !== null,
		onOpenChange: (open) => {
			if (!open) onClose();
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
			className: "heritage-dialog",
			children: item && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [item.image ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				className: "detail-image",
				src: item.image,
				alt: item.name
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "detail-emblem",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Landmark, { size: 64 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.year })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "detail-body",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: item.tag
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs text-primary/70",
							children: ["· ", item.category]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						className: "detail-title",
						children: item.name
					}),
					item.subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs italic text-muted-foreground -mt-1",
						children: item.subtitle
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "detail-meta",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { size: 14 }),
							item.location,
							" (",
							item.district,
							")"
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.year })]
					}),
					item.openingHours && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-1.5 text-xs text-muted-foreground/90 my-1 bg-primary/5 p-2 rounded border border-primary/10",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
							size: 14,
							className: "shrink-0 mt-0.5 text-primary"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.openingHours })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
						className: "detail-description",
						children: item.details
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "gold",
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: item.mapUrl,
							target: "_blank",
							rel: "noopener noreferrer",
							children: ["Lihat peta lokasi", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
						})
					}),
					item.image && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "illustration-note",
						children: "Visual ilustratif untuk eksplorasi budaya."
					})
				]
			})] })
		})
	});
}
function Collection() {
	const [category, setCategory] = (0, import_react.useState)("Semua");
	const items = filterHeritage(category);
	const [inspected, setInspected] = (0, import_react.useState)(items[0] ?? null);
	const [detailItem, setDetailItem] = (0, import_react.useState)(null);
	const [isMounted, setIsMounted] = (0, import_react.useState)(false);
	const [tileError, setTileError] = (0, import_react.useState)(false);
	const railRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		setIsMounted(true);
	}, []);
	function handleCategoryChange(nextCategory) {
		setCategory(nextCategory);
		const nextItems = filterHeritage(nextCategory);
		if (!inspected || !nextItems.some((item) => item.id === inspected.id)) setInspected(nextItems[0] ?? null);
		if (railRef.current) railRef.current.scrollTo({
			left: 0,
			behavior: prefersReducedMotion() ? "auto" : "smooth"
		});
	}
	function scrollRail(direction) {
		if (!railRef.current) return;
		const step = Math.max(320, Math.round(railRef.current.clientWidth * .72));
		const delta = direction === "left" ? -step : step;
		railRef.current.scrollBy({
			left: delta,
			behavior: prefersReducedMotion() ? "auto" : "smooth"
		});
	}
	function handleAskSvara(item) {
		window.dispatchEvent(new CustomEvent("svara:ask-place", { detail: {
			id: item.id,
			name: item.name,
			prompt: `Ceritakan sejarah dan informasi kunjungan terbaru untuk ${item.title} di ${item.district}, Surakarta.`
		} }));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "jelajah",
		className: "collection-section lg:h-[100dvh] lg:max-h-[100dvh] lg:overflow-hidden flex flex-col justify-between py-4 lg:py-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "section-wrap collection-inner h-full flex flex-col justify-between min-h-0 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "section-heading collection-header shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "TEMUKAN CERITA ANDA"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: ["Jelajah ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Surakarta." })] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Dari jejak kerajaan, lorong para perajin, hingga oase hijau kota.",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						"Setiap sudut punya kisah untuk dibawa pulang."
					] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "collection-toolbar shrink-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "category-filters",
						"aria-label": "Kategori tempat",
						children: CATEGORIES.map((filter) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "filter",
							"aria-pressed": filter === category,
							onClick: () => handleCategoryChange(filter),
							children: filter
						}, filter))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "svara-map-layout flex-1 min-h-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "svara-map-stage h-full min-h-0 flex flex-col",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "svara-map-canvas-wrap h-full min-h-0 flex-1",
							children: [tileError ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "svara-map-fallback",
								role: "region",
								"aria-label": "Daftar lokasi Surakarta",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "svara-fallback-notice",
									children: "Peta ubin tidak dapat dimuat saat ini. Gunakan daftar lokasi di bawah untuk menjelajahi Surakarta."
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "svara-fallback-list",
									children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: `svara-fallback-item ${inspected?.id === item.id ? "is-active" : ""}`,
										onClick: () => setInspected(item),
										"aria-pressed": inspected?.id === item.id,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "svara-fallback-meta",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												item.category,
												" · ",
												item.district
											] })]
										})
									}, item.id))
								})]
							}) : isMounted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
								fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "svara-map-loading",
									role: "status",
									children: "Memuat peta interaktif Surakarta..."
								}),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SurakartaMap, {
									items,
									selected: inspected,
									onSelect: (item) => setInspected(item),
									onTileError: () => setTileError(true)
								})
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "svara-map-loading",
								role: "status",
								children: "Menyiapkan peta interaktif Surakarta..."
							}), !tileError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "svara-map-vignette",
								"aria-hidden": "true"
							})]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
						className: "svara-inspector-panel h-full min-h-0 flex flex-col",
						"aria-label": "Detail lokasi terpilih",
						children: inspected ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "svara-inspector-header shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "svara-inspector-category",
									children: [getCategoryIcon(inspected.category), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: inspected.category })]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "svara-inspector-title-area shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "svara-inspector-title",
									children: inspected.title
								}), inspected.subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "svara-inspector-subtitle",
									children: inspected.subtitle
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "svara-inspector-scroll-body flex-1 min-h-0 overflow-y-auto",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "svara-inspector-meta",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "svara-meta-row",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
											size: 15,
											className: "svara-meta-icon",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "svara-meta-district",
											children: inspected.district
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "svara-meta-address",
											children: inspected.address
										})] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "svara-meta-row",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
											size: 15,
											className: "svara-meta-icon",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "svara-meta-hours",
											children: inspected.openingHours
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "svara-inspector-story",
									children: inspected.story
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "svara-inspector-banner shrink-0",
								"aria-hidden": "true",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "svara-inspector-banner-badge",
									children: [getCategoryIcon(inspected.category), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: inspected.year })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "svara-inspector-banner-tag",
									children: inspected.tag
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "svara-inspector-actions shrink-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "gold",
										onClick: () => setDetailItem(inspected),
										children: ["Lihat Detail", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "cultural",
										asChild: true,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: inspected.mapUrl,
											target: "_blank",
											rel: "noopener noreferrer",
											children: ["Google Maps", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "cultural",
										onClick: () => handleAskSvara(inspected),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { size: 15 }), "Tanya Svāra"]
									})
								]
							})
						] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "svara-inspector-empty",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
								size: 28,
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Pilih penanda di peta atau kartu lokasi untuk melihat kisah dan detail tempat." })]
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "svara-rail-wrap shrink-0",
					role: "region",
					"aria-label": "Daftar lokasi Surakarta",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "svara-rail-nav",
							"aria-label": "Geser daftar lokasi ke kiri",
							onClick: () => scrollRail("left"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { size: 18 })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							ref: railRef,
							className: "svara-card-rail",
							role: "listbox",
							"aria-label": "Pilih destinasi",
							children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DestinationRailCard, {
								item,
								isSelected: inspected?.id === item.id,
								onSelect: () => setInspected(item)
							}, item.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "svara-rail-nav",
							"aria-label": "Geser daftar lokasi ke kanan",
							onClick: () => scrollRail("right"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 18 })
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "svara-credit-row",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-muted-foreground/80",
						children: "Warisan Budaya Surakarta"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "svara-map-credit",
						children: [
							"Data peta:",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "https://www.openstreetmap.org/copyright",
								target: "_blank",
								rel: "noopener noreferrer",
								children: "© OpenStreetMap contributors"
							})
						]
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeritageDetail, {
			item: detailItem,
			onClose: () => setDetailItem(null)
		})]
	});
}
gsapWithCSS.registerPlugin(ScrollTrigger);
var milestones = [
	{
		year: "1745",
		title: "Lahirnya Surakarta",
		story: heritageItems.find((i) => i.id === "keraton").story
	},
	{
		year: "1757",
		title: "Pura Mangkunegaran",
		story: heritageItems.find((i) => i.id === "mangkunegaran").story
	},
	{
		year: "1890",
		title: "Museum Radya Pustaka",
		story: heritageItems.find((i) => i.id === "museum").story
	},
	{
		year: "KINI",
		title: "Warisan yang Hidup",
		story: "Sejak berdirinya Keraton Surakarta pada 1745, Solo tumbuh menjadi ruang pertemuan antara kekuasaan, kesenian, dan kehidupan. Di sini, warisan bukan hanya dikenang — ia hadir dalam keseharian, dari sapaan di lorong kampung hingga alunan gamelan."
	}
];
function HistoryCinematicSection() {
	const sectionRef = (0, import_react.useRef)(null);
	const pinnedRef = (0, import_react.useRef)(null);
	const stageRef = (0, import_react.useRef)(null);
	const trackRef = (0, import_react.useRef)(null);
	const railProgressRef = (0, import_react.useRef)(null);
	const [activeIndex, setActiveIndex] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		const sectionEl = sectionRef.current;
		const pinEl = pinnedRef.current;
		const stageEl = stageRef.current;
		const trackEl = trackRef.current;
		if (!sectionEl || !pinEl || !stageEl || !trackEl) return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const mm = gsapWithCSS.matchMedia();
		mm.add({
			isDesktop: "(min-width: 769px)",
			isMobile: "(max-width: 768px)"
		}, (context) => {
			const { isDesktop } = context.conditions ?? {
				isDesktop: true,
				isMobile: false
			};
			const stepCount = milestones.length - 1;
			const slotHeight = () => stageEl.clientHeight || window.innerHeight * .6;
			const scrollPerStep = isDesktop ? .95 : .75;
			gsapWithCSS.set(trackEl, { y: 0 });
			if (railProgressRef.current) gsapWithCSS.set(railProgressRef.current, { scaleY: 0 });
			const tl = gsapWithCSS.timeline({ scrollTrigger: {
				trigger: pinEl,
				pin: true,
				pinSpacing: true,
				scrub: .8,
				start: "top top",
				end: () => `+=${window.innerHeight * stepCount * scrollPerStep}`,
				anticipatePin: 1,
				invalidateOnRefresh: true,
				onUpdate: (self) => {
					const nextIndex = Math.min(stepCount, Math.round(self.progress * stepCount));
					setActiveIndex(nextIndex);
				}
			} });
			tl.to(trackEl, {
				y: () => -slotHeight() * stepCount,
				ease: "none",
				duration: stepCount
			}, 0);
			if (railProgressRef.current) tl.to(railProgressRef.current, {
				scaleY: 1,
				ease: "none",
				duration: stepCount
			}, 0);
		});
		const refreshId = window.setTimeout(() => {
			ScrollTrigger.refresh();
		}, 350);
		return () => {
			window.clearTimeout(refreshId);
			mm.revert();
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "sejarah",
		className: "kisah-section",
		ref: sectionRef,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "kisah-pinned",
			ref: pinnedRef,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "kisah-bg",
					"aria-hidden": "true"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "kisah-bg-overlay",
					"aria-hidden": "true"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "kisah-shell section-wrap",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "kisah-header",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "eyebrow kisah-eyebrow",
								children: "SEJARAH SEBUAH KOTA"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "kisah-headline",
								children: [
									"Berakar pada tradisi.",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Berdenyut hingga kini." })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "kisah-divider",
								"aria-hidden": "true"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "kisah-stage",
						ref: stageRef,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "kisah-rail",
							"aria-hidden": "true",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "kisah-rail-progress",
								ref: railProgressRef
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "kisah-track",
							ref: trackRef,
							children: milestones.map((m, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: `kisah-milestone${activeIndex === i ? " is-active" : ""}`,
								"aria-current": activeIndex === i ? "step" : void 0,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "kisah-year-bg",
									"aria-hidden": "true",
									children: m.year
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "kisah-milestone-content",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "kisah-node",
											"aria-hidden": "true"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "kisah-year",
											children: m.year
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "kisah-title",
											children: m.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "kisah-story",
											children: m.story
										})
									]
								})]
							}, m.year))
						})]
					})]
				})
			]
		})
	});
}
var CLOUD_PHOTO = "/image/awan-reveal.jpg";
var AERIAL_PHOTO = "/images/keraton-2.webp";
var AERIAL_PHOTO_PNG = "/images/keraton-2.png";
function clamp(v, lo = 0, hi = 1) {
	return Math.min(hi, Math.max(lo, v));
}
function easeInOutCubic(t) {
	return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}
function easeOutCubic(t) {
	return 1 - Math.pow(1 - t, 3);
}
function CloudLayer({ className, cloudErr, onError, layerRef }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `aerial-cloud-layer ${className}`,
		ref: layerRef,
		children: !cloudErr ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: CLOUD_PHOTO,
			alt: "",
			className: "aerial-cloud-layer-img",
			draggable: "false",
			onError
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "aerial-cloud-layer-fallback" })
	});
}
function KeratonAerialSection() {
	const sectionRef = (0, import_react.useRef)(null);
	const cameraRef = (0, import_react.useRef)(null);
	const ambientRef = (0, import_react.useRef)(null);
	const upperLeftRef = (0, import_react.useRef)(null);
	const upperRightRef = (0, import_react.useRef)(null);
	const lowerLeftRef = (0, import_react.useRef)(null);
	const lowerRightRef = (0, import_react.useRef)(null);
	const midLeftRef = (0, import_react.useRef)(null);
	const midRightRef = (0, import_react.useRef)(null);
	const scrimRef = (0, import_react.useRef)(null);
	const promptRef = (0, import_react.useRef)(null);
	const hookRef = (0, import_react.useRef)(null);
	const [aerialErr, setAerialErr] = (0, import_react.useState)(false);
	const [cloudErr, setCloudErr] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		let frameId = 0;
		const tick = () => {
			frameId = 0;
			const section = sectionRef.current;
			if (!section) return;
			const rect = section.getBoundingClientRect();
			const scrollable = Math.max(1, rect.height - window.innerHeight);
			const raw = clamp(-rect.top / scrollable);
			const partSlow = easeInOutCubic(clamp(raw / .88));
			const partMid = easeInOutCubic(clamp(raw / .78));
			const partFast = easeOutCubic(clamp(raw / .64));
			const ambientFade = 1 - easeOutCubic(clamp(raw / .42));
			const midFade = 1 - easeOutCubic(clamp((raw - .14) / .46));
			const outerFade = 1 - easeOutCubic(clamp((raw - .56) / .38));
			const promptProgress = easeOutCubic(clamp(raw / .3));
			const promptFade = 1 - promptProgress;
			const cameraEase = easeOutCubic(raw);
			if (ambientRef.current) {
				const s = 1 + partFast * .16;
				ambientRef.current.style.transform = `scale(${s.toFixed(4)})`;
				ambientRef.current.style.opacity = ambientFade.toFixed(3);
			}
			if (upperLeftRef.current) {
				const x = -partSlow * 86;
				const y = -partSlow * 34;
				const s = 1 + partSlow * .12;
				upperLeftRef.current.style.transform = `translate3d(${x.toFixed(2)}%, ${y.toFixed(2)}%, 0) scale(${s.toFixed(4)})`;
				upperLeftRef.current.style.opacity = (outerFade * .92).toFixed(3);
			}
			if (upperRightRef.current) {
				const x = partSlow * 88;
				const y = -partSlow * 32;
				const s = 1 + partSlow * .12;
				upperRightRef.current.style.transform = `translate3d(${x.toFixed(2)}%, ${y.toFixed(2)}%, 0) scale(${s.toFixed(4)})`;
				upperRightRef.current.style.opacity = (outerFade * .92).toFixed(3);
			}
			if (lowerLeftRef.current) {
				const x = -partMid * 94;
				const y = partMid * 32;
				const s = 1 + partMid * .16;
				lowerLeftRef.current.style.transform = `translate3d(${x.toFixed(2)}%, ${y.toFixed(2)}%, 0) scale(${s.toFixed(4)})`;
				lowerLeftRef.current.style.opacity = (outerFade * .94).toFixed(3);
			}
			if (lowerRightRef.current) {
				const x = partMid * 96;
				const y = partMid * 34;
				const s = 1 + partMid * .16;
				lowerRightRef.current.style.transform = `translate3d(${x.toFixed(2)}%, ${y.toFixed(2)}%, 0) scale(${s.toFixed(4)})`;
				lowerRightRef.current.style.opacity = (outerFade * .94).toFixed(3);
			}
			if (midLeftRef.current) {
				const x = -partFast * 104;
				const y = -partFast * 6;
				const s = 1 + partFast * .2;
				midLeftRef.current.style.transform = `translate3d(${x.toFixed(2)}%, ${y.toFixed(2)}%, 0) scale(${s.toFixed(4)})`;
				midLeftRef.current.style.opacity = (midFade * .82).toFixed(3);
			}
			if (midRightRef.current) {
				const x = partFast * 106;
				const y = partFast * 6;
				const s = 1 + partFast * .2;
				midRightRef.current.style.transform = `translate3d(${x.toFixed(2)}%, ${y.toFixed(2)}%, 0) scale(${s.toFixed(4)})`;
				midRightRef.current.style.opacity = (midFade * .82).toFixed(3);
			}
			if (scrimRef.current) scrimRef.current.style.opacity = promptFade.toFixed(3);
			if (promptRef.current) {
				const y = -(promptProgress * 46);
				const s = 1 - promptProgress * .04;
				const blur = promptProgress * 4;
				promptRef.current.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(${s.toFixed(4)})`;
				promptRef.current.style.opacity = promptFade.toFixed(3);
				promptRef.current.style.filter = blur > .05 ? `blur(${blur.toFixed(2)}px)` : "none";
			}
			if (cameraRef.current) {
				const scale = 1.07 - cameraEase * .07;
				const ty = (1 - cameraEase) * 12;
				cameraRef.current.style.transform = `translate3d(0, ${ty.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
			}
			if (hookRef.current) hookRef.current.dataset["aerialProgress"] = raw.toFixed(4);
		};
		const onScroll = () => {
			if (!frameId) frameId = window.requestAnimationFrame(tick);
		};
		tick();
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("resize", onScroll, { passive: true });
		return () => {
			if (frameId) window.cancelAnimationFrame(frameId);
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", onScroll);
		};
	}, []);
	const handleCloudError = () => setCloudErr(true);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "keratonAerialSection",
		className: "keraton-aerial-section",
		"aria-label": "Penyingkapan Udara Kompleks Keraton Surakarta",
		ref: sectionRef,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "keraton-aerial-sticky",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "keraton-aerial-scene",
					ref: cameraRef,
					children: [!aerialErr ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("picture", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("source", {
						srcSet: AERIAL_PHOTO,
						type: "image/webp"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: AERIAL_PHOTO_PNG,
						alt: "Pemandangan udara Kompleks Keraton Kasunanan Surakarta Hadiningrat",
						className: "keraton-aerial-photo",
						onError: () => setAerialErr(true)
					})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "keraton-aerial-fallback",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						id: "keratonAerial3D",
						className: "aerial-3d-hook",
						"data-aerial-progress": "0",
						ref: hookRef
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "aerial-edge-scrim",
					"aria-hidden": "true"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "aerial-clouds-stage",
					"aria-hidden": "true",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudLayer, {
							className: "aerial-cloud-ambient",
							cloudErr,
							onError: handleCloudError,
							layerRef: ambientRef
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudLayer, {
							className: "aerial-cloud-mid-left",
							cloudErr,
							onError: handleCloudError,
							layerRef: midLeftRef
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudLayer, {
							className: "aerial-cloud-mid-right",
							cloudErr,
							onError: handleCloudError,
							layerRef: midRightRef
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudLayer, {
							className: "aerial-cloud-upper-left",
							cloudErr,
							onError: handleCloudError,
							layerRef: upperLeftRef
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudLayer, {
							className: "aerial-cloud-upper-right",
							cloudErr,
							onError: handleCloudError,
							layerRef: upperRightRef
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudLayer, {
							className: "aerial-cloud-lower-left",
							cloudErr,
							onError: handleCloudError,
							layerRef: lowerLeftRef
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudLayer, {
							className: "aerial-cloud-lower-right",
							cloudErr,
							onError: handleCloudError,
							layerRef: lowerRightRef
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "aerial-cloud-scrim",
					"aria-hidden": "true",
					ref: scrimRef
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "aerial-prompt",
					ref: promptRef,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "aerial-prompt-label",
						children: "SCROLL UNTUK MENYINGKAP WARISAN"
					})
				})
			]
		})
	});
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var askSvara = createServerFn({ method: "POST" }).validator((data) => AskSvaraRequestSchema.parse(data)).handler(createSsrRpc("d20d713e9b4f883576345c436f84955cde40cc4b498ec3b056e95ee4e2d3b807"));
function ChatSources({ sources }) {
	if (sources.length === 0) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "svara-sources",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "svara-sources-label",
			children: "Sumber rujukan"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "svara-sources-list",
			children: sources.map((source) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: source.url,
				target: "_blank",
				rel: "noopener noreferrer",
				className: "svara-source-link",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
					size: 11,
					"aria-hidden": "true"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: source.title })]
			}) }, source.url))
		})]
	});
}
function RecommendationCard({ recommendation, onSelectHeritage }) {
	const editorialItem = recommendation.heritageId ? heritageItems.find((item) => item.id === recommendation.heritageId) : void 0;
	const displayName = editorialItem?.name ?? recommendation.name;
	const displayDescription = editorialItem?.description ?? recommendation.description;
	const displayLocation = recommendation.location ?? editorialItem?.location;
	const displayCategory = editorialItem?.category ?? recommendation.category;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "svara-rec-card",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "svara-rec-header",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "svara-rec-category",
					children: displayCategory
				}), editorialItem && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "svara-rec-badge",
					children: "Kurasi SVARA"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
				className: "svara-rec-title",
				children: displayName
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "svara-rec-desc",
				children: displayDescription
			}),
			displayLocation && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "svara-rec-location",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
					size: 12,
					"aria-hidden": "true"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: displayLocation })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "svara-rec-actions",
				children: [editorialItem && onSelectHeritage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "svara-rec-link",
					onClick: () => onSelectHeritage(editorialItem.id),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {
						size: 12,
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Buka cerita editorial" })]
				}), recommendation.sourceUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: recommendation.sourceUrl,
					target: "_blank",
					rel: "noopener noreferrer",
					className: "svara-rec-link",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Lihat sumber" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
						size: 12,
						"aria-hidden": "true"
					})]
				})]
			})
		]
	});
}
/**
* Utilitas untuk membersihkan dan menormalisasi Markdown dari model AI.
*/
/**
* Menormalisasi string markdown dari AI:
* - Menangani escaped markdown seperti `\*\*teks\*\*` menjadi `**teks**`.
* - Menangani `\*teks\*` menjadi `*teks*`.
* - Menangani `\_teks\_` menjadi `_teks_`.
* - Menangani `\[teks\]\(url\)` menjadi `[teks](url)`.
* - Menangani literal `\n` jika ada string escaped newline dari model json output.
* - Tetap mempertahankan teks biasa, tanda baca wajar, dan karakter angka/spasi.
*/
function normalizeMarkdown(text) {
	if (!text) return "";
	let result = text;
	result = result.replace(/\\n/g, "\n");
	result = result.replace(/\\\*\\\*(.*?)\\\*\\\*/g, "**$1**");
	result = result.replace(/\\_\\_(.*?)\\_\\_/g, "__$1__");
	result = result.replace(/(^|[^\\])\\\*(?!\*)(.*?)\\\*/g, "$1*$2*");
	result = result.replace(/(^|[^\\])\\_(?!_)(.*?)\\_/g, "$1_$2_");
	result = result.replace(/\\\[(.*?)\\\]\\\((.*?)\\\)/g, "[$1]($2)");
	return result;
}
/**
* Validasi URL eksternal agar aman:
* Hanya menerima protokol http:// dan https:// (mencegah javascript:, data:, vbscript:)
*/
function sanitizeUrl(url) {
	if (!url) return null;
	const trimmed = url.trim();
	try {
		const parsed = new URL(trimmed);
		if (parsed.protocol === "http:" || parsed.protocol === "https:") return parsed.href;
		return null;
	} catch {
		return null;
	}
}
/**
* Tokenizer inline sederhana dan aman untuk:
* - bold (**teks**)
* - italic (*teks* atau _teks_)
* - link ([teks](url))
* - code (`code`)
* Tanpa dangerouslySetInnerHTML, murni elemen React.
*/
function renderInlineMarkdown(text) {
	const nodes = [];
	const tokenRegex = /(\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`)/g;
	let lastIndex = 0;
	let match;
	let keyIndex = 0;
	while ((match = tokenRegex.exec(text)) !== null) {
		const matchIndex = match.index;
		if (matchIndex > lastIndex) nodes.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Fragment, { children: text.slice(lastIndex, matchIndex) }, `text-${keyIndex++}`));
		const fullMatch = match[0];
		if (fullMatch.startsWith("[") && match[2] && match[3]) {
			const linkText = match[2];
			const linkUrl = sanitizeUrl(match[3]);
			if (linkUrl) nodes.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: linkUrl,
				target: "_blank",
				rel: "noopener noreferrer",
				className: "svara-md-link",
				children: linkText
			}, `link-${keyIndex++}`));
			else nodes.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: linkText }, `link-raw-${keyIndex++}`));
		} else if (fullMatch.startsWith("**") && match[4]) nodes.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
			className: "svara-md-bold",
			children: match[4]
		}, `bold-${keyIndex++}`));
		else if (fullMatch.startsWith("*") && match[5]) nodes.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
			className: "svara-md-italic",
			children: match[5]
		}, `italic-${keyIndex++}`));
		else if (fullMatch.startsWith("`") && match[6]) nodes.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
			className: "svara-md-code",
			children: match[6]
		}, `code-${keyIndex++}`));
		lastIndex = matchIndex + fullMatch.length;
	}
	if (lastIndex < text.length) nodes.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Fragment, { children: text.slice(lastIndex) }, `text-${keyIndex++}`));
	return nodes.length > 0 ? nodes : [text];
}
/**
* Komponen Renderer Markdown terstruktur & aman (XSS-safe, tanpa dangerouslySetInnerHTML).
* Mendukung:
* - Paragraf
* - Headings (#, ##, ###)
* - Blockquote (>)
* - Unordered list (- atau *)
* - Ordered list (1., 2., dll)
* - Bold, italic, link, inline code
*/
var MarkdownRenderer = ({ content, className = "" }) => {
	const blocks = normalizeMarkdown(content).split(/\n\s*\n/);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `svara-markdown-content ${className}`.trim(),
		children: blocks.map((block, blockIdx) => {
			const trimmed = block.trim();
			if (!trimmed) return null;
			if (trimmed.startsWith("### ")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
				className: "svara-md-h3",
				children: renderInlineMarkdown(trimmed.slice(4))
			}, `h3-${blockIdx}`);
			if (trimmed.startsWith("## ")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "svara-md-h2",
				children: renderInlineMarkdown(trimmed.slice(3))
			}, `h2-${blockIdx}`);
			if (trimmed.startsWith("# ")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "svara-md-h1",
				children: renderInlineMarkdown(trimmed.slice(2))
			}, `h1-${blockIdx}`);
			if (trimmed.startsWith("> ")) {
				const quoteLines = trimmed.split("\n").map((line) => line.replace(/^>\s?/, "")).join(" ");
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", {
					className: "svara-md-blockquote",
					children: renderInlineMarkdown(quoteLines)
				}, `quote-${blockIdx}`);
			}
			const lines = trimmed.split("\n");
			if (lines.every((line) => /^\s*[-*]\s+/.test(line))) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "svara-md-ul",
				children: lines.map((line, lineIdx) => {
					const itemContent = line.replace(/^\s*[-*]\s+/, "");
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "svara-md-li",
						children: renderInlineMarkdown(itemContent)
					}, `li-${blockIdx}-${lineIdx}`);
				})
			}, `ul-${blockIdx}`);
			if (lines.every((line) => /^\s*\d+\.\s+/.test(line))) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "svara-md-ol",
				children: lines.map((line, lineIdx) => {
					const itemContent = line.replace(/^\s*\d+\.\s+/, "");
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "svara-md-li",
						children: renderInlineMarkdown(itemContent)
					}, `oli-${blockIdx}-${lineIdx}`);
				})
			}, `ol-${blockIdx}`);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "svara-md-p",
				children: lines.map((line, lineIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [renderInlineMarkdown(line), lineIdx < lines.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {})] }, `line-${blockIdx}-${lineIdx}`))
			}, `p-${blockIdx}`);
		})
	});
};
var QUICK_PROMPTS = [
	"Ceritakan sejarah Keraton Kasunanan Surakarta.",
	"Apa makna batik klasik Solo?",
	"Rekomendasikan hidden gem coffee shop di Solo."
];
function TanyaSvaraWidget({ entered, onSelectHeritage, onAsk, open: openProp, onOpenChange }) {
	const [isOpenInternal, setIsOpenInternal] = (0, import_react.useState)(false);
	const isOpen = openProp !== void 0 ? openProp : isOpenInternal;
	const isOpenRef = (0, import_react.useRef)(isOpen);
	isOpenRef.current = isOpen;
	const setIsOpen = (0, import_react.useCallback)((value) => {
		const next = typeof value === "function" ? value(isOpenRef.current) : value;
		if (onOpenChange) onOpenChange(next);
		else setIsOpenInternal(next);
	}, [onOpenChange]);
	const [messages, setMessages] = (0, import_react.useState)([]);
	const [input, setInput] = (0, import_react.useState)("");
	const [isLoading, setIsLoading] = (0, import_react.useState)(false);
	const panelId = (0, import_react.useId)();
	const titleId = (0, import_react.useId)();
	const launcherRef = (0, import_react.useRef)(null);
	const inputRef = (0, import_react.useRef)(null);
	const messagesEndRef = (0, import_react.useRef)(null);
	const wasOpenRef = (0, import_react.useRef)(false);
	const submitRef = (0, import_react.useRef)(async () => {});
	(0, import_react.useEffect)(() => {
		if (isOpen) {
			wasOpenRef.current = true;
			const frame = requestAnimationFrame(() => {
				inputRef.current?.focus();
			});
			return () => cancelAnimationFrame(frame);
		}
		if (wasOpenRef.current) {
			wasOpenRef.current = false;
			launcherRef.current?.focus();
		}
	}, [isOpen]);
	(0, import_react.useEffect)(() => {
		if (!isOpen) return void 0;
		function handleKeyDown(event) {
			if (event.key === "Escape") {
				event.preventDefault();
				setIsOpen(false);
			}
		}
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [isOpen, setIsOpen]);
	(0, import_react.useEffect)(() => {
		if (!isOpen) return;
		messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
	}, [
		isOpen,
		messages,
		isLoading
	]);
	(0, import_react.useEffect)(() => {
		function handleAskPlace(event) {
			const prompt = event.detail?.prompt;
			if (!prompt) return;
			setIsOpen(true);
			submitRef.current(prompt);
		}
		window.addEventListener("svara:ask-place", handleAskPlace);
		return () => window.removeEventListener("svara:ask-place", handleAskPlace);
	}, [setIsOpen]);
	if (!entered) return null;
	function buildHistoryPayload(currentMessages) {
		return currentMessages.filter((msg) => !msg.error && msg.text.trim().length > 0).slice(-20).map((msg) => ({
			role: msg.role,
			text: msg.text
		}));
	}
	async function submitQuestion(rawText, options) {
		const trimmed = rawText.trim();
		if (!trimmed || isLoading) return;
		const history = buildHistoryPayload(options?.isRetry ? messages.filter((m) => m.id !== options.retryId) : messages);
		if (options?.isRetry && options.retryId) setMessages((prev) => prev.filter((m) => m.id !== options.retryId));
		else {
			const userMessage = {
				id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
				role: "user",
				text: trimmed
			};
			setMessages((prev) => [...prev, userMessage]);
			setInput("");
		}
		setIsLoading(true);
		try {
			const result = await (onAsk ?? ((data) => askSvara({ data })))({
				message: trimmed,
				history
			});
			if (result.ok) {
				const modelMessage = {
					id: `model-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
					role: "model",
					text: result.data.message,
					mode: result.data.mode,
					recommendations: result.data.recommendations,
					sources: result.data.sources
				};
				setMessages((prev) => [...prev, modelMessage]);
			} else {
				const errorMessage = {
					id: `err-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
					role: "model",
					text: "",
					error: result.error,
					retryText: trimmed
				};
				setMessages((prev) => [...prev, errorMessage]);
			}
		} catch {
			const errorMessage = {
				id: `err-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
				role: "model",
				text: "",
				error: "Tidak dapat terhubung ke Tanya Svāra. Silakan coba lagi.",
				retryText: trimmed
			};
			setMessages((prev) => [...prev, errorMessage]);
		} finally {
			setIsLoading(false);
		}
	}
	function handleFormSubmit(event) {
		event.preventDefault();
		submitQuestion(input);
	}
	submitRef.current = (rawText) => submitQuestion(rawText);
	const trimmedLength = input.trim().length;
	const canSubmit = trimmedLength > 0 && trimmedLength <= 500 && !isLoading;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [isOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: panelId,
		role: "dialog",
		"aria-modal": "false",
		"aria-labelledby": titleId,
		className: "svara-panel",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "svara-panel-header",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "svara-header-identity",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						id: titleId,
						className: "svara-header-title",
						children: "Tanya Svāra"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "svara-header-subtitle",
						children: "Pemandu Digital Surakarta"
					})] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "svara-close-btn",
					onClick: () => setIsOpen(false),
					"aria-label": "Tutup panel chat",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 16 })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "svara-messages",
				"aria-live": "polite",
				"aria-busy": isLoading,
				children: [
					messages.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "svara-empty-state",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "svara-empty-eyebrow",
								children: "SUGENG RAWUH"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "svara-empty-text",
								children: "Tanyakan kisah keraton, makna batik klasik, atau rekomendasi sudut Surakarta untuk perjalanan Anda."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "svara-quick-prompts",
								children: QUICK_PROMPTS.map((prompt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "svara-quick-btn",
									onClick: () => void submitQuestion(prompt),
									disabled: isLoading,
									children: prompt
								}, prompt))
							})
						]
					}) : messages.map((msg) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: msg.role === "user" ? "svara-msg svara-msg-user" : "svara-msg svara-msg-model",
						children: msg.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "svara-error-box",
							role: "alert",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: msg.error }), msg.retryText && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "svara-retry-btn",
								onClick: () => void submitQuestion(msg.retryText, {
									isRetry: true,
									retryId: msg.id
								}),
								disabled: isLoading,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {
									size: 12,
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Coba lagi" })]
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "svara-bubble",
								children: msg.role === "model" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarkdownRenderer, { content: msg.text }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "svara-bubble-text",
									children: msg.text
								})
							}),
							msg.recommendations && msg.recommendations.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "svara-recs-list",
								children: msg.recommendations.map((rec, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecommendationCard, {
									recommendation: rec,
									onSelectHeritage
								}, `${msg.id}-rec-${rec.heritageId ?? rec.name}-${idx}`))
							}),
							msg.sources && msg.sources.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatSources, { sources: msg.sources })
						] })
					}, msg.id)),
					isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "svara-msg svara-msg-model",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "svara-loading-bubble",
							role: "status",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "svara-dot",
									"aria-hidden": "true"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "svara-dot",
									"aria-hidden": "true"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "svara-dot",
									"aria-hidden": "true"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "svara-loading-text",
									children: "Svāra sedang menelusuri..."
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: messagesEndRef })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "svara-input-area",
				onSubmit: handleFormSubmit,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					ref: inputRef,
					type: "text",
					className: "svara-input",
					value: input,
					onChange: (e) => setInput(e.target.value),
					placeholder: "Tulis pertanyaan tentang Surakarta...",
					"aria-label": "Pertanyaan untuk Tanya Svāra",
					maxLength: 500,
					disabled: isLoading
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					className: "svara-send-btn",
					disabled: !canSubmit,
					"aria-label": "Kirim pertanyaan",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {
						size: 15,
						"aria-hidden": "true"
					})
				})]
			})
		]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		ref: launcherRef,
		type: "button",
		className: "svara-maskot-fab",
		"aria-label": isOpen ? "Tutup Tanya Svāra" : "Buka Tanya Svāra",
		"aria-expanded": isOpen,
		"aria-controls": panelId,
		title: "Tanya Svāra — Pemandu Digital Surakarta",
		onClick: () => setIsOpen((prev) => !prev),
		children: isOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 22 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: "/image/maskot.webp",
			alt: "",
			className: "svara-maskot-img"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "svara-maskot-tooltip",
			"aria-hidden": "true",
			children: "Tanya Svāra"
		})] })
	})] });
}
function Gunungan({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		className,
		viewBox: "0 0 200 300",
		fill: "none",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M100 8C82 56 23 113 20 200C18 237 53 258 100 276C147 258 182 237 180 200C177 113 118 56 100 8Z",
				stroke: "currentColor",
				strokeWidth: "2"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M100 33C82 79 40 126 38 195C37 226 58 246 100 261C142 246 163 226 162 195C160 126 118 79 100 33ZM100 67V277M63 237V190Q100 149 137 190V237M74 237V197Q100 170 126 197V237M35 215H165M57 132Q100 166 143 132M67 113Q100 138 133 113M77 91Q100 109 123 91M48 159Q63 143 76 162M124 162Q137 143 152 159M46 181Q61 161 75 181M125 181Q139 161 154 181",
				stroke: "currentColor",
				strokeWidth: "1.4"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M100 276V295M90 295H110",
				stroke: "currentColor",
				strokeWidth: "2"
			})
		]
	});
}
var navLinks = [
	{
		label: "Sejarah",
		href: "#sejarah"
	},
	{
		label: "Situs Bersejarah",
		href: "#situs"
	},
	{
		label: "Eksotis & Budaya",
		href: "#budaya"
	},
	{
		label: "Jelajah",
		href: "#jelajah"
	}
];
function Index() {
	const [entered, setEntered] = (0, import_react.useState)(false);
	const [mobileOpen, setMobileOpen] = (0, import_react.useState)(false);
	const [active, setActive] = (0, import_react.useState)("");
	const [selected, setSelected] = (0, import_react.useState)(null);
	const [chatOpen, setChatOpen] = (0, import_react.useState)(false);
	const reveal = (0, import_react.useCallback)(() => setEntered(true), []);
	(0, import_react.useEffect)(() => {
		if (!entered) return;
		const observer = new IntersectionObserver((entries) => {
			for (const entry of entries) if (entry.isIntersecting) setActive(`#${entry.target.id}`);
		}, { rootMargin: "-20% 0px -55% 0px" });
		for (const id of [
			"sejarah",
			"situs",
			"budaya",
			"jelajah"
		]) {
			const element = document.getElementById(id);
			if (element) observer.observe(element);
		}
		return () => observer.disconnect();
	}, [entered]);
	function select(id) {
		const item = heritageItems.find((item) => item.id === id);
		if (item) setSelected(item);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gate, { onReveal: reveal }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			id: "mainLanding",
			className: `landing ${entered ? "landing-visible" : ""}`,
			inert: !entered,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "navbar",
					"aria-label": "Navigasi utama",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "#beranda",
							className: "brand",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gunungan, { className: "brand-emblem" }), "SVARA SOLO"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "nav-links",
							children: navLinks.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: link.href,
								className: active === link.href ? "active" : "",
								children: link.label
							}, link.href))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "nav-actions",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "nav-tanya-btn",
									onClick: () => setChatOpen(true),
									"aria-label": "Buka Tanya Svāra",
									children: "Tanya Svāra"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "gold",
									className: "nav-cta",
									asChild: true,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: "#jelajah",
										children: ["Mulai Menjelajah", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "cultural",
									className: "mobile-menu-button",
									size: "icon",
									"aria-label": mobileOpen ? "Tutup menu" : "Buka menu",
									"aria-expanded": mobileOpen,
									onClick: () => setMobileOpen(!mobileOpen),
									children: mobileOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {})
								})
							]
						})
					]
				}),
				mobileOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mobile-nav",
					children: navLinks.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: link.href,
						onClick: () => setMobileOpen(false),
						children: link.label
					}, link.href))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "hero",
					id: "beranda",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: images.palace,
							alt: "Ilustrasi suasana istana Jawa di Surakarta saat cahaya senja",
							className: "hero-photo",
							fetchPriority: "high"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hero-shade" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hero-content",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gunungan, { className: "hero-gunungan" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "eyebrow",
									children: "WARISAN & EKSOTISME SURAKARTA"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [
									"JEJAK AGUNG &",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "EKSOTIS SOLO" })
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "hero-subtitle",
									children: "Menyusuri budaya, situs bersejarah, dan pesona tersembunyi di jantung Surakarta."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "gold",
									className: "hero-cta",
									asChild: true,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: "#situs",
										children: ["Temukan Pesona Solo", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "arrow-badge",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})
										})]
									})
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hero-bottom",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "hero-location",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { size: 16 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"SURAKARTA, JAWA TENGAH",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"INDONESIA"
								] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "hero-coordinate",
								children: [
									"7°34′ S · 110°49′ E",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"THE SPIRIT OF JAVA"
								]
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeratonAerialSection, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "editorial",
					id: "situs",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "section-wrap",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "section-heading",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "eyebrow" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: ["Keagungan yang ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "hidup." })] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									"Bukan sekadar tempat. Bukan sekadar masa lalu.",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"Inilah warisan yang terus bernapas di Solo."
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bento-grid",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "cultural",
										className: "bento-card bento-card-main",
										onClick: () => select("keraton"),
										"aria-label": "Lihat Keraton Kasunanan",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: images.palace,
											alt: "Ilustrasi arsitektur keraton Jawa",
											loading: "lazy"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bento-caption",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Keraton Kasunanan" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Di jantung kota, keagungan tetap bertahta." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "bento-arrow" })]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "cultural",
										className: "bento-card",
										id: "budaya",
										onClick: () => select("laweyan"),
										"aria-label": "Lihat Kampung Batik Laweyan",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: images.batik,
											alt: "Perajin membatik motif klasik dengan canting",
											loading: "lazy"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bento-caption",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Kampung Batik Laweyan" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Kisah yang ditulis dengan canting." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "bento-arrow" })]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "cultural",
										className: "bento-card",
										onClick: () => select("seni"),
										"aria-label": "Lihat Seni Pertunjukan",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: images.dancer,
											alt: "Ilustrasi penari tradisional Jawa dengan gamelan",
											loading: "lazy"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bento-caption",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Seni Pertunjukan" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Rasa, gerak, dan bunyi yang menyatu." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "bento-arrow" })]
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "editorial-footnote",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Warisan yang dijaga. Cerita yang diteruskan." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "#jelajah",
									children: ["Lihat seluruh destinasi", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 14 })]
								})]
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HistoryCinematicSection, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Collection, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "closing-section",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: "SOLO MENUNGGU ANDA"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: ["Datang. Rasakan. ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Kenang." })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Ada cerita yang hanya bisa dipahami ketika Anda berada di sana." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "gold",
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "#jelajah",
								children: ["Mulai perjalanan Anda", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
					className: "footer",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "#beranda",
							className: "brand",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gunungan, { className: "brand-emblem" }), "SVARA SOLO"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "© 2026 SVARA SOLO · Sebuah apresiasi untuk budaya Surakarta." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "#beranda",
							children: ["Kembali ke atas", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, { size: 14 })]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeritageDetail, {
					item: selected,
					onClose: () => setSelected(null)
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TanyaSvaraWidget, {
			entered,
			onSelectHeritage: select,
			open: chatOpen,
			onOpenChange: setChatOpen
		})
	] });
}
//#endregion
export { Index as component };
