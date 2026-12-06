// Decap CMS 登录回调：/api/callback
// 作用：用 GitHub 返回的 code 换 access_token，再通过 postMessage 交给后台页面。
// 需要的环境变量：GITHUB_CLIENT_ID、GITHUB_CLIENT_SECRET

const GITHUB_TOKEN = "https://github.com/login/oauth/access_token";

/**
 * 生成一个只做一件事的页面：和打开它的 Decap 后台窗口完成握手，然后把结果发回去。
 * 握手流程（由 Decap 的 NetlifyAuthenticator 规定）：
 *   弹窗 -> opener: "authorizing:github"
 *   opener -> 弹窗: "authorizing:github"
 *   弹窗 -> opener: "authorization:github:success:{...}"
 */
function handshakePage(decodedMessage) {
	// 转义 < 防止内容里出现 </script> 破坏页面
	const message = JSON.stringify(decodedMessage).replace(/</g, "\\u003c");

	return `<!doctype html>
<html lang="zh-CN">
<head>
	<meta charset="utf-8" />
	<meta name="robots" content="noindex" />
	<title>Decap CMS 登录</title>
</head>
<body>
	<p>正在完成登录，请稍候…</p>
	<script>
		var message = ${message};
		function receive(event) {
			if (event.data === "authorizing:github") {
				if (window.opener) {
					window.opener.postMessage(message, event.origin);
				}
				window.removeEventListener("message", receive);
			}
		}
		window.addEventListener("message", receive, false);
		if (window.opener) {
			window.opener.postMessage("authorizing:github", "*");
		} else {
			document.body.textContent = "请从 /admin 页面重新登录。";
		}
	</script>
</body>
</html>`;
}

function errorPage(text) {
	return new Response(
		handshakePage(`authorization:github:error:${JSON.stringify({ message: text })}`),
		{
			status: 200,
			headers: {
				"Content-Type": "text/html; charset=utf-8",
				"Cache-Control": "no-store",
			},
		}
	);
}

function readCookie(header, name) {
	const match = (header || "").match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
	return match ? match[1] : "";
}

export async function onRequestGet({ request, env }) {
	const url = new URL(request.url);
	const code = url.searchParams.get("code");
	const state = url.searchParams.get("state");
	const savedState = readCookie(request.headers.get("Cookie"), "decap_oauth_state");

	if (url.searchParams.get("error")) {
		return errorPage("GitHub 授权被拒绝：" + (url.searchParams.get("error_description") || ""));
	}

	if (!code) {
		return errorPage("GitHub 没有返回 code，请重试。");
	}

	if (!savedState || savedState !== state) {
		return errorPage("登录状态校验失败（state 不匹配），请关闭窗口后重新登录。");
	}

	if (!env.GITHUB_CLIENT_ID || !env.GITHUB_CLIENT_SECRET) {
		return errorPage("服务器缺少 GITHUB_CLIENT_ID / GITHUB_CLIENT_SECRET 环境变量。");
	}

	const tokenResponse = await fetch(GITHUB_TOKEN, {
		method: "POST",
		headers: {
			Accept: "application/json",
			"Content-Type": "application/json",
			"User-Agent": "aaronhu-blog-decap-oauth",
		},
		body: JSON.stringify({
			client_id: env.GITHUB_CLIENT_ID,
			client_secret: env.GITHUB_CLIENT_SECRET,
			code,
			redirect_uri: `${url.origin}/api/callback`,
		}),
	});

	const tokenData = await tokenResponse.json();

	if (!tokenData.access_token) {
		const reason = tokenData.error_description || tokenData.error || "未知错误";
		return errorPage("换取 token 失败：" + reason);
	}

	return new Response(
		handshakePage(
			`authorization:github:success:${JSON.stringify({ token: tokenData.access_token })}`
		),
		{
			status: 200,
			headers: {
				"Content-Type": "text/html; charset=utf-8",
				"Cache-Control": "no-store",
				"Set-Cookie": "decap_oauth_state=; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=0",
			},
		}
	);
}
