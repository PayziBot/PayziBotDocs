// @ts-check
import { defineConfig } from 'astro/config';
import Icons from 'starlight-plugin-icons'
import UnoCSS from 'unocss/astro'

export default defineConfig({
	redirects: {
		'/': '/ru',
	},
	integrations: [
		UnoCSS(),
		Icons({
			sidebar: true,
			codeblock: true,
			extractSafelist: true,
			starlight: {
				title: 'PayziBot',
				favicon: '/favicon.ico',
				customCss: ['./src/styles/custom.css'],
				defaultLocale: 'ru',
				locales: {
					en: {
						label: 'English',
						lang: 'en',
					},
					ru: {
						label: 'Русский',
						lang: 'ru',
					},
				},
				social: [
					{ icon: 'discord', label: 'Add bot', href: 'https://discord.com/api/oauth2/authorize?client_id=576442351426207744&permissions=1411299798102&scope=bot' },
					{ icon: 'github', label: 'GitHub', href: 'https://github.com/PayziBot/PayziBotDocs' }
				],
				editLink: {
					baseUrl: 'https://github.com/PayziBot/PayziBotDocs/edit/main/'
				},
				sidebar: [
					{
						label: 'Команды',
						items: [
							{ icon: "i-material-symbols:stadia-controller-sharp", label: 'Игры', slug: 'commands/games' },
							{ icon: "i-material-symbols:shield-spark-outline-rounded", label: 'Модерация', slug: 'commands/moderation' },
							{ icon: "i-material-symbols:rocket-launch-outline-rounded", label: 'Система уровней', slug: 'commands/levels' },
							{ icon: "i-material-symbols:featured-seasonal-and-gifts-rounded", label: 'Розыгрыши', slug: 'commands/giveaways' },
							{ icon: "i-material-symbols:settings-rounded", label: 'Настройки', slug: 'commands/settings' },
							{ icon: "i-material-symbols:tools-wrench-outline-rounded", label: 'Утилиты', slug: 'commands/utils' },
							{ icon: "i-material-symbols:background-dot-small-outline", label: 'Прочие', slug: 'commands/other' },
						],
					},
					{
						label: 'Гайды',
						items: [
							{ icon: "i-material-symbols:chat-rounded", label: 'Приветственные сообщения', slug: 'guides/welcome' },
							{ icon: "i-material-symbols:chat-error-rounded", label: 'Прощальные сообщения', slug: 'guides/goodbye' },
							{ icon: "i-material-symbols:stars-2-rounded", label: 'Звездная доска', slug: 'guides/starboard' },
							{ icon: "i-material-symbols:badge-outline-rounded", label: 'Роли за реакции', slug: 'guides/rr' },
							{ icon: "i-material-symbols:add-reaction-outline-rounded", label: 'Автореакции', slug: 'guides/autoreact' },
							{ icon: "i-material-symbols:article-shortcut-outline-rounded", label: 'Автопубликации', slug: 'guides/autopublish' },
							{ icon: "i-material-symbols:rocket-launch-outline-rounded", label: 'Система уровней', slug: 'guides/levels' },
						],
					},
					{
						label: 'Разное',
						items: [
							{ icon: "i-material-symbols:award-star-rounded", label: 'Достижения', slug: 'other/achievements' },
							{ icon: "i-material-symbols:h-plus-mobiledata-badge-outline-rounded", label: 'Переменные', slug: 'other/variables' },
							{ icon: "i-material-symbols:indeterminate-check-box-outline-rounded", label: 'Получение ID сообщения', slug: 'other/getid' },
						],
					},
				],
			}
		}),
	],
});
