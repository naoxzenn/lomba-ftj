//#region node_modules/.nitro/vite/services/ssr/assets/__23tanstack-start-server-fn-resolver-BlS10ZNX.js
var manifest = { "d20d713e9b4f883576345c436f84955cde40cc4b498ec3b056e95ee4e2d3b807": {
	functionName: "askSvara_createServerFn_handler",
	importer: () => import("./_ssr/ask-svara.server-wIt1_rWO.mjs")
} };
async function getServerFnById(id, access) {
	const serverFnInfo = manifest[id];
	if (!serverFnInfo) throw new Error("Server function info not found for " + id);
	const fnModule = serverFnInfo.module ??= await serverFnInfo.importer();
	if (!fnModule) throw new Error("Server function module not resolved for " + id);
	const action = fnModule[serverFnInfo.functionName];
	if (!action) throw new Error("Server function module export not resolved for serverFn ID: " + id);
	return action;
}
//#endregion
export { getServerFnById as t };
