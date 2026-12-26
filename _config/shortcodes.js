import markdownit from 'markdown-it'
const md = markdownit()

export default function(eleventyConfig) {

	eleventyConfig.addPairedShortcode("figure", (content, caption) => {

		const maybeCaption =  caption ? `<figcaption>${md.render(caption)}</figcaption>` : ""

		return `<figure>
			${content}${maybeCaption}
		</figure>
		`.trim()
	});

}
