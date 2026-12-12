/*
 * Decap CMS 的后台小扩展：批量上传媒体文件
 *
 * 只使用 Decap 公开的 window.CMS 接口（registerWidget），不修改 decap-cms.js，
 * 所以以后升级 decap-cms.js 不会把这个功能弄丢。
 *
 * 用法：在 config.yml 的某个 collection 里加一个字段
 *   - { name: bulk_upload, label: 批量上传图片, widget: bulk-upload, required: false }
 *
 * 行为：选多张图 → 逐张加入「当前文章待提交的素材」（走 Decap 自己的上传流程）
 *      → 保存文章时一起写入仓库 → 列出结果，可一键复制成 Markdown 图片语法。
 *      不写入正文，也不写入 frontmatter。
 */
(function () {
	if (typeof window === "undefined" || !window.CMS) return;

	var h = window.h;

	// 后端返回的是仓库路径（content/assets/blog/x.svg），换成站点路径（/assets/blog/x.svg）
	// 优先用 Decap 自带的 getAsset（图片字段也是用它换算的），失败再按 media_folder/public_folder 拼
	function toPublicPath(repoPath, props) {
		if (!repoPath) return "";
		if (/^https?:\/\//.test(repoPath) || repoPath.indexOf("/") === 0) return repoPath;

		try {
			// 注意：未保存的素材 getAsset 会返回 blob: 临时地址，这种要跳过
			if (props.getAsset) {
				var viaAsset = props.getAsset(repoPath);
				if (viaAsset && String(viaAsset).indexOf("blob:") !== 0) return viaAsset;
			}
		} catch (e) {
			/* 忽略，走下面的兜底 */
		}

		var cfg = props.config;
		var read = function (key) {
			if (!cfg) return "";
			if (typeof cfg.get === "function") return cfg.get(key) || "";
			return cfg[key] || "";
		};

		var mediaFolder = String(read("media_folder")).replace(/^\/+/, "").replace(/\/+$/, "");
		var publicFolder = String(read("public_folder")).replace(/\/+$/, "");
		var rel = String(repoPath).replace(/^\/+/, "");
		if (mediaFolder && rel.indexOf(mediaFolder + "/") === 0) rel = rel.slice(mediaFolder.length + 1);
		return publicFolder ? publicFolder + "/" + rel : "/" + rel;
	}

	var styles = {
		wrap: { display: "block" },
		row: { display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" },
		button: {
			border: "1px solid #9aa0a6",
			// 背景/文字都跟随主题，避免深色主题下按钮文字看不见
			background: "transparent",
			color: "inherit",
			borderRadius: "4px",
			padding: "6px 12px",
			fontSize: "14px",
			cursor: "pointer",
		},
		buttonDisabled: { opacity: 0.6, cursor: "default" },
		hint: { fontSize: "12px", color: "#767676", marginTop: "6px" },
		// 视觉上隐藏但保留在无障碍树里（键盘可聚焦），也方便自动化测试选中它
		fileInput: {
			position: "absolute",
			width: "1px",
			height: "1px",
			margin: "-1px",
			padding: 0,
			overflow: "hidden",
			clip: "rect(0 0 0 0)",
			whiteSpace: "nowrap",
			border: 0,
		},
		list: { listStyle: "none", margin: "10px 0 0", padding: 0 },
		item: { fontSize: "13px", padding: "3px 0", wordBreak: "break-all" },
		ok: { color: "#2da44e" },
		fail: { color: "#d1242f" },
	};

	var BulkUploadControl = window.createClass({
		displayName: "BulkUploadControl",

		getInitialState: function () {
			return { items: [], busy: false, progress: "", copied: null };
		},

		handlePick: function (e) {
			var files = Array.prototype.slice.call(e.target.files || []);
			e.target.value = "";
			if (files.length) this.upload(files);
		},

		upload: function (files) {
			var self = this;
			var props = this.props;
			this.setState({ busy: true, items: [], copied: null });

			var done = [];
			var index = 0;

			function next() {
				if (index >= files.length) {
					self.setState({ busy: false, progress: "", items: done.slice() });
					return;
				}
				var file = files[index];
				self.setState({ progress: "正在上传 " + (index + 1) + "/" + files.length + "：" + file.name });

				Promise.resolve(props.onPersistMedia(file)).then(
					function (res) {
						// Decap 返回的是「已加入本条待提交素材」的媒体对象，
						// 真正的写入发生在保存文章的时候。
						var media = res && res.payload ? res.payload : null;
						if (media && !media.path && media.message) {
							done.push({ ok: false, name: file.name, error: String(media.message) });
							return;
						}
						var repoPath = (media && media.path) || "";
						done.push({
							ok: true,
							name: (media && media.name) || file.name,
							repoPath: repoPath,
							url: toPublicPath(repoPath, props),
						});
					},
					function (err) {
						done.push({ ok: false, name: file.name, error: (err && err.message) || String(err) });
					}
				).then(function () {
					index++;
					self.setState({ items: done.slice() });
					next();
				});
			}

			next();
		},

		copyMarkdown: function () {
			var lines = this.state.items
				.filter(function (i) { return i.ok && i.url; })
				.map(function (i) { return "![](" + i.url + ")"; })
				.join("\n");
			if (!lines) return;

			var self = this;
			var report = function (ok) {
				self.setState({ copied: ok });
			};
			var fallback = function () {
				try {
					var ta = document.createElement("textarea");
					ta.value = lines;
					ta.style.position = "fixed";
					ta.style.top = "-1000px";
					document.body.appendChild(ta);
					ta.select();
					var ok = document.execCommand("copy");
					document.body.removeChild(ta);
					report(!!ok);
				} catch (e) {
					report(false);
				}
			};

			if (navigator.clipboard && navigator.clipboard.writeText) {
				navigator.clipboard.writeText(lines).then(function () { report(true); }, fallback);
			} else {
				fallback();
			}
		},

		render: function () {
			var state = this.state;
			var okCount = state.items.filter(function (i) { return i.ok; }).length;
			var accept = (this.props.field && this.props.field.get && this.props.field.get("accept")) || "image/*";

			return h(
				"div",
				{ style: styles.wrap, className: this.props.classNameWrapper },
				h(
					"div",
					{ style: styles.row },
					h(
						"label",
						{
							style: state.busy ? Object.assign({}, styles.button, styles.buttonDisabled) : styles.button,
						},
						state.busy ? "上传中…" : "选择文件批量上传",
						h("input", {
							type: "file",
							multiple: true,
							accept: accept,
							onChange: this.handlePick,
							disabled: state.busy,
							style: styles.fileInput,
						})
					),
					okCount > 0
						? h(
								"button",
								{ type: "button", style: styles.button, onClick: this.copyMarkdown, disabled: state.busy },
								state.copied === true ? "已复制 ✓" : state.copied === false ? "复制失败，请手动选中" : "复制为 Markdown"
							)
						: null
				),
				state.items.length > 0
					? h(
							"ul",
							{ style: styles.list },
							state.items.map(function (item, i) {
								return h(
									"li",
									{ key: i, style: Object.assign({}, styles.item, item.ok ? styles.ok : styles.fail) },
									item.ok ? "✓ " + item.name + "  →  " + item.url : "✗ " + item.name + "：" + item.error
								);
							})
						)
					: null,
				state.progress ? h("div", { style: styles.hint }, state.progress) : null,
				okCount > 0 && !state.busy
					? h("div", { style: styles.hint }, okCount + " 个文件已排队，点右上角保存后才会写进仓库。")
					: null
			);
		},
	});

	function BulkUploadPreview() {
		return h("p", { style: { color: "#767676", fontSize: "13px" } }, "（批量上传控件，不产生内容）");
	}

	window.CMS.registerWidget("bulk-upload", BulkUploadControl, BulkUploadPreview);
})();
