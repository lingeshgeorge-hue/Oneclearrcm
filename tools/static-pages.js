import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';
import React from 'react';
import { renderToString } from 'react-dom/server';

const escape = value => value.replace(/[&<>"']/g, character => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;',
})[character]);

export function staticPages() {
  let config;
  return {
    name: 'oneclear-static-pages',
    apply: 'build',
    configResolved(resolved) {
      config = resolved;
    },
    async closeBundle() {
      const output = resolve(config.root, config.build.outDir);
      const renderer = resolve(output, '.render-pages.mjs');
      const template = await readFile(resolve(output, 'index.html'), 'utf8');
      const preview = Boolean(process.env.CONTEXT && process.env.CONTEXT !== 'production');

      try {
        await build({
          entryPoints: [resolve(config.root, 'src/App.jsx')],
          outfile: renderer,
          bundle: true,
          platform: 'node',
          format: 'esm',
          packages: 'external',
        });
        const { default: App, paths, metadata, isDraft, ConsultationDefinition } = await import(pathToFileURL(renderer).href);
        const form = renderToString(React.createElement(ConsultationDefinition));
        await writeFile(resolve(output,'__consultation.html'),
          '<!doctype html><html lang="en"><head><meta name="robots" content="noindex, nofollow"><title>OneClearRCM</title></head><body>'+form+'</body></html>');
        await Promise.all([...paths, '/404'].map(async path => {
          const { title, description, url, schema } = metadata(path);
          const head = [
            '<meta name="description" content="'+escape(description)+'">',
            path !== '/404' && '<link rel="canonical" href="'+escape(url)+'">',
            '<meta property="og:type" content="website">',
            '<meta property="og:site_name" content="OneClearRCM">',
            '<meta property="og:title" content="'+escape(title)+'">',
            '<meta property="og:description" content="'+escape(description)+'">',
            '<meta property="og:url" content="'+escape(url)+'">',
            '<meta property="og:image" content="https://oneclearrcm.com/share.png">',
            '<meta property="og:image:alt" content="OneClearRCM billing workflow artwork">',
            (preview || isDraft(path)) && '<meta name="robots" content="noindex, nofollow">',
            schema && '<script type="application/ld+json">'+JSON.stringify(schema).replace(/</g,'\\u003c')+'</script>',
          ].filter(Boolean).join('\n');
          const html = template
            .replace('<title>OneClearRCM</title>', () => '<title>'+escape(title)+'</title>\n'+head)
            .replace('<div id="root"></div>', () => '<div id="root">'+renderToString(React.createElement(App,{path}))+'</div>');
          const destination = resolve(output, path === '/404' ? '404.html' : '.'+path+'/index.html');
          await mkdir(dirname(destination), { recursive: true });
          await writeFile(destination, html);
        }));

        const locs = paths.filter(path => !isDraft(path)).map(path => '  <url><loc>'+metadata(path).url+'</loc></url>');
        await writeFile(resolve(output,'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+locs.join('\n')+'\n</urlset>\n');
        const directory = paths.filter(path => !isDraft(path)).map(path => {
          const { title, url, description } = metadata(path);
          return '- ['+title+']('+url+'): '+description;
        });
        await writeFile(resolve(output, 'llms.txt'), '# OneClearRCM\n\n## Pages\n'+directory.join('\n')+'\n');
        await writeFile(resolve(output,'robots.txt'), 'User-agent: *\nAllow: /\n'+(preview?'':'Sitemap: https://oneclearrcm.com/sitemap.xml\n'));
      } finally {
        await rm(renderer, { force: true });
      }
    },
  };
}
