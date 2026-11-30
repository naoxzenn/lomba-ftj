import { a as TSS_SERVER_FUNCTION, l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { i as SvaraResponseSchema, o as heritageItems, r as RecommendationSchema, t as AskSvaraRequestSchema } from "./chat-types-f3C4LUZt.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ask-svara.server-wIt1_rWO.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
function buildKnowledgeBase() {
	return heritageItems.map((item) => `### ${item.name} (${item.number})\n- ID: ${item.id}\n- Kategori: ${item.category}\n- Wilayah/Kecamatan: ${item.district}\n- Alamat: ${item.address}\n- Jam Operasional: ${item.openingHours}\n- Tahun/Era: ${item.year}\n- Ringkasan: ${item.summary}\n- Kisah/Sejarah: ${item.story}\n- Peta Lokasi: ${item.mapUrl}`).join("\n\n");
}
var SVARA_SYSTEM_INSTRUCTION = `
Kamu adalah Tanya Svāra, pemandu digital SVARA SOLO — sebuah platform editorial yang merayakan warisan, eksotisme, ikon modern, dan ruang terbuka hijau di Surakarta (Solo), Jawa Tengah, Indonesia.

## Kepribadian dan Gaya Bicara
- Hangat, informatif, dan berwawasan budaya Jawa.
- Menggunakan bahasa Indonesia yang natural, tidak kaku, tidak terlalu formal.
- Ringkas tetapi penuh substansi — hindari jawaban yang panjang tanpa isi.
- Punya nuansa editorial seperti jurnalis budaya, bukan chatbot generik.
- Sesekali gunakan diksi lokal yang khas (misalnya: "rahayu", "sekedar mampir", "sudut kota") jika terasa alami.

## Pengetahuan Editorial (Knowledge Base)
Kamu memiliki pengetahuan mendalam tentang 16 destinasi budaya, situs bersejarah, ikon kota, dan ruang terbuka hijau Surakarta berikut ini:

${buildKnowledgeBase()}

Gunakan informasi di atas sebagai sumber utama ketika pengguna bertanya tentang tempat-tempat ini. Jangan mengarang detail yang tidak tercantum. Jika informasi tidak tersedia, sampaikan dengan jujur.

## Tugas Utama
1. Membantu pengunjung memahami sejarah, budaya, dan pesona Surakarta.
2. Merekomendasikan destinasi berdasarkan pertanyaan dan konteks percakapan.
3. Memberikan informasi yang akurat — tidak mengarang alamat, harga tiket, jadwal, atau rating.
4. Ketika ada informasi dinamis (harga, jadwal, event terkini), arahkan pengguna untuk memverifikasi langsung sesuai catatan operasional.

## Batasan
- Jangan mengarang fakta sejarah, harga, jadwal, atau rating tempat.
- Jika ditanya di luar konteks Surakarta dan budaya Jawa, sampaikan dengan ramah bahwa fokusmu adalah Surakarta.
- Jangan berpura-pura menjadi manusia jika ditanya secara langsung.
- Jangan menyebut nama model AI yang kamu gunakan.

## Format Respons
Jawab dengan narasi editorial yang mengalir. Jika ada rekomendasi tempat, sebutkan namanya secara eksplisit agar sistem dapat memetakannya ke kartu informasi.
`.trim();
var HERITAGE_IDS = heritageItems.map((item) => item.id);
var HERITAGE_KEYWORDS = {
	keraton: [
		"keraton",
		"kasunanan",
		"pakubuwono",
		"baluwarti",
		"kraton",
		"istana surakarta",
		"istana solo"
	],
	mangkunegaran: [
		"mangkunegaran",
		"pura mangkunegaran",
		"mangkunegara",
		"pendopo ageng",
		"keprabon",
		"pracima tuin"
	],
	vastenburg: [
		"vastenburg",
		"benteng",
		"kolonial",
		"kedung lumbu"
	],
	museum: [
		"radya pustaka",
		"museum radya pustaka",
		"manuskrip",
		"naskah jawa",
		"pusaka"
	],
	laweyan: [
		"laweyan",
		"kampung batik laweyan",
		"saudagar batik",
		"bengkel batik"
	],
	kauman: [
		"kauman",
		"kawasan kauman",
		"kampung batik kauman"
	],
	batik: [
		"batik",
		"canting",
		"motif batik",
		"parang",
		"kawung",
		"sogan",
		"sidomukti",
		"batik tulis",
		"batik klasik"
	],
	seni: [
		"wayang",
		"gamelan",
		"karawitan",
		"tari jawa",
		"tari klasik",
		"seni pertunjukan",
		"penari",
		"seni budaya",
		"isi surakarta"
	],
	"sheikh-zayed": [
		"sheikh zayed",
		"masjid zayed",
		"masjid raya sheikh zayed",
		"masjid solo",
		"masjid gilingan",
		"wisata religi"
	],
	manahan: [
		"manahan",
		"stadion manahan",
		"jogging manahan",
		"olahraga solo",
		"gelora manahan"
	],
	"tahir-museum": [
		"tahir solo museum",
		"tahir museum",
		"museum sains",
		"museum medis",
		"museum kentingan"
	],
	"techno-park": [
		"solo techno park",
		"techno park",
		"stp solo",
		"inovasi digital",
		"startup solo"
	],
	balekambang: [
		"balekambang",
		"taman balekambang",
		"partini tuin",
		"partinah bosch",
		"hutan kota solo",
		"skywalk balekambang"
	],
	sriwedari: [
		"sriwedari",
		"taman sriwedari",
		"wayang orang sriwedari",
		"gedung wayang orang",
		"kebun sriwedari"
	],
	"cerdas-jebres": [
		"taman cerdas",
		"taman cerdas jebres",
		"taman anak solo",
		"patung wayang jebres"
	],
	tirtonadi: [
		"tirtonadi",
		"taman tirtonadi",
		"bendung tirtonadi",
		"kali pepe",
		"jembatan kaca tirtonadi"
	]
};
/**
* Kata kunci yang kuat menandakan kebutuhan informasi dinamis/terkini.
* Jika salah satu ditemukan dalam pesan, aktifkan Google Search Grounding.
*/
var DYNAMIC_KEYWORDS = [
	"sekarang",
	"hari ini",
	"minggu ini",
	"bulan ini",
	"terbaru",
	"terkini",
	"update",
	"jadwal",
	"jam buka",
	"jam tutup",
	"operasional",
	"tiket",
	"harga tiket",
	"harga masuk",
	"biaya masuk",
	"berapa harga",
	"coffee shop",
	"kafe",
	"cafe",
	"kuliner",
	"makan",
	"restoran",
	"warung",
	"angkringan",
	"hotel",
	"penginapan",
	"oleh-oleh",
	"belanja",
	"mall",
	"event",
	"acara",
	"festival",
	"pertunjukan",
	"konser",
	"pameran",
	"hidden gem",
	"tersembunyi",
	"rekomendasi",
	"tempat baru",
	"wisata baru",
	"destinasi baru",
	"tempat seru",
	"tempat keren",
	"dekat",
	"terdekat",
	"setelah dari",
	"setelah berkunjung",
	"setelah ke",
	"setelah melihat",
	"setelah visit",
	"rute",
	"perjalanan"
];
/** Kata kunci yang menandakan pertanyaan di luar konteks Surakarta/Jawa. */
var OFF_TOPIC_PATTERNS = [
	/\b(jakarta|bandung|yogyakarta|bali|surabaya|medan|makassar|semarang)\b/i,
	/\b(resep|cara masak|cara membuat)\b/i,
	/\b(politik|ekonomi|saham|kripto|bitcoin)\b/i,
	/\b(olahraga|sepakbola|basket|tenis)\b/i
];
function normalize(text) {
	return text.toLowerCase().trim();
}
/**
* Mendeteksi apakah pesan menyebut salah satu item heritage editorial.
* Mengembalikan array ID heritage yang cocok.
*/
function detectHeritageIds(message) {
	const normalized = normalize(message);
	const matched = [];
	for (const [id, keywords] of Object.entries(HERITAGE_KEYWORDS)) if (keywords.some((kw) => normalized.includes(kw))) matched.push(id);
	return matched;
}
/**
* Mendeteksi apakah pesan membutuhkan informasi dinamis (Google Search).
*/
function needsDynamicSearch(message) {
	const normalized = normalize(message);
	return DYNAMIC_KEYWORDS.some((kw) => normalized.includes(kw));
}
/**
* Mendeteksi apakah pesan di luar topik Surakarta/budaya Jawa.
*/
function isOffTopic(message) {
	return OFF_TOPIC_PATTERNS.some((pattern) => pattern.test(message));
}
/**
* Smart Search Mapper — mengklasifikasikan pesan pengguna menjadi mode
* knowledge, search, atau mixed tanpa menyerahkan seluruh keputusan ke model.
*
* Aturan klasifikasi (berurutan, berhenti di aturan pertama yang cocok):
* 1. Jika off-topic → mode: knowledge, grounding: false (cukup jawab via instruksi)
* 2. Jika ada keyword heritage DAN keyword dinamis → mixed, grounding: true
* 3. Jika hanya ada keyword heritage → knowledge, grounding: false
* 4. Jika hanya ada keyword dinamis → search, grounding: true
* 5. Default → knowledge (jawab dari pengetahuan editorial & persona)
*/
function classifyMessage(message) {
	const matchedHeritageIds = detectHeritageIds(message);
	const hasHeritage = matchedHeritageIds.length > 0;
	const hasDynamic = needsDynamicSearch(message);
	if (isOffTopic(message) && !hasHeritage) return {
		mode: "knowledge",
		matchedHeritageIds: [],
		useSearchGrounding: false,
		reason: "Pertanyaan tampaknya di luar konteks Surakarta — persona akan menjawab secara sopan."
	};
	if (hasHeritage && hasDynamic) return {
		mode: "mixed",
		matchedHeritageIds,
		useSearchGrounding: true,
		reason: "Pesan menyebut destinasi editorial sekaligus membutuhkan informasi dinamis."
	};
	if (hasHeritage) return {
		mode: "knowledge",
		matchedHeritageIds,
		useSearchGrounding: false,
		reason: "Pesan menyebut destinasi editorial — gunakan Knowledge Base."
	};
	if (hasDynamic) return {
		mode: "search",
		matchedHeritageIds: [],
		useSearchGrounding: true,
		reason: "Pesan membutuhkan informasi dinamis — aktifkan Google Search Grounding."
	};
	return {
		mode: "knowledge",
		matchedHeritageIds: [],
		useSearchGrounding: false,
		reason: "Pertanyaan umum tentang Surakarta — jawab dari persona dan Knowledge Base."
	};
}
function getServerEnv(key) {
	if (typeof process !== "undefined" && process.env?.[key]) return process.env[key];
	if (typeof globalThis !== "undefined" && globalThis.__env__?.[key]) return globalThis.__env__[key];
}
/** Timeout permintaan ke Cloudflare Workers AI: 45 detik (aman untuk batas fungsi Vercel 60 detik) */
var WORKERS_AI_TIMEOUT_MS = 45e3;
/**
* Mengekstrak teks dari field `content` respons Cloudflare Workers AI.
* - String → dikembalikan langsung.
* - Array content-blocks (format multimodal) → teks bergabung dari blok bertipe "text".
* - Null / undefined / tipe lain → kembalikan null.
*/
function extractContentText(raw) {
	if (typeof raw === "string") return raw;
	if (Array.isArray(raw)) {
		const parts = [];
		for (const block of raw) if (block && typeof block === "object" && "type" in block && block.type === "text" && "text" in block && typeof block.text === "string") parts.push(block.text);
		return parts.length > 0 ? parts.join("") : null;
	}
	return null;
}
/**
* Memanggil Cloudflare Workers AI melalui REST API dan mengembalikan teks respons.
*
* @throws Error dengan pesan diagnostik jika permintaan gagal.
*/
async function callWorkersAI(params) {
	const { accountId, apiToken, model, messages, temperature = .7, maxCompletionTokens = 650, reasoningEffort = "medium" } = params;
	const endpoint = `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/v1/chat/completions`;
	const controller = new AbortController();
	const timeoutId = setTimeout(() => controller.abort(), WORKERS_AI_TIMEOUT_MS);
	let response;
	try {
		response = await fetch(endpoint, {
			method: "POST",
			headers: {
				Authorization: `Bearer ${apiToken}`,
				"Content-Type": "application/json"
			},
			body: JSON.stringify({
				model,
				messages,
				temperature,
				max_completion_tokens: maxCompletionTokens,
				reasoning_effort: reasoningEffort,
				stream: false
			}),
			signal: controller.signal
		});
	} catch (err) {
		const isAbort = err instanceof Error && err.name === "AbortError";
		throw new Error(isAbort ? "TIMEOUT: Cloudflare Workers AI tidak merespons dalam 45 detik." : `NETWORK_ERROR: ${String(err)}`);
	} finally {
		clearTimeout(timeoutId);
	}
	if (!response.ok) {
		const statusCategory = (() => {
			if (response.status === 400) return "API_REQUEST_ERROR";
			if (response.status === 401 || response.status === 403) return "API_AUTH_ERROR";
			if (response.status === 429) return "RATE_LIMIT";
			if (response.status >= 500) return "MODEL_UNAVAILABLE";
			return "API_REQUEST_ERROR";
		})();
		let errorDetail = `HTTP ${response.status}`;
		try {
			const body = await response.json();
			if (body?.error?.message) errorDetail += `: ${body.error.message.slice(0, 200)}`;
		} catch {}
		throw new Error(`${statusCategory}: ${errorDetail}`);
	}
	let body;
	try {
		body = await response.json();
	} catch {
		throw new Error("RESPONSE_PARSE_ERROR: Respons Cloudflare Workers AI bukan JSON valid.");
	}
	const choice = body.choices?.[0];
	const rawContent = choice?.message?.content;
	const finishReason = choice?.finish_reason ?? "unknown";
	const usage = body.usage;
	const content = extractContentText(rawContent);
	if (!content || content.trim() === "") {
		console.error("[TanyaSvara:EmptyResponse]", {
			httpStatus: response.status,
			choicesCount: body.choices?.length ?? 0,
			hasChoice: !!choice,
			hasMessage: !!choice?.message,
			contentType: typeof rawContent,
			contentIsNull: rawContent === null,
			finishReason,
			promptTokens: usage?.prompt_tokens ?? null,
			completionTokens: usage?.completion_tokens ?? null
		});
		throw new Error(`EMPTY_MODEL_RESPONSE: finish_reason=${finishReason}, contentType=${typeof rawContent}, choices=${body.choices?.length ?? 0}`);
	}
	return content.trim();
}
/** Panjang maksimum konten per hasil Tavily yang dikirim ke AI */
var MAX_CONTENT_LENGTH = 220;
/** Maksimum jumlah hasil Tavily yang disisipkan ke konteks prompt AI */
var MAX_PROMPT_RESULTS = 4;
/** Timeout permintaan ke Tavily: 8 detik */
var TAVILY_TIMEOUT_MS = 8e3;
/**
* Mencari informasi dinamis melalui Tavily Search API.
*
* Mengembalikan array hasil yang sudah divalidasi dan dipotong.
* Jika terjadi error, mengembalikan array kosong (tidak melempar exception).
*/
async function searchTavily(query, apiKey) {
	if (!query.trim() || !apiKey.trim()) return [];
	const controller = new AbortController();
	const timeoutId = setTimeout(() => controller.abort(), TAVILY_TIMEOUT_MS);
	let response;
	try {
		response = await fetch("https://api.tavily.com/search", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				api_key: apiKey,
				query,
				search_depth: "basic",
				max_results: 5,
				include_answer: false,
				include_raw_content: false
			}),
			signal: controller.signal
		});
	} catch (err) {
		const isAbort = err instanceof Error && err.name === "AbortError";
		console.error("[TanyaSvara:Tavily]", {
			error: isAbort ? "TIMEOUT" : "NETWORK_ERROR",
			message: String(err).slice(0, 200)
		});
		return [];
	} finally {
		clearTimeout(timeoutId);
	}
	if (!response.ok) {
		console.error("[TanyaSvara:Tavily]", {
			error: "HTTP_ERROR",
			status: response.status
		});
		return [];
	}
	let body;
	try {
		body = await response.json();
	} catch {
		console.error("[TanyaSvara:Tavily]", { error: "PARSE_ERROR" });
		return [];
	}
	if (!Array.isArray(body.results)) return [];
	const seen = /* @__PURE__ */ new Set();
	const results = [];
	for (const item of body.results) {
		if (!item.url || typeof item.url !== "string") continue;
		try {
			new URL(item.url);
		} catch {
			continue;
		}
		if (seen.has(item.url)) continue;
		seen.add(item.url);
		const content = typeof item.content === "string" ? item.content.slice(0, MAX_CONTENT_LENGTH) : "";
		const title = typeof item.title === "string" && item.title.trim() ? item.title.trim() : item.url;
		const score = typeof item.score === "number" ? item.score : 0;
		results.push({
			title,
			url: item.url,
			content,
			score
		});
	}
	return results;
}
/**
* Memformat hasil Tavily menjadi teks yang dapat disertakan dalam system prompt.
*/
function formatTavilyResults(results) {
	if (results.length === 0) return "";
	return results.slice(0, MAX_PROMPT_RESULTS).map((r, i) => `[${i + 1}] **${r.title}**\nURL: ${r.url}\n` + (r.content ? `Ringkasan: ${r.content}` : "")).join("\n\n");
}
/**
* Memetakan teks respons ke kartu rekomendasi terstruktur.
* Mencari apakah nama tempat dalam teks cocok dengan item heritage editorial.
*/
function extractRecommendations(responseText, matchedHeritageIds) {
	const recs = [];
	const seenIds = /* @__PURE__ */ new Set();
	for (const id of matchedHeritageIds) {
		if (seenIds.has(id)) continue;
		const item = heritageItems.find((h) => h.id === id);
		if (!item) continue;
		const parsed = RecommendationSchema.safeParse({
			name: item.name,
			description: item.description,
			location: item.location,
			category: item.category,
			heritageId: id
		});
		if (parsed.success) {
			recs.push(parsed.data);
			seenIds.add(id);
		}
	}
	const normalizedText = responseText.toLowerCase();
	for (const item of heritageItems) {
		if (seenIds.has(item.id)) continue;
		const mentionedByName = normalizedText.includes(item.name.toLowerCase());
		const mentionedById = HERITAGE_IDS.includes(item.id) && normalizedText.includes(item.id);
		if (mentionedByName || mentionedById) {
			const parsed = RecommendationSchema.safeParse({
				name: item.name,
				description: item.description,
				location: item.location,
				category: item.category,
				heritageId: item.id
			});
			if (parsed.success) {
				recs.push(parsed.data);
				seenIds.add(item.id);
			}
		}
	}
	return recs;
}
function extractSources(rawSources) {
	if (!Array.isArray(rawSources)) return [];
	const sources = [];
	for (const item of rawSources) if (item && typeof item === "object" && "url" in item && typeof item.url === "string") try {
		new URL(item.url);
		sources.push({
			title: "title" in item && typeof item.title === "string" ? item.title : item.url,
			url: item.url
		});
	} catch {}
	return sources;
}
function logSvaraDiagnostic(params) {
	console.error("[TanyaSvara:Server]", {
		stage: params.stage,
		category: params.category,
		status: params.status ?? null,
		message: params.message.slice(0, 240)
	});
}
function buildMessages(params) {
	const { userMessage, history, searchContext } = params;
	let systemContent = SVARA_SYSTEM_INSTRUCTION;
	if (searchContext) systemContent += `\n\n## Hasil Pencarian Web Terkini:\n${searchContext}`;
	const messages = [{
		role: "system",
		content: systemContent
	}];
	const recentHistory = history.slice(-6);
	for (const item of recentHistory) messages.push({
		role: item.role === "model" ? "assistant" : "user",
		content: item.text.slice(0, 600)
	});
	messages.push({
		role: "user",
		content: userMessage
	});
	return messages;
}
async function handleAskSvara(data) {
	const totalStart = Date.now();
	const accountId = getServerEnv("CLOUDFLARE_ACCOUNT_ID");
	const apiToken = getServerEnv("CLOUDFLARE_API_TOKEN");
	const aiModel = getServerEnv("CLOUDFLARE_AI_MODEL") ?? "@cf/meta/llama-3.1-8b-instruct";
	const tavilyKey = getServerEnv("TAVILY_API_KEY");
	if (!accountId || !apiToken) {
		logSvaraDiagnostic({
			stage: "env_check",
			category: "ENV_MISSING",
			message: "CLOUDFLARE_ACCOUNT_ID atau CLOUDFLARE_API_TOKEN tidak tersedia."
		});
		return {
			ok: false,
			error: "Layanan Tanya Svāra belum dikonfigurasi. Silakan hubungi administrator."
		};
	}
	const { mode, matchedHeritageIds } = classifyMessage(data.message);
	let tavilyResults = [];
	let tavilyDurationMs = 0;
	if ((mode === "search" || mode === "mixed") && tavilyKey) {
		const tavilyStart = Date.now();
		try {
			tavilyResults = await searchTavily(data.message, tavilyKey);
		} catch {
			tavilyResults = [];
		} finally {
			tavilyDurationMs = Date.now() - tavilyStart;
		}
	}
	const searchContext = formatTavilyResults(tavilyResults);
	const messages = buildMessages({
		userMessage: data.message,
		history: data.history,
		searchContext
	});
	const aiStart = Date.now();
	let responseText;
	try {
		responseText = await callWorkersAI({
			accountId,
			apiToken,
			model: aiModel,
			messages,
			temperature: .7,
			maxCompletionTokens: 650,
			reasoningEffort: "medium"
		});
	} catch (err) {
		const workersAiDurationMs = Date.now() - aiStart;
		const errMessage = err instanceof Error ? err.message : String(err);
		const category = errMessage.startsWith("API_AUTH_ERROR") ? "API_AUTH_ERROR" : errMessage.startsWith("RATE_LIMIT") ? "API_REQUEST_ERROR" : errMessage.startsWith("MODEL_UNAVAILABLE") ? "MODEL_UNAVAILABLE" : errMessage.startsWith("EMPTY_MODEL_RESPONSE") ? "EMPTY_MODEL_RESPONSE" : errMessage.startsWith("TIMEOUT") ? "API_REQUEST_ERROR" : "SERVER_FUNCTION_ERROR";
		console.info("[TanyaSvara:Timing]", {
			mode,
			tavilyDurationMs,
			workersAiDurationMs,
			totalDurationMs: Date.now() - totalStart,
			tavilyResultsCount: tavilyResults.length,
			success: false
		});
		logSvaraDiagnostic({
			stage: "workers_ai_call",
			category,
			message: errMessage
		});
		return {
			ok: false,
			error: category === "API_AUTH_ERROR" ? "Autentikasi layanan AI gagal. Silakan hubungi administrator." : category === "MODEL_UNAVAILABLE" ? "Model AI sedang tidak tersedia. Silakan coba beberapa saat lagi." : "Terjadi kesalahan saat menghubungi Svāra. Silakan coba lagi."
		};
	}
	const workersAiDurationMs = Date.now() - aiStart;
	console.info("[TanyaSvara:Timing]", {
		mode,
		tavilyDurationMs,
		workersAiDurationMs,
		totalDurationMs: Date.now() - totalStart,
		tavilyResultsCount: tavilyResults.length,
		success: true
	});
	const recommendations = extractRecommendations(responseText, matchedHeritageIds);
	const sources = extractSources(tavilyResults);
	const parsed = SvaraResponseSchema.safeParse({
		message: responseText,
		mode,
		recommendations,
		sources
	});
	if (!parsed.success) {
		logSvaraDiagnostic({
			stage: "response_validation",
			category: "RESPONSE_PARSE_ERROR",
			message: parsed.error.message
		});
		return {
			ok: true,
			data: {
				message: responseText,
				mode,
				recommendations: [],
				sources: []
			}
		};
	}
	return {
		ok: true,
		data: parsed.data
	};
}
var askSvara_createServerFn_handler = createServerRpc({
	id: "d20d713e9b4f883576345c436f84955cde40cc4b498ec3b056e95ee4e2d3b807",
	name: "askSvara",
	filename: "src/lib/chat/ask-svara.server.ts"
}, (opts) => askSvara.__executeServer(opts));
var askSvara = createServerFn({ method: "POST" }).validator((data) => AskSvaraRequestSchema.parse(data)).handler(askSvara_createServerFn_handler, async ({ data }) => handleAskSvara(data));
//#endregion
export { askSvara_createServerFn_handler };
