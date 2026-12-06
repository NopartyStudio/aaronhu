// Decap CMS 登录入口：/api/auth
// 作用：把浏览器的登录弹窗重定向到 GitHub 授权页。
// 需要的环境变量：GITHUB_CLIENT_ID（可选 GITHUB_OAUTH_SCOPE）

const GITHUB_AUTHORIZE = "https://github.com/login/oauth/authorize";

export async function onRequestGet({ request, env }) {
	const url = new URL(request.url);
	const provider = url.searchParams.get("provider") || "github";

	if (provider !== "github") {
		return new Response("不支持的登录方式：" + provider, { status: 400 });
	}

	if (!env.GITHUB_CLIENT_ID) {
		return new Response("缺少环境变量 GITHUB_CLIENT_ID，请在 Cloudflare Pages 设置里添加。", {
			status: 500,
		});
	}

	// state 用来防止 CSRF，具体校验在 callback.js 里
	const state = crypto.randomUUID();
	const scope = env.GITHUB_OAUTH_SCOPE || "public_repo,user";
	const redirectUri = `${url.origin}/api/callback`;

	const authorizeUrl = new URL(GITHUB_AUTHORIZE);
	authorizeUrl.searchParams.set("client_id", env.GITHUB_CLIENT_ID);
	authorizeUrl.searchParams.set("redirect_uri", redirectUri);
	authorizeUrl.searchParams.set("scope", scope);
	authorizeUrl.searchParams.set("state", state);

	return new Response(null, {
		status: 302,
		headers: {
			Location: authorizeUrl.toString(),
			"Set-Cookie": `decap_oauth_state=${state}; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=600`,
			"Cache-Control": "no-store",
		},
	});
}
