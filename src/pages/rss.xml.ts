import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const posts = (await getCollection('blog', ({ data }) => !data.draft))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
  return rss({
    title: 'Car Bhaiya — India Car News, Prices & Buying Guides',
    description: 'India car news, upcoming cars, electric car guides, prices and practical buying advice in clear, simple English.',
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/blog/${post.id}/`,
      categories: [post.data.category, ...post.data.tags],
      author: post.data.author,
      customData: `<media:content xmlns:media="http://search.yahoo.com/mrss/" url="${new URL(post.data.image, context.site).href}" medium="image" width="1200" height="675" />`,
    })),
    customData: '<language>en-in</language><copyright>Car Bhaiya</copyright>',
  });
}
