import type {Config} from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";

process.title = "levi.motlin.com";

const config: Config =
{
	title: "Levi",
	tagline: "Games I made with my dad",
	favicon: "img/favicon.svg",

	url: "https://levi.motlin.com",
	baseUrl: "/",

	organizationName: "motlin",
	projectName: "levi",
	deploymentBranch: "gh-pages",
	trailingSlash: false,

	onBrokenLinks: "throw",

	i18n:
	{
		defaultLocale: "en",
		locales: ["en"],
	},

	markdown:
	{
		hooks:
		{
			onBrokenMarkdownLinks: "throw",
		},
	},

	presets: [
		[
			"classic",
			{
				docs: false,
				blog: false,
				theme:
				{
					customCss: "./src/css/custom.css",
				},
			} satisfies Preset.Options,
		],
	],

	themeConfig:
	{
		navbar:
		{
			title: "Levi",
			logo:
			{
				alt: "Levi Logo",
				src: "img/favicon.svg",
			},
			items: [
				{
					to: "/",
					label: "Games",
					position: "left",
					activeBaseRegex: "^/$",
				},
				{
					to: "/portfolio",
					label: "Portfolio",
					position: "left",
				},
				{
					href: "https://motlin.com",
					label: "Dad's site",
					position: "right",
				},
			],
		},
		footer:
		{
			style: "dark",
			links: [
				{
					label: "motlin.com",
					href: "https://motlin.com",
				},
				{
					label: "Nathan's games",
					href: "https://nathan.motlin.com",
				},
			],
		},
	} satisfies Preset.ThemeConfig,
};

export default config;
